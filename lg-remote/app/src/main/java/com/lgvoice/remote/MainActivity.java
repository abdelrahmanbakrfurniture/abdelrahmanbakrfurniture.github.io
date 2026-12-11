package com.lgvoice.remote;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.text.InputType;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.NetworkInterface;
import java.net.Socket;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Enumeration;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class MainActivity extends Activity {

    private static final String PREFS = "lgremote";
    private static final String P_IP = "tv_ip";
    private static final String P_KEY = "client_key";
    private static final String P_CHANNELS = "channels_json";
    private static final int REQ_AUDIO = 11;

    private static final int COLOR_DARK = 0xFF0B1F3A;
    private static final int COLOR_OK = 0xFF1B5E20;
    private static final int COLOR_WARN = 0xFFE65100;
    private static final int COLOR_ERR = 0xFFB00020;
    private static final int COLOR_MUTED = 0xFF546E7A;

    private SharedPreferences prefs;
    private final SsapClient tv = new SsapClient();
    private SpeechRecognizer speech;
    private boolean listening = false;
    private boolean pairingRetry = false;

    private TextView statusText;
    private TextView heardText;
    private TextView resultText;
    private TextView volumeText;
    private EditText ipEdit;
    private EditText channelEdit;
    private EditText cmdEdit;
    private EditText nameEdit;
    private EditText numberEdit;
    private Button micButton;
    private LinearLayout appsGrid;
    private LinearLayout inputsGrid;
    private LinearLayout channelsBox;

    private final android.os.Handler ui = new android.os.Handler(android.os.Looper.getMainLooper());
    private final List<String[]> apps = new ArrayList<String[]>();
    private final Map<String, Integer> channels = new LinkedHashMap<String, Integer>();

    private LinearLayout gridRow;
    private int gridRowCount = 0;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        loadChannels();
        buildUi();
        tv.setListener(new SsapClient.Listener() {
            @Override
            public void onConnected() {
                setStatus("متصل بالشاشة", COLOR_OK);
                result("تم الاتصال. جرب تقول: شغل يوتيوب");
                refreshInfo();
                refreshApps();
                refreshInputs();
            }

            @Override
            public void onClientKey(String clientKey) {
                prefs.edit().putString(P_KEY, clientKey).apply();
            }

            @Override
            public void onDisconnected(String reason) {
                setStatus("مش متصل: " + reason, COLOR_ERR);
            }

            @Override
            public void onPairingError(String error) {
                if (!pairingRetry) {
                    prefs.edit().remove(P_KEY).apply();
                    setStatus("المفتاح القديم مش مقبول، بجرب اقترن من جديد", COLOR_WARN);
                    connect(true);
                } else {
                    setStatus("الشاشة رفضت الاقتران: " + error, COLOR_ERR);
                }
            }
        });

        String savedIp = prefs.getString(P_IP, "");
        if (savedIp != null && savedIp.length() > 0) {
            ipEdit.setText(savedIp);
            statusText.postDelayed(new Runnable() {
                @Override
                public void run() {
                    connect(false);
                }
            }, 500);
        }
        renderChannels();
    }

    // ---------------------------------------------------------------- UI

    private int dp(float v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    private TextView label(String text, int sp, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(text);
        t.setTextSize(sp);
        t.setTextColor(color);
        if (bold) {
            t.setTypeface(t.getTypeface(), android.graphics.Typeface.BOLD);
        }
        t.setLineSpacing(dp(2), 1f);
        return t;
    }

    private Button button(String text, final Runnable action) {
        Button b = new Button(this);
        b.setText(text);
        b.setAllCaps(false);
        b.setTextSize(16);
        b.setPadding(dp(6), dp(10), dp(6), dp(10));
        b.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                action.run();
            }
        });
        return b;
    }

    private EditText field(String hint, int inputType) {
        EditText e = new EditText(this);
        e.setHint(hint);
        e.setInputType(inputType);
        e.setTextSize(16);
        return e;
    }

    private void section(LinearLayout root, String title) {
        TextView t = label(title, 17, COLOR_DARK, true);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(18);
        lp.bottomMargin = dp(6);
        root.addView(t, lp);
    }

    private LinearLayout row(LinearLayout root) {
        LinearLayout r = new LinearLayout(this);
        r.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(4);
        root.addView(r, lp);
        return r;
    }

    private void addWeighted(LinearLayout parent, View child, float weight) {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0,
                ViewGroup.LayoutParams.WRAP_CONTENT, weight);
        lp.setMargins(dp(3), 0, dp(3), 0);
        parent.addView(child, lp);
    }

    private void gridAdd(LinearLayout grid, View v) {
        if (gridRow == null || gridRowCount >= 2) {
            gridRow = new LinearLayout(this);
            gridRow.setOrientation(LinearLayout.HORIZONTAL);
            grid.addView(gridRow, new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
            gridRowCount = 0;
        }
        addWeighted(gridRow, v, 1f);
        gridRowCount++;
    }

    private void buildUi() {
        ScrollView scroll = new ScrollView(this);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        root.setPadding(dp(14), dp(14), dp(14), dp(28));
        scroll.addView(root, new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        setContentView(scroll);

        TextView title = label(getString(R.string.app_name), 24, COLOR_DARK, true);
        root.addView(title);
        statusText = label("مش متصل", 15, COLOR_ERR, false);
        root.addView(statusText);

        section(root, "١) الشاشة");
        LinearLayout ipRow = row(root);
        ipEdit = field("IP الشاشة مثال: 192.168.1.20", InputType.TYPE_CLASS_PHONE);
        addWeighted(ipRow, ipEdit, 1f);
        addWeighted(ipRow, button("اتصال", new Runnable() {
            @Override
            public void run() {
                connect(false);
            }
        }), 0.45f);
        LinearLayout scanRow = row(root);
        addWeighted(scanRow, button("ابحث عن الشاشة في الشبكة", new Runnable() {
            @Override
            public void run() {
                scanNetwork();
            }
        }), 1f);

        section(root, "٢) الأوامر بالصوت");
        micButton = button("🎤 اضغط واتكلم", new Runnable() {
            @Override
            public void run() {
                startListening();
            }
        });
        micButton.setTextSize(20);
        LinearLayout.LayoutParams micLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, dp(84));
        micLp.topMargin = dp(6);
        root.addView(micButton, micLp);

        heardText = label("", 16, COLOR_MUTED, false);
        LinearLayout.LayoutParams heardLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        heardLp.topMargin = dp(8);
        root.addView(heardText, heardLp);
        resultText = label("", 16, COLOR_DARK, true);
        root.addView(resultText);

        LinearLayout cmdRow = row(root);
        cmdEdit = field("أو اكتب الأمر: شغل يوتيوب / قناة ٥ / وطي الصوت",
                InputType.TYPE_CLASS_TEXT);
        addWeighted(cmdRow, cmdEdit, 1f);
        addWeighted(cmdRow, button("نفّذ", new Runnable() {
            @Override
            public void run() {
                String t = cmdEdit.getText().toString();
                heardText.setText(t);
                execute(VoiceCommands.parse(t));
            }
        }), 0.4f);

        section(root, "٣) التحكم");
        LinearLayout volRow = row(root);
        addWeighted(volRow, button("🔊 صوت أعلى", new Runnable() {
            @Override
            public void run() {
                volumeUp();
            }
        }), 1f);
        addWeighted(volRow, button("🔉 صوت أوطى", new Runnable() {
            @Override
            public void run() {
                volumeDown();
            }
        }), 1f);
        addWeighted(volRow, button("🔇 كتم", new Runnable() {
            @Override
            public void run() {
                toggleMute();
            }
        }), 0.8f);

        volumeText = label("", 14, COLOR_MUTED, false);
        root.addView(volumeText);

        LinearLayout chRow = row(root);
        addWeighted(chRow, button("قناة +", new Runnable() {
            @Override
            public void run() {
                channelStep(true);
            }
        }), 0.8f);
        addWeighted(chRow, button("قناة -", new Runnable() {
            @Override
            public void run() {
                channelStep(false);
            }
        }), 0.8f);
        channelEdit = field("رقم القناة", InputType.TYPE_CLASS_NUMBER);
        addWeighted(chRow, channelEdit, 1f);
        addWeighted(chRow, button("روح", new Runnable() {
            @Override
            public void run() {
                String s = channelEdit.getText().toString().trim();
                if (s.length() == 0) {
                    result("اكتب رقم القناة");
                    return;
                }
                try {
                    setChannel(Integer.parseInt(s));
                } catch (NumberFormatException e) {
                    result("رقم القناة مش صح");
                }
            }
        }), 0.5f);

        LinearLayout powerRow = row(root);
        Button power = button("⏻ إطفاء الشاشة", new Runnable() {
            @Override
            public void run() {
                powerOff();
            }
        });
        power.setTextColor(COLOR_ERR);
        addWeighted(powerRow, power, 1f);

        section(root, "٤) المدخلات");
        inputsGrid = new LinearLayout(this);
        inputsGrid.setOrientation(LinearLayout.VERTICAL);
        root.addView(inputsGrid);
        LinearLayout inRow = row(root);
        addWeighted(inRow, button("تحديث المدخلات", new Runnable() {
            @Override
            public void run() {
                refreshInputs();
            }
        }), 1f);

        section(root, "٥) التطبيقات");
        appsGrid = new LinearLayout(this);
        appsGrid.setOrientation(LinearLayout.VERTICAL);
        root.addView(appsGrid);
        LinearLayout appRow = row(root);
        addWeighted(appRow, button("تحديث قائمة التطبيقات", new Runnable() {
            @Override
            public void run() {
                refreshApps();
            }
        }), 1f);

        section(root, "٦) أسماء القنوات");
        root.addView(label("أضف اسم القناة زي ما بتقولها ورقمها، وبعد كده قول: شغل نايل دراما",
                13, COLOR_MUTED, false));
        channelsBox = new LinearLayout(this);
        channelsBox.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams boxLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        boxLp.topMargin = dp(6);
        root.addView(channelsBox, boxLp);

        LinearLayout addRow = row(root);
        nameEdit = field("اسم القناة", InputType.TYPE_CLASS_TEXT);
        addWeighted(addRow, nameEdit, 1f);
        numberEdit = field("الرقم", InputType.TYPE_CLASS_NUMBER);
        addWeighted(addRow, numberEdit, 0.6f);
        addWeighted(addRow, button("إضافة", new Runnable() {
            @Override
            public void run() {
                addChannelFromFields();
            }
        }), 0.6f);

        section(root, "٧) الاقتران");
        root.addView(label("أول مرة بس: لما تدوس اتصال هتظهر رسالة على الشاشة تسأل هل تسمح بالاتصال، "
                + "وافق بزرار الريموت. بعد كده التطبيق بيحفظ المفتاح وبيتصل لوحده.",
                13, COLOR_MUTED, false));
    }

    // ---------------------------------------------------------------- status helpers

    private void setStatus(String text, int color) {
        statusText.setText(text);
        statusText.setTextColor(color);
    }

    private void result(String text) {
        resultText.setText(text);
    }

    private void toast(String text) {
        Toast.makeText(this, text, Toast.LENGTH_SHORT).show();
    }

    // ---------------------------------------------------------------- connection

    private void connect(final boolean retry) {
        final String ip = ipEdit.getText().toString().trim();
        if (ip.length() == 0) {
            toast("اكتب IP الشاشة الأول");
            return;
        }
        pairingRetry = retry;
        prefs.edit().putString(P_IP, ip).apply();
        setStatus("بجرب أتصل بـ " + ip + " ... لو ظهرت رسالة على الشاشة وافق عليها", COLOR_WARN);
        tv.connect(ip, prefs.getString(P_KEY, null));
    }

    private void refreshInfo() {
        tv.request("ssap://system/getSystemInfo", null, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                if (ok && payload != null) {
                    String model = payload.optString("modelName", "");
                    if (model.length() > 0) {
                        setStatus("متصل بـ " + model, COLOR_OK);
                    }
                }
            }
        });
        tv.request("ssap://audio/getVolume", null, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                if (ok && payload != null) {
                    volumeText.setText("الصوت: " + payload.optString("volume", "?")
                            + (payload.optBoolean("muted", false) ? " (مكتوم)" : ""));
                }
            }
        });
    }

    private void refreshApps() {
        tv.request("ssap://com.webos.applicationManager/listApps", null, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                if (!ok || payload == null) {
                    result("مش قدرت أجيب التطبيقات: " + error);
                    return;
                }
                JSONArray arr = payload.optJSONArray("apps");
                apps.clear();
                if (arr != null) {
                    for (int i = 0; i < arr.length(); i++) {
                        JSONObject app = arr.optJSONObject(i);
                        if (app == null) {
                            continue;
                        }
                        String id = app.optString("id", "");
                        String name = app.optString("title", "");
                        if (id.length() == 0 || name.length() == 0) {
                            continue;
                        }
                        apps.add(new String[]{id, name});
                    }
                }
                Collections.sort(apps, new Comparator<String[]>() {
                    @Override
                    public int compare(String[] a, String[] b) {
                        return a[1].compareToIgnoreCase(b[1]);
                    }
                });
                renderApps();
                result("التطبيقات: " + apps.size());
            }
        });
    }

    private void renderApps() {
        appsGrid.removeAllViews();
        gridRow = null;
        gridRowCount = 0;
        for (int i = 0; i < apps.size(); i++) {
            final String id = apps.get(i)[0];
            String name = apps.get(i)[1];
            gridAdd(appsGrid, button(name, new Runnable() {
                @Override
                public void run() {
                    launchApp(id, null);
                }
            }));
        }
        if (apps.isEmpty()) {
            appsGrid.addView(label("اضغط تحديث بعد الاتصال", 13, COLOR_MUTED, false));
        }
    }

    private void refreshInputs() {
        tv.request("ssap://tv/getExternalInputList", null, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                if (!ok || payload == null) {
                    result("مش قدرت أجيب المدخلات: " + error);
                    return;
                }
                inputsGrid.removeAllViews();
                LinearLayout row = null;
                int count = 0;
                JSONArray devices = payload.optJSONArray("devices");
                if (devices == null) {
                    return;
                }
                for (int i = 0; i < devices.length(); i++) {
                    JSONObject d = devices.optJSONObject(i);
                    if (d == null) {
                        continue;
                    }
                    final String inputId = d.optString("id", "");
                    String name = d.optString("label", inputId);
                    if (inputId.length() == 0) {
                        continue;
                    }
                    if (row == null || count >= 2) {
                        row = new LinearLayout(MainActivity.this);
                        row.setOrientation(LinearLayout.HORIZONTAL);
                        inputsGrid.addView(row);
                        count = 0;
                    }
                    addWeighted(row, button(name, new Runnable() {
                        @Override
                        public void run() {
                            switchInput(inputId);
                        }
                    }), 1f);
                    count++;
                }
            }
        });
    }

    // ---------------------------------------------------------------- commands

    private void volumeUp() {
        send("ssap://audio/volumeUp", null, "الصوت أعلى", true);
    }

    private void volumeDown() {
        send("ssap://audio/volumeDown", null, "الصوت أوطى", true);
    }

    private void toggleMute() {
        tv.request("ssap://audio/getVolume", null, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                boolean muted = payload != null && payload.optBoolean("muted", false);
                setMute(!muted);
            }
        });
    }

    private void setMute(boolean mute) {
        JSONObject p = new JSONObject();
        try {
            p.put("mute", mute);
        } catch (Exception ignored) {
        }
        send("ssap://audio/setMute", p, mute ? "تم الكتم" : "تم إلغاء الكتم", true);
    }

    private void setVolume(int volume) {
        int v = Math.max(0, Math.min(100, volume));
        JSONObject p = new JSONObject();
        try {
            p.put("volume", v);
        } catch (Exception ignored) {
        }
        send("ssap://audio/setVolume", p, "الصوت بقى " + v, true);
    }

    private void channelStep(boolean up) {
        send(up ? "ssap://tv/channelUp" : "ssap://tv/channelDown", null,
                up ? "قناة أعلى" : "قناة أوطى", false);
    }

    private void setChannel(int number) {
        JSONObject p = new JSONObject();
        try {
            p.put("channelNumber", String.valueOf(number));
        } catch (Exception ignored) {
        }
        tv.request("ssap://tv/openChannel", p, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                if (ok) {
                    result("رحت على القناة");
                } else {
                    result("مش قدرت أغير القناة: " + error);
                }
            }
        });
    }

    private void launchApp(String id, String spokenName) {
        JSONObject p = new JSONObject();
        try {
            p.put("id", id);
        } catch (Exception ignored) {
        }
        tv.request("ssap://system.launcher/launch", p, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                if (ok) {
                    result("تم فتح التطبيق");
                } else {
                    result("مش قدرت أفتح التطبيق: " + error);
                }
            }
        });
    }

    private void switchInput(String inputId) {
        JSONObject p = new JSONObject();
        try {
            p.put("inputId", inputId);
        } catch (Exception ignored) {
        }
        send("ssap://tv/switchInput", p, "تم التحويل على " + inputId, false);
    }

    private void sendKey(final String keyName) {
        tv.request("ssap://com.webos.service.networkinput/getPointerInputSocket", null,
                new SsapClient.Callback() {
                    @Override
                    public void onResult(boolean ok, JSONObject payload, String error) {
                        String path = payload == null ? "" : payload.optString("socketPath", "");
                        if (!ok || path.length() == 0) {
                            result("مش قدرت أبعت الزرار: " + error);
                            return;
                        }
                        String hostPort = path;
                        int idx = hostPort.indexOf("//");
                        if (idx >= 0) {
                            hostPort = hostPort.substring(idx + 2);
                        }
                        int slash = hostPort.indexOf('/');
                        if (slash > 0) {
                            hostPort = hostPort.substring(0, slash);
                        }
                        int colon = hostPort.indexOf(':');
                        String host = colon > 0 ? hostPort.substring(0, colon) : hostPort;
                        int port = 3000;
                        if (colon > 0) {
                            try {
                                port = Integer.parseInt(hostPort.substring(colon + 1));
                            } catch (NumberFormatException ignored) {
                            }
                        }
                        final MiniWebSocket keySocket = new MiniWebSocket();
                        keySocket.connect(host, port, new MiniWebSocket.Listener() {
                            @Override
                            public void onOpen() {
                                keySocket.sendText("type:button\nname:" + keyName + "\n\n");
                                result("تم إرسال الزرار " + keyName);
                                ui.postDelayed(new Runnable() {
                                    @Override
                                    public void run() {
                                        keySocket.close();
                                    }
                                }, 1500);
                            }

                            @Override
                            public void onMessage(String text) {
                            }

                            @Override
                            public void onClosed(String reason) {
                            }
                        });
                    }
                });
    }

    private void powerOff() {
        new AlertDialog.Builder(this)
                .setTitle("إطفاء الشاشة")
                .setMessage("متأكد إنك عايز تقفل الشاشة؟")
                .setNegativeButton("لا", null)
                .setPositiveButton("أيوه", new android.content.DialogInterface.OnClickListener() {
                    @Override
                    public void onClick(android.content.DialogInterface dialog, int which) {
                        tv.request("ssap://system/turnOff", null, new SsapClient.Callback() {
                            @Override
                            public void onResult(boolean ok, JSONObject payload, String error) {
                                result(ok ? "تم إرسال أمر الإطفاء" : "فشل الإطفاء: " + error);
                            }
                        });
                    }
                })
                .show();
    }

    private void send(String uri, JSONObject payload, final String okMessage, final boolean refreshVol) {
        tv.request(uri, payload, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject p, String error) {
                if (ok) {
                    result(okMessage);
                    if (refreshVol) {
                        refreshInfo();
                    }
                } else {
                    result("فشل: " + error);
                }
            }
        });
    }

    private void execute(VoiceCommands.Command c) {
        if (c.isNone()) {
            result("مش فاهم الأمر. جرب: شغل يوتيوب / قناة ٥ / وطي الصوت / خد على HDMI ١");
            return;
        }
        result(VoiceCommands.describe(c));
        switch (c.type) {
            case VoiceCommands.VOL_UP:
                volumeUp();
                break;
            case VoiceCommands.VOL_DOWN:
                volumeDown();
                break;
            case VoiceCommands.MUTE:
                setMute(true);
                break;
            case VoiceCommands.UNMUTE:
                setMute(false);
                break;
            case VoiceCommands.VOL_SET:
                setVolume(c.number);
                break;
            case VoiceCommands.CH_UP:
                channelStep(true);
                break;
            case VoiceCommands.CH_DOWN:
                channelStep(false);
                break;
            case VoiceCommands.CHANNEL:
                if (c.number >= 0) {
                    setChannel(c.number);
                } else {
                    Integer byName = channelNumber(c.arg);
                    if (byName != null) {
                        result("قناة " + c.arg + " = " + byName);
                        setChannel(byName.intValue());
                    } else {
                        result("مش لاقي قناة اسمها " + c.arg + " في الجدول تحت");
                    }
                }
                break;
            case VoiceCommands.APP:
                openByName(c.arg);
                break;
            case VoiceCommands.INPUT:
                switchInputByName(c.arg);
                break;
            case VoiceCommands.POWER_OFF:
                powerOff();
                break;
            case VoiceCommands.BACK:
                sendKey("BACK");
                break;
            case VoiceCommands.HOME:
                launchApp("com.webos.app.home", null);
                break;
            default:
                result("مش فاهم الأمر");
                break;
        }
    }

    private void openByName(String spoken) {
        Integer channel = channelNumber(spoken);
        if (channel != null) {
            result("قناة " + spoken + " = " + channel);
            setChannel(channel.intValue());
            return;
        }
        String appId = findAppId(spoken);
        if (appId == null) {
            result("مش لاقي تطبيق أو قناة اسمها " + spoken);
            return;
        }
        launchApp(appId, spoken);
    }

    private static final String[][] APP_ALIASES = {
            {"يوتيوب", "youtube"}, {"يوتوب", "youtube"}, {"نتفليكس", "netflix"}, {"نتفلكس", "netflix"},
            {"شاهد", "shahid"}, {"برايم", "prime"}, {"امازون", "prime"}, {"ديزني", "disney"},
            {"سبوتيفاي", "spotify"}, {"تويتر", "twitter"}, {"جوجل", "google"}, {"فيديوهات", "video"},
            {"متصفح", "browser"}, {"انترنت", "browser"}, {"ويب", "browser"}, {"الالعاب", "game"},
            {"صور", "photo"}, {"موسيقي", "music"}
    };

    private String findAppId(String spoken) {
        String q = VoiceCommands.norm(spoken);
        if (q.length() == 0) {
            return null;
        }
        for (int i = 0; i < apps.size(); i++) {
            if (VoiceCommands.norm(apps.get(i)[1]).equals(q)) {
                return apps.get(i)[0];
            }
        }
        for (int i = 0; i < apps.size(); i++) {
            String t = VoiceCommands.norm(apps.get(i)[1]);
            if (t.length() > 0 && (t.contains(q) || q.contains(t))) {
                return apps.get(i)[0];
            }
        }
        String alias = null;
        for (int i = 0; i < APP_ALIASES.length; i++) {
            if (q.contains(APP_ALIASES[i][0])) {
                alias = APP_ALIASES[i][1];
                break;
            }
        }
        if (alias != null) {
            for (int i = 0; i < apps.size(); i++) {
                String id = apps.get(i)[0].toLowerCase();
                String t = VoiceCommands.norm(apps.get(i)[1]);
                if (id.contains(alias) || t.contains(VoiceCommands.norm(alias))) {
                    return apps.get(i)[0];
                }
            }
        }
        for (int i = 0; i < apps.size(); i++) {
            if (apps.get(i)[0].toLowerCase().contains(q)) {
                return apps.get(i)[0];
            }
        }
        return null;
    }

    private void switchInputByName(String spoken) {
        String q = VoiceCommands.norm(spoken);
        if (q.length() == 0) {
            result("قولي على أي مدخل: HDMI ١ مثلا");
            return;
        }
        String normalizedQuery = q.replace("اتش دي ام اي", "hdmi").replace(" ", "");
        String chosen = null;
        // Try to match one of the known input buttons first.
        if (inputsGrid.getChildCount() > 0) {
            for (int r = 0; r < inputsGrid.getChildCount(); r++) {
                View child = inputsGrid.getChildAt(r);
                if (!(child instanceof LinearLayout)) {
                    continue;
                }
                LinearLayout lr = (LinearLayout) child;
                for (int c = 0; c < lr.getChildCount(); c++) {
                    View b = lr.getChildAt(c);
                    if (b instanceof Button) {
                        String text = VoiceCommands.norm(((Button) b).getText().toString())
                                .replace("اتش دي ام اي", "hdmi").replace(" ", "");
                        if (text.equals(normalizedQuery) || text.contains(normalizedQuery)
                                || normalizedQuery.contains(text)) {
                            chosen = text;
                        }
                    }
                }
            }
        }
        if (chosen != null) {
            String inputId = "HDMI_1";
            String digits = chosen.replaceAll("[^0-9]", "");
            if (chosen.startsWith("hdmi") && digits.length() > 0) {
                inputId = "HDMI_" + digits;
            } else if (chosen.contains("tv") || chosen.contains("تلفزيون")) {
                inputId = "TV";
            }
            switchInput(inputId);
            return;
        }
        String digits = normalizedQuery.replaceAll("[^0-9]", "");
        if (normalizedQuery.contains("hdmi") && digits.length() > 0) {
            switchInput("HDMI_" + digits);
            return;
        }
        result("مش لاقي مدخل اسمه " + spoken + ". اضغط تحديث المدخلات الأول");
    }

    // ---------------------------------------------------------------- channel table

    private void loadChannels() {
        channels.clear();
        String json = prefs.getString(P_CHANNELS, "");
        if (json == null || json.length() == 0) {
            return;
        }
        try {
            JSONObject obj = new JSONObject(json);
            Iterator<String> keys = obj.keys();
            while (keys.hasNext()) {
                String k = keys.next();
                channels.put(k, Integer.valueOf(obj.optInt(k, 0)));
            }
        } catch (Exception ignored) {
        }
    }

    private void saveChannels() {
        JSONObject obj = new JSONObject();
        try {
            for (Map.Entry<String, Integer> e : channels.entrySet()) {
                obj.put(e.getKey(), e.getValue().intValue());
            }
        } catch (Exception ignored) {
        }
        prefs.edit().putString(P_CHANNELS, obj.toString()).apply();
    }

    private Integer channelNumber(String spoken) {
        String q = VoiceCommands.norm(spoken);
        if (q.length() == 0) {
            return null;
        }
        for (Map.Entry<String, Integer> e : channels.entrySet()) {
            if (VoiceCommands.norm(e.getKey()).equals(q)) {
                return e.getValue();
            }
        }
        for (Map.Entry<String, Integer> e : channels.entrySet()) {
            String k = VoiceCommands.norm(e.getKey());
            if (k.length() > 1 && (q.contains(k) || k.contains(q))) {
                return e.getValue();
            }
        }
        return null;
    }

    private void addChannelFromFields() {
        String name = nameEdit.getText().toString().trim();
        String num = numberEdit.getText().toString().trim();
        if (name.length() == 0 || num.length() == 0) {
            toast("اكتب الاسم والرقم");
            return;
        }
        int n;
        try {
            n = Integer.parseInt(num);
        } catch (NumberFormatException e) {
            toast("الرقم مش صح");
            return;
        }
        channels.put(name, Integer.valueOf(n));
        saveChannels();
        nameEdit.setText("");
        numberEdit.setText("");
        renderChannels();
    }

    private void renderChannels() {
        channelsBox.removeAllViews();
        if (channels.isEmpty()) {
            channelsBox.addView(label("مفيش أسماء قنوات محفوظة لحد الآن", 13, COLOR_MUTED, false));
            return;
        }
        for (final Map.Entry<String, Integer> e : channels.entrySet()) {
            LinearLayout r = new LinearLayout(this);
            r.setOrientation(LinearLayout.HORIZONTAL);
            TextView t = label(e.getKey() + "  →  " + e.getValue(), 15, COLOR_DARK, false);
            addWeighted(r, t, 1f);
            Button del = button("حذف", new Runnable() {
                @Override
                public void run() {
                    channels.remove(e.getKey());
                    saveChannels();
                    renderChannels();
                }
            });
            addWeighted(r, del, 0.4f);
            channelsBox.addView(r);
        }
    }

    // ---------------------------------------------------------------- speech

    private void startListening() {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            result("خدمة التعرف على الصوت مش متاحة على الجهاز. استخدم مربع الكتابة.");
            return;
        }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_AUDIO);
            return;
        }
        ensureSpeech();
        if (listening) {
            speech.stopListening();
            return;
        }
        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "ar-EG");
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "ar-EG");
        intent.putExtra(RecognizerIntent.EXTRA_ONLY_RETURN_LANGUAGE_PREFERENCE, true);
        intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false);
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
        intent.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
        speech.startListening(intent);
        listening = true;
        micButton.setText("🎙 بسمعك... اتكلم");
        heardText.setText("");
    }

    private void ensureSpeech() {
        if (speech != null) {
            return;
        }
        speech = SpeechRecognizer.createSpeechRecognizer(this);
        speech.setRecognitionListener(new RecognitionListener() {
            @Override
            public void onReadyForSpeech(Bundle params) {
                result("اتفضل اتكلم");
            }

            @Override
            public void onBeginningOfSpeech() {
            }

            @Override
            public void onRmsChanged(float rmsdB) {
            }

            @Override
            public void onBufferReceived(byte[] buffer) {
            }

            @Override
            public void onEndOfSpeech() {
                listening = false;
                micButton.setText("🎤 اضغط واتكلم");
            }

            @Override
            public void onError(int error) {
                listening = false;
                micButton.setText("🎤 اضغط واتكلم");
                result("مش سمعت كويس (" + errorText(error) + "). جرب تاني أو اكتب الأمر.");
            }

            @Override
            public void onResults(Bundle results) {
                listening = false;
                micButton.setText("🎤 اضغط واتكلم");
                ArrayList<String> matches =
                        results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                if (matches == null || matches.isEmpty()) {
                    result("مفيش نتيجة، جرب تاني");
                    return;
                }
                String best = matches.get(0);
                heardText.setText("سمعت: " + best);
                execute(VoiceCommands.parse(best));
            }

            @Override
            public void onPartialResults(Bundle partialResults) {
            }

            @Override
            public void onEvent(int eventType, Bundle params) {
            }
        });
    }

    private String errorText(int error) {
        switch (error) {
            case SpeechRecognizer.ERROR_AUDIO:
                return "مشكلة في المايك";
            case SpeechRecognizer.ERROR_CLIENT:
                return "خطأ في التطبيق";
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS:
                return "محتاج صلاحية المايك";
            case SpeechRecognizer.ERROR_NETWORK:
            case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
                return "مشكلة في الشبكة";
            case SpeechRecognizer.ERROR_NO_MATCH:
                return "مفهمتش الكلام";
            case SpeechRecognizer.ERROR_RECOGNIZER_BUSY:
                return "المحرك مشغول، استنى لحظة";
            case SpeechRecognizer.ERROR_SERVER:
                return "خدمة الصوت مش ردت";
            case SpeechRecognizer.ERROR_SPEECH_TIMEOUT:
                return "مسمعتش حاجة";
            default:
                return "خطأ " + error;
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_AUDIO) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                startListening();
            } else {
                result("من غير صلاحية المايك مش هقدر أسمعك. تقدر تستخدم مربع الكتابة.");
            }
        }
    }

    // ---------------------------------------------------------------- network scan

    private void scanNetwork() {
        setStatus("ببحث في الشبكة عن الشاشة ...", COLOR_WARN);
        new Thread(new Runnable() {
            @Override
            public void run() {
                final List<String> found = Collections.synchronizedList(new ArrayList<String>());
                String myIp = localIpv4();
                if (myIp == null) {
                    runOnUiThread(new Runnable() {
                        @Override
                        public void run() {
                            setStatus("مش لاقي شبكة واي فاي. تأكد إن الموبايل متصل.", COLOR_ERR);
                        }
                    });
                    return;
                }
                String prefix = myIp.substring(0, myIp.lastIndexOf('.') + 1);
                ExecutorService pool = Executors.newFixedThreadPool(24);
                for (int i = 1; i <= 254; i++) {
                    final String ip = prefix + i;
                    pool.submit(new Runnable() {
                        @Override
                        public void run() {
                            Socket s = new Socket();
                            try {
                                s.connect(new InetSocketAddress(ip, 3000), 500);
                                found.add(ip);
                            } catch (Exception ignored) {
                            } finally {
                                try {
                                    s.close();
                                } catch (Exception ignored) {
                                }
                            }
                        }
                    });
                }
                pool.shutdown();
                try {
                    pool.awaitTermination(40, TimeUnit.SECONDS);
                } catch (InterruptedException ignored) {
                }
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        if (found.isEmpty()) {
                            setStatus("مالقيتش شاشة على الشبكة. اكتب IP بنفسك.", COLOR_ERR);
                            return;
                        }
                        String first = found.get(0);
                        ipEdit.setText(first);
                        setStatus("لقيت " + found.size() + " جهاز. بجرب " + first, COLOR_WARN);
                        connect(false);
                    }
                });
            }
        }, "lg-scan").start();
    }

    private String localIpv4() {
        try {
            Enumeration<NetworkInterface> ifaces = NetworkInterface.getNetworkInterfaces();
            while (ifaces != null && ifaces.hasMoreElements()) {
                NetworkInterface ni = ifaces.nextElement();
                if (!ni.isUp() || ni.isLoopback()) {
                    continue;
                }
                Enumeration<InetAddress> addrs = ni.getInetAddresses();
                while (addrs.hasMoreElements()) {
                    InetAddress a = addrs.nextElement();
                    if (a instanceof Inet4Address && a.isSiteLocalAddress()) {
                        return a.getHostAddress();
                    }
                }
            }
        } catch (Exception ignored) {
        }
        return null;
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        if (speech != null) {
            try {
                speech.destroy();
            } catch (Exception ignored) {
            }
            speech = null;
        }
        tv.close();
    }
}
