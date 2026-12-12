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
    private static final String P_LAST_GOOD = "last_good_ip";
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
    private int lastPort = 3000;
    private boolean lastSecure = false;
    private final List<String> candidates = new ArrayList<String>();
    private boolean discoveryDone = false;
    private boolean waitingForDiscovery = false;
    private String currentHost = "";
    private String pendingAppName = null;

    private TextView statusChip;
    private TextView infoText;
    private TextView micHint;
    private android.animation.Animator micPulse;
    private TextView logText;
    private final StringBuilder logBuffer = new StringBuilder();
    private final java.util.Map<String, android.graphics.Bitmap> iconCache =
            new java.util.HashMap<String, android.graphics.Bitmap>();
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
            public void onAttempt(String host, int port, boolean secure, int attemptNumber) {
                setStatus("بجرب " + host + ":" + port + (secure ? " (اتصال آمن)" : "")
                        + " - محاولة " + attemptNumber, COLOR_WARN);
            }

            @Override
            public void onPairingPrompt() {
                setStatus("ظهرت رسالة على الشاشة - وافق عليها بزرار الريموت", COLOR_WARN);
            }

            @Override
            public void onConnected(int port, boolean secure) {
                lastPort = port;
                lastSecure = secure;
                if (currentHost != null && currentHost.length() > 0) {
                    prefs.edit().putString(P_LAST_GOOD, currentHost).apply();
                }
                setStatus("متصل بالشاشة - بورت " + port + (secure ? " (آمن)" : ""), COLOR_OK);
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
                appendLog("الاتصال اتقطع. مش هعيد المحاولة لوحدي عشان ما نضربش الشاشة بالطلبات - "
                        + "دوس اتصال لما تحب تجرب تاني.");
                if (reason != null && reason.contains("رفضت المفتاح المحفوظ")) {
                    appendLog("الشاشة رفضت المفتاح المحفوظ، هيتشال وتقدر تقترن من جديد بزرار اتصال.");
                    prefs.edit().remove(P_KEY).apply();
                }
            }

            @Override
            public void onLog(String line) {
                appendLog(line);
            }

            @Override
            public void onFailed(String summary, int lastFailCode, String lastDetail) {
                if (!discoveryDone) {
                    waitingForDiscovery = true;
                    setStatus("مش قدرت أتصل: " + summary + " - بدور على الشاشة...", COLOR_WARN);
                    return;
                }
                if (!candidates.isEmpty()) {
                    tryNextCandidate();
                    return;
                }
                setStatus("فشل الاتصال: " + summary, COLOR_ERR);
                result("آخر خطأ: " + summary + " - بص على كارت التشخيص تحت");
                if (lastFailCode == MiniWebSocket.FAIL_RESET
                        || lastFailCode == MiniWebSocket.FAIL_TIMEOUT
                        || lastFailCode == MiniWebSocket.FAIL_HTTP) {
                    appendLog("خلاصة: الشاشة بتقفل أو مش بترد على الاقتران. جرّب تشغيل "
                            + "LG Connect Apps / Mobile TV On من إعدادات الشاشة > الشبكة.");
                } else if (lastFailCode == MiniWebSocket.FAIL_REFUSED) {
                    appendLog("خلاصة: البورتات 3000 و 3001 مقفولين. الشاشة غالبا LG Connect Apps مقفول.");
                }
            }
        });

        renderChannels();
        ui.postDelayed(new Runnable() {
            @Override
            public void run() {
                autoConnect();
            }
        }, 400);
    }

    // ---------------------------------------------------------------- UI

    /** Colours taken from his own site: deep burgundy, cream, mauve accent. */
    private static final int BURGUNDY = 0xFF6B1E2E;
    private static final int DEEP = 0xFF4E1521;
    private static final int DARKEST = 0xFF2A0A12;
    private static final int CREAM = 0xFFF6F2EB;
    private static final int CARD_WHITE = 0xFFFFFFFF;
    private static final int BORDER = 0xFFE6DCDE;
    private static final int MAUVE = 0xFFC9B2B7;
    private static final int CHARCOAL = 0xFF2B2925;
    private static final int GREEN = 0xFF2E6B3F;

    private int dp(float v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    private android.graphics.drawable.GradientDrawable rounded(int fill, int strokeWidthDp,
                                                              int strokeColor, float radiusDp) {
        android.graphics.drawable.GradientDrawable g =
                new android.graphics.drawable.GradientDrawable();
        g.setShape(android.graphics.drawable.GradientDrawable.RECTANGLE);
        g.setColor(fill);
        g.setCornerRadius(dp(radiusDp));
        if (strokeWidthDp > 0) {
            g.setStroke(dp(strokeWidthDp), strokeColor);
        }
        return g;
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

    private Button primaryButton(String text, int iconRes, final Runnable action) {
        Button b = new Button(this);
        b.setText(text);
        b.setAllCaps(false);
        b.setTextSize(15);
        b.setTextColor(CREAM);
        b.setBackground(rounded(BURGUNDY, 0, 0, 14f));
        b.setPadding(dp(10), dp(12), dp(10), dp(12));
        b.setMinHeight(dp(48));
        b.setStateListAnimator(null);
        if (iconRes != 0) {
            b.setCompoundDrawablesWithIntrinsicBounds(iconRes, 0, 0, 0);
            b.setCompoundDrawablePadding(dp(8));
        }
        b.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                action.run();
            }
        });
        return b;
    }

    private Button outlineButton(String text, int iconRes, final Runnable action) {
        Button b = new Button(this);
        b.setText(text);
        b.setAllCaps(false);
        b.setTextSize(15);
        b.setTextColor(BURGUNDY);
        b.setBackground(rounded(0x00000000, 2, BURGUNDY, 14f));
        b.setPadding(dp(10), dp(12), dp(10), dp(12));
        b.setMinHeight(dp(48));
        b.setStateListAnimator(null);
        if (iconRes != 0) {
            b.setCompoundDrawablesWithIntrinsicBounds(iconRes, 0, 0, 0);
            b.setCompoundDrawablePadding(dp(8));
        }
        b.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                action.run();
            }
        });
        return b;
    }

    private Button button(String text, final Runnable action) {
        return outlineButton(text, 0, action);
    }

    private EditText field(String hint, int inputType) {
        EditText e = new EditText(this);
        e.setHint(hint);
        e.setInputType(inputType);
        e.setTextSize(15);
        e.setTextColor(CHARCOAL);
        e.setHintTextColor(MAUVE);
        e.setBackground(rounded(CARD_WHITE, 1, BORDER, 12f));
        e.setPadding(dp(14), dp(12), dp(14), dp(12));
        return e;
    }

    private LinearLayout row(LinearLayout root) {
        LinearLayout r = new LinearLayout(this);
        r.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(8);
        root.addView(r, lp);
        return r;
    }

    private void addWeighted(LinearLayout parent, View child, float weight) {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0,
                ViewGroup.LayoutParams.WRAP_CONTENT, weight);
        lp.setMargins(dp(4), 0, dp(4), 0);
        parent.addView(child, lp);
    }

    private void gridAdd(LinearLayout grid, View v) {
        gridAdd(grid, v, 2);
    }

    private void gridAdd(LinearLayout grid, View v, int perRow) {
        if (gridRow == null || gridRowCount >= perRow) {
            gridRow = new LinearLayout(this);
            gridRow.setOrientation(LinearLayout.HORIZONTAL);
            grid.addView(gridRow, new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
            gridRowCount = 0;
        }
        addWeighted(gridRow, v, 1f);
        gridRowCount++;
    }

    /** A white card with a burgundy icon + heading, the way the site lays sections out. */
    private LinearLayout card(LinearLayout root, String title, int iconRes) {
        LinearLayout cardBox = new LinearLayout(this);
        cardBox.setOrientation(LinearLayout.VERTICAL);
        cardBox.setBackground(rounded(CARD_WHITE, 1, BORDER, 18f));
        cardBox.setPadding(dp(16), dp(14), dp(16), dp(16));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.bottomMargin = dp(14);
        root.addView(cardBox, lp);

        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(android.view.Gravity.CENTER_VERTICAL);
        if (iconRes != 0) {
            android.widget.ImageView icon = new android.widget.ImageView(this);
            icon.setImageResource(iconRes);
            icon.setColorFilter(BURGUNDY);
            LinearLayout.LayoutParams ip = new LinearLayout.LayoutParams(dp(22), dp(22));
            ip.leftMargin = dp(0);
            ip.rightMargin = dp(8);
            head.addView(icon, ip);
        }
        TextView t = label(title, 17, BURGUNDY, true);
        head.addView(t);
        LinearLayout.LayoutParams hlp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        hlp.bottomMargin = dp(6);
        cardBox.addView(head, hlp);
        return cardBox;
    }

    private void buildUi() {
        ScrollView scroll = new ScrollView(this);
        scroll.setBackgroundColor(CREAM);
        scroll.setFillViewport(true);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        root.setPadding(dp(14), dp(0), dp(14), dp(28));
        scroll.addView(root, new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        setContentView(scroll);

        // ---- header bar
        LinearLayout header = new LinearLayout(this);
        header.setOrientation(LinearLayout.HORIZONTAL);
        header.setGravity(android.view.Gravity.CENTER_VERTICAL);
        header.setBackgroundColor(DEEP);
        header.setPadding(dp(18), dp(18), dp(18), dp(18));
        LinearLayout.LayoutParams headerLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        headerLp.leftMargin = dp(-14);
        headerLp.rightMargin = dp(-14);
        root.addView(header, headerLp);

        LinearLayout titleBox = new LinearLayout(this);
        titleBox.setOrientation(LinearLayout.VERTICAL);
        TextView title = label(getString(R.string.app_name), 23, CREAM, true);
        titleBox.addView(title);
        TextView sub = label("شاشة LG على نفس الواي فاي", 12, MAUVE, false);
        titleBox.addView(sub);
        header.addView(titleBox, new LinearLayout.LayoutParams(0,
                ViewGroup.LayoutParams.WRAP_CONTENT, 1f));

        statusChip = label("غير متصل", 13, CREAM, true);
        statusChip.setGravity(android.view.Gravity.CENTER);
        statusChip.setPadding(dp(14), dp(7), dp(14), dp(7));
        statusChip.setBackground(rounded(BURGUNDY, 1, MAUVE, 20f));
        header.addView(statusChip);

        infoText = label("", 12, CHARCOAL, false);
        infoText.setPadding(dp(4), dp(10), dp(4), dp(2));
        root.addView(infoText);

        // ---- TV card
        LinearLayout tvCard = card(root, "الشاشة", R.drawable.ic_tv);
        LinearLayout ipRow = new LinearLayout(this);
        ipRow.setOrientation(LinearLayout.HORIZONTAL);
        ipRow.setGravity(android.view.Gravity.CENTER_VERTICAL);
        ipEdit = field("IP الشاشة (اختياري)", InputType.TYPE_CLASS_PHONE);
        addWeighted(ipRow, ipEdit, 1f);
        addWeighted(ipRow, primaryButton("اتصال", 0, new Runnable() {
            @Override
            public void run() {
                connect(false);
            }
        }), 0.5f);
        tvCard.addView(ipRow, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));

        LinearLayout findRow = new LinearLayout(this);
        findRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams findLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        findLp.topMargin = dp(8);
        findRow.addView(primaryButton("دوّر على الشاشة تاني", R.drawable.ic_refresh, new Runnable() {
            @Override
            public void run() {
                scanNetwork();
            }
        }), new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        tvCard.addView(findRow, findLp);

        // ---- diagnostics
        LinearLayout diagCard = card(root, "التشخيص", R.drawable.ic_refresh);
        diagCard.addView(label("لو الاتصال فشل، ابعتلي الكلام اللي هنا زي ما هو",
                12, CHARCOAL, false));
        logText = label("", 11, CHARCOAL, false);
        logText.setTypeface(android.graphics.Typeface.MONOSPACE);
        logText.setTextIsSelectable(true);
        logText.setBackground(rounded(CREAM, 1, BORDER, 10f));
        logText.setPadding(dp(10), dp(8), dp(10), dp(8));
        LinearLayout.LayoutParams logLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        logLp.topMargin = dp(8);
        diagCard.addView(logText, logLp);
        LinearLayout logRow = new LinearLayout(this);
        logRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams lrLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lrLp.topMargin = dp(8);
        addWeighted(logRow, outlineButton("نسخ التشخيص", 0, new Runnable() {
            @Override
            public void run() {
                copyLog();
            }
        }), 1f);
        addWeighted(logRow, outlineButton("اختبار", 0, new Runnable() {
            @Override
            public void run() {
                testOneRequest();
            }
        }), 0.6f);
        addWeighted(logRow, outlineButton("امسح", 0, new Runnable() {
            @Override
            public void run() {
                logBuffer.setLength(0);
                logText.setText("");
            }
        }), 0.6f);
        diagCard.addView(logRow, lrLp);

        // ---- voice card
        LinearLayout voiceCard = card(root, "الأوامر بالصوت", R.drawable.ic_mic);
        LinearLayout micWrap = new LinearLayout(this);
        micWrap.setOrientation(LinearLayout.HORIZONTAL);
        micWrap.setGravity(android.view.Gravity.CENTER);
        micButton = new Button(this);
        micButton.setBackground(rounded(BURGUNDY, 3, DEEP, 60f));
        micButton.setPadding(0, 0, 0, 0);
        micButton.setStateListAnimator(null);
        LinearLayout.LayoutParams micLp = new LinearLayout.LayoutParams(dp(112), dp(112));
        micLp.topMargin = dp(6);
        micLp.bottomMargin = dp(10);
        micButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                startListening();
            }
        });
        micButton.setGravity(android.view.Gravity.CENTER);
        android.graphics.drawable.Drawable micIcon =
                getResources().getDrawable(R.drawable.ic_mic, getTheme());
        micIcon.setBounds(0, 0, dp(44), dp(44));
        micButton.setCompoundDrawables(null, micIcon, null, null);
        micWrap.addView(micButton, micLp);
        voiceCard.addView(micWrap);

        micHint = label("دوس واتكلم: شغل يوتيوب، قناة ٥، وطي الصوت", 13, CHARCOAL, false);
        micHint.setGravity(android.view.Gravity.CENTER);
        voiceCard.addView(micHint);

        heardText = label("", 14, BURGUNDY, false);
        heardText.setGravity(android.view.Gravity.CENTER);
        heardText.setPadding(0, dp(6), 0, 0);
        voiceCard.addView(heardText);
        resultText = label("", 14, CHARCOAL, true);
        resultText.setGravity(android.view.Gravity.CENTER);
        resultText.setPadding(0, dp(4), 0, dp(4));
        voiceCard.addView(resultText);

        LinearLayout cmdRow = new LinearLayout(this);
        cmdRow.setOrientation(LinearLayout.HORIZONTAL);
        cmdRow.setGravity(android.view.Gravity.CENTER_VERTICAL);
        cmdEdit = field("أو اكتب الأمر هنا", InputType.TYPE_CLASS_TEXT);
        addWeighted(cmdRow, cmdEdit, 1f);
        addWeighted(cmdRow, primaryButton("نفّذ", 0, new Runnable() {
            @Override
            public void run() {
                String t = cmdEdit.getText().toString();
                heardText.setText(t);
                execute(VoiceCommands.parse(t));
            }
        }), 0.45f);
        LinearLayout.LayoutParams cmdLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        cmdLp.topMargin = dp(8);
        voiceCard.addView(cmdRow, cmdLp);

        // ---- control card
        LinearLayout controlCard = card(root, "التحكم", R.drawable.ic_vol_up);
        LinearLayout volRow = new LinearLayout(this);
        volRow.setOrientation(LinearLayout.HORIZONTAL);
        addWeighted(volRow, primaryButton("أعلى", R.drawable.ic_vol_up, new Runnable() {
            @Override
            public void run() {
                volumeUp();
            }
        }), 1f);
        addWeighted(volRow, primaryButton("أوطى", R.drawable.ic_vol_down, new Runnable() {
            @Override
            public void run() {
                volumeDown();
            }
        }), 1f);
        addWeighted(volRow, outlineButton("كتم", R.drawable.ic_mute, new Runnable() {
            @Override
            public void run() {
                toggleMute();
            }
        }), 0.8f);
        controlCard.addView(volRow);

        volumeText = label("", 13, CHARCOAL, false);
        volumeText.setPadding(dp(4), dp(8), dp(4), 0);
        controlCard.addView(volumeText);

        channelEdit = field("القناة", InputType.TYPE_CLASS_NUMBER);
        channelEdit.setTextSize(20);
        channelEdit.setGravity(android.view.Gravity.CENTER);
        LinearLayout.LayoutParams chLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        chLp.topMargin = dp(12);
        controlCard.addView(channelEdit, chLp);

        LinearLayout pad = new LinearLayout(this);
        pad.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams padLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        padLp.topMargin = dp(6);
        controlCard.addView(pad, padLp);
        String[][] keys = {{"1", "2", "3"}, {"4", "5", "6"}, {"7", "8", "9"}, {"C", "0", "روح"}};
        for (int r = 0; r < keys.length; r++) {
            LinearLayout padRow = new LinearLayout(this);
            padRow.setOrientation(LinearLayout.HORIZONTAL);
            LinearLayout.LayoutParams prLp = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            prLp.topMargin = dp(6);
            pad.addView(padRow, prLp);
            for (int c = 0; c < keys[r].length; c++) {
                final String key = keys[r][c];
                Button k = new Button(this);
                k.setText(key);
                k.setTextSize(19);
                k.setAllCaps(false);
                k.setStateListAnimator(null);
                k.setMinHeight(dp(52));
                if ("روح".equals(key)) {
                    k.setTextColor(CREAM);
                    k.setBackground(rounded(BURGUNDY, 0, 0, 14f));
                } else {
                    k.setTextColor(BURGUNDY);
                    k.setBackground(rounded(CREAM, 1, BORDER, 14f));
                }
                k.setOnClickListener(new View.OnClickListener() {
                    @Override
                    public void onClick(View v) {
                        onKeypad(key);
                    }
                });
                addWeighted(padRow, k, 1f);
            }
        }

        LinearLayout chStepRow = new LinearLayout(this);
        chStepRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams csLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        csLp.topMargin = dp(10);
        addWeighted(chStepRow, outlineButton("قناة +", 0, new Runnable() {
            @Override
            public void run() {
                channelStep(true);
            }
        }), 1f);
        addWeighted(chStepRow, outlineButton("قناة -", 0, new Runnable() {
            @Override
            public void run() {
                channelStep(false);
            }
        }), 1f);
        controlCard.addView(chStepRow, csLp);

        LinearLayout powerRow = new LinearLayout(this);
        powerRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams pwLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        pwLp.topMargin = dp(10);
        powerRow.addView(outlineButton("إطفاء الشاشة", R.drawable.ic_power, new Runnable() {
            @Override
            public void run() {
                powerOff();
            }
        }), new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        controlCard.addView(powerRow, pwLp);

        // ---- inputs
        LinearLayout inputCard = card(root, "المدخلات", R.drawable.ic_input);
        inputsGrid = new LinearLayout(this);
        inputsGrid.setOrientation(LinearLayout.VERTICAL);
        inputCard.addView(inputsGrid);
        inputCard.addView(outlineButton("تحديث المدخلات", R.drawable.ic_refresh, new Runnable() {
            @Override
            public void run() {
                refreshInputs();
            }
        }));

        // ---- apps
        LinearLayout appsCard = card(root, "التطبيقات", R.drawable.ic_apps);
        appsGrid = new LinearLayout(this);
        appsGrid.setOrientation(LinearLayout.VERTICAL);
        appsCard.addView(appsGrid);
        appsCard.addView(outlineButton("تحديث التطبيقات", R.drawable.ic_refresh, new Runnable() {
            @Override
            public void run() {
                refreshApps();
            }
        }));

        // ---- channel names
        LinearLayout namesCard = card(root, "أسماء القنوات", R.drawable.ic_apps);
        namesCard.addView(label("اكتب اسم القناة زي ما بتقولها ورقمها، وبعد كده قول: شغل نايل دراما",
                12, CHARCOAL, false));
        channelsBox = new LinearLayout(this);
        channelsBox.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams boxLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        boxLp.topMargin = dp(6);
        namesCard.addView(channelsBox, boxLp);

        LinearLayout addRow = new LinearLayout(this);
        addRow.setOrientation(LinearLayout.HORIZONTAL);
        addRow.setGravity(android.view.Gravity.CENTER_VERTICAL);
        nameEdit = field("اسم القناة", InputType.TYPE_CLASS_TEXT);
        addWeighted(addRow, nameEdit, 1f);
        numberEdit = field("الرقم", InputType.TYPE_CLASS_NUMBER);
        addWeighted(addRow, numberEdit, 0.55f);
        addWeighted(addRow, primaryButton("إضافة", 0, new Runnable() {
            @Override
            public void run() {
                addChannelFromFields();
            }
        }), 0.55f);
        LinearLayout.LayoutParams addLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        addLp.topMargin = dp(8);
        namesCard.addView(addRow, addLp);

        TextView foot = label("أول مرة بس: وافق على الرسالة اللي تظهر على الشاشة بزرار الريموت. "
                + "بعد كده التطبيق بيتصل لوحده.", 12, CHARCOAL, false);
        foot.setGravity(android.view.Gravity.CENTER);
        foot.setPadding(dp(8), dp(4), dp(8), dp(10));
        root.addView(foot);
    }

    private boolean onMainThread() {
        return android.os.Looper.myLooper() == android.os.Looper.getMainLooper();
    }

    private void appendLog(final String line) {
        if (!onMainThread()) {
            ui.post(new Runnable() {
                @Override
                public void run() {
                    appendLog(line);
                }
            });
            return;
        }
        String ts = new java.text.SimpleDateFormat("HH:mm:ss", java.util.Locale.US)
                .format(new java.util.Date());
        logBuffer.append(ts).append("  ").append(line).append('\n');
        if (logBuffer.length() > 9000) {
            logBuffer.delete(0, logBuffer.length() - 9000);
        }
        if (logText != null) {
            logText.setText(logBuffer.toString());
        }
    }

    /** One controlled request, so a test does not turn into a burst of retries. */
    private void testOneRequest() {
        if (!tv.isConnected()) {
            result("مش متصل، دوس اتصال الأول");
            return;
        }
        appendLog("=== اختبار: getSystemInfo ===");
        tv.request("ssap://system/getSystemInfo", null, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                result(ok ? "الشاشة ردت على الاختبار" : "الشاشة ما ردتش: " + error);
            }
        });
    }

    private void copyLog() {
        try {
            android.content.ClipboardManager cm = (android.content.ClipboardManager)
                    getSystemService(Context.CLIPBOARD_SERVICE);
            cm.setPrimaryClip(android.content.ClipData.newPlainText("lg-remote-log",
                    logBuffer.toString()));
            toast("تم نسخ التشخيص");
        } catch (Exception e) {
            toast("مش قدرت أنسخ");
        }
    }

    private void setMicListening(boolean on) {
        if (micButton == null) {
            return;
        }
        if (on) {
            micButton.setBackground(rounded(MAUVE, 3, BURGUNDY, 60f));
            if (micHint != null) {
                micHint.setText("بسمعك... اتكلم");
                micHint.setTextColor(BURGUNDY);
            }
            startPulse();
        } else {
            micButton.setBackground(rounded(BURGUNDY, 3, DEEP, 60f));
            if (micHint != null) {
                micHint.setText("دوس واتكلم: شغل يوتيوب، قناة ٥، وطي الصوت");
                micHint.setTextColor(CHARCOAL);
            }
            stopPulse();
        }
    }

    private void onKeypad(String key) {
        String cur = channelEdit.getText().toString();
        if ("C".equals(key)) {
            channelEdit.setText("");
            return;
        }
        if ("روح".equals(key)) {
            if (cur.length() == 0) {
                result("اكتب رقم القناة الأول");
                return;
            }
            try {
                setChannel(Integer.parseInt(cur));
            } catch (NumberFormatException e) {
                result("رقم القناة مش صح");
            }
            return;
        }
        if (cur.length() >= 4) {
            return;
        }
        channelEdit.setText(cur + key);
        channelEdit.setSelection(channelEdit.getText().length());
    }

    private void startPulse() {
        if (micButton == null) {
            return;
        }
        stopPulse();
        android.animation.ObjectAnimator sx = android.animation.ObjectAnimator
                .ofFloat(micButton, "scaleX", 1f, 1.1f);
        android.animation.ObjectAnimator sy = android.animation.ObjectAnimator
                .ofFloat(micButton, "scaleY", 1f, 1.1f);
        android.animation.AnimatorSet set = new android.animation.AnimatorSet();
        set.playTogether(sx, sy);
        set.setDuration(650);
        set.setInterpolator(new android.view.animation.AccelerateDecelerateInterpolator());
        sx.setRepeatMode(android.animation.ValueAnimator.REVERSE);
        sx.setRepeatCount(android.animation.ValueAnimator.INFINITE);
        sy.setRepeatMode(android.animation.ValueAnimator.REVERSE);
        sy.setRepeatCount(android.animation.ValueAnimator.INFINITE);
        micPulse = set;
        set.start();
    }

    private void stopPulse() {
        if (micPulse != null) {
            micPulse.cancel();
            micPulse = null;
        }
        if (micButton != null) {
            micButton.setScaleX(1f);
            micButton.setScaleY(1f);
        }
    }

    // ---------------------------------------------------------------- status helpers

    private void setStatus(final String text, final int color) {
        if (!onMainThread()) {
            ui.post(new Runnable() {
                @Override
                public void run() {
                    setStatus(text, color);
                }
            });
            return;
        }
        if (infoText != null) {
            infoText.setText(text);
        }
        if (statusChip == null) {
            return;
        }
        statusChip.setTextColor(CREAM);
        if (color == COLOR_OK) {
            statusChip.setText("متصل");
            statusChip.setBackground(rounded(GREEN, 0, 0, 20f));
        } else if (color == COLOR_WARN) {
            statusChip.setText("بيحاول");
            statusChip.setBackground(rounded(BURGUNDY, 1, MAUVE, 20f));
        } else {
            statusChip.setText("غير متصل");
            statusChip.setBackground(rounded(DARKEST, 1, MAUVE, 20f));
        }
    }

    private void result(final String text) {
        if (!onMainThread()) {
            ui.post(new Runnable() {
                @Override
                public void run() {
                    result(text);
                }
            });
            return;
        }
        if (resultText != null) {
            resultText.setText(text);
        }
    }

    private void toast(final String text) {
        if (!onMainThread()) {
            ui.post(new Runnable() {
                @Override
                public void run() {
                    toast(text);
                }
            });
            return;
        }
        Toast.makeText(this, text, Toast.LENGTH_SHORT).show();
    }

    // ---------------------------------------------------------------- connection

    private void connect(final boolean retry) {
        connectTo(ipEdit.getText().toString().trim(), retry);
    }

    private void connectTo(final String ip, final boolean retry) {
        if (ip == null || ip.length() == 0) {
            toast("اكتب IP الشاشة الأول");
            return;
        }
        pairingRetry = retry;
        currentHost = ip;
        prefs.edit().putString(P_IP, ip).apply();
        setStatus("بجرب أتصل بـ " + ip + " ...", COLOR_WARN);
        tv.connect(ip, prefs.getString(P_KEY, null));
    }

    /** No typing: remember the last TV that worked, and find one with SSDP. */
    private void autoConnect() {
        String last = prefs.getString(P_LAST_GOOD, "");
        if (last == null || last.length() == 0) {
            last = "";
        }
        if (last.length() > 0) {
            ipEdit.setText(last);
            setStatus("بجرب الشاشة المحفوظة " + last + " ...", COLOR_WARN);
            connectTo(last, false);
        } else {
            setStatus("بدور على الشاشة على الشبكة ...", COLOR_WARN);
        }
        startDiscovery(last);
    }

    private void startDiscovery(final String skipIp) {
        new Thread(new Runnable() {
            @Override
            public void run() {
                final List<String> found = SsdpDiscovery.discover(4500);
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        discoveryDone = true;
                        candidates.clear();
                        for (int i = 0; i < found.size(); i++) {
                            if (skipIp == null || !skipIp.equals(found.get(i))) {
                                candidates.add(found.get(i));
                            }
                        }
                        if (!found.isEmpty()) {
                            setStatus("لقيت الشاشة على " + found.get(0), COLOR_WARN);
                        }
                        if (waitingForDiscovery || skipIp == null || skipIp.length() == 0) {
                            tryNextCandidate();
                        }
                    }
                });
            }
        }, "lg-ssdp").start();
    }

    private void tryNextCandidate() {
        if (tv.isConnected()) {
            return;
        }
        if (candidates.isEmpty()) {
            noTvFound();
            return;
        }
        String ip = candidates.remove(0);
        ipEdit.setText(ip);
        setStatus("بجرب " + ip + " ...", COLOR_WARN);
        connectTo(ip, false);
    }

    private void noTvFound() {
        setStatus("مفيش شاشة على الشبكة، اتأكد إن الموبايل والتلفزيون على نفس الواي فاي", COLOR_ERR);
    }

    private void refreshInfo() {
        tv.request("ssap://system/getSystemInfo", null, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                if (ok && payload != null) {
                    String model = payload.optString("modelName", "");
                    if (model.length() > 0) {
                        setStatus("متصل بـ " + model + " - بورت " + lastPort
                                + (lastSecure ? " (آمن)" : ""), COLOR_OK);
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
                    appendLog("listApps فشل: " + error);
                    refreshLaunchPoints();
                    return;
                }
                JSONArray arr = payload.optJSONArray("apps");
                fillApps(arr, "apps");
                if (apps.isEmpty()) {
                    appendLog("listApps رجع فاضي، بجرب listLaunchPoints");
                    refreshLaunchPoints();
                    return;
                }
                afterAppsLoaded();
            }
        });
    }

    private void refreshLaunchPoints() {
        tv.request("ssap://com.webos.applicationManager/listLaunchPoints", null,
                new SsapClient.Callback() {
                    @Override
                    public void onResult(boolean ok, JSONObject payload, String error) {
                        if (!ok || payload == null) {
                            appendLog("listLaunchPoints فشل: " + error);
                            afterAppsLoaded();
                            return;
                        }
                        fillApps(payload.optJSONArray("launchPoints"), "launchPoints");
                        afterAppsLoaded();
                    }
                });
    }

    private void fillApps(JSONArray arr, String source) {
        apps.clear();
        if (arr == null) {
            appendLog("الرد مافيهوش مصفوفة تطبيقات (" + source + ")");
            return;
        }
        for (int i = 0; i < arr.length(); i++) {
            JSONObject app = arr.optJSONObject(i);
            if (app == null) {
                continue;
            }
            String id = app.optString("id", "");
            if (id.length() == 0) {
                id = app.optString("launchPointId", "");
            }
            String name = app.optString("title", "");
            if (name.length() == 0) {
                name = app.optString("name", "");
            }
            if (id.length() == 0 || name.length() == 0) {
                continue;
            }
            String icon = app.optString("icon", "");
            if (icon.length() == 0) {
                icon = app.optString("largeIcon", "");
            }
            apps.add(new String[]{id, name, icon});
        }
        Collections.sort(apps, new Comparator<String[]>() {
            @Override
            public int compare(String[] a, String[] b) {
                return a[1].compareToIgnoreCase(b[1]);
            }
        });
        appendLog("قائمة التطبيقات (" + source + "): " + apps.size());
        for (int i = 0; i < apps.size() && i < 40; i++) {
            appendLog("  app " + apps.get(i)[0] + " = " + apps.get(i)[1]);
        }
    }

    private void afterAppsLoaded() {
        renderApps();
        result("التطبيقات: " + apps.size());
        if (pendingAppName != null) {
            String name = pendingAppName;
            pendingAppName = null;
            openByName(name);
        }
    }

    private void renderApps() {
        appsGrid.removeAllViews();
        gridRow = null;
        gridRowCount = 0;
        for (int i = 0; i < apps.size(); i++) {
            final String id = apps.get(i)[0];
            String name = apps.get(i)[1];
            String iconUrl = apps.get(i).length > 2 ? apps.get(i)[2] : "";

            LinearLayout tile = new LinearLayout(this);
            tile.setOrientation(LinearLayout.VERTICAL);
            tile.setGravity(android.view.Gravity.CENTER);
            tile.setPadding(dp(6), dp(10), dp(6), dp(10));
            tile.setBackground(rounded(CREAM, 1, BORDER, 14f));
            tile.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    launchApp(id, null);
                }
            });

            android.widget.ImageView icon = new android.widget.ImageView(this);
            icon.setImageResource(R.drawable.ic_apps);
            icon.setColorFilter(MAUVE);
            tile.addView(icon, new LinearLayout.LayoutParams(dp(40), dp(40)));
            if (iconUrl != null && iconUrl.length() > 0) {
                loadAppIcon(icon, iconUrl);
            }

            TextView tv = label(name, 12, CHARCOAL, false);
            tv.setGravity(android.view.Gravity.CENTER);
            tv.setMaxLines(2);
            LinearLayout.LayoutParams tvLp = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            tvLp.topMargin = dp(6);
            tile.addView(tv, tvLp);

            gridAdd(appsGrid, tile, 3);
        }
        if (apps.isEmpty()) {
            appsGrid.addView(label("اضغط تحديث بعد الاتصال", 13, COLOR_MUTED, false));
        }
    }

    private void loadAppIcon(final android.widget.ImageView view, final String url) {
        android.graphics.Bitmap cached = iconCache.get(url);
        if (cached != null) {
            view.clearColorFilter();
            view.setImageBitmap(cached);
            return;
        }
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    java.net.URL u = new java.net.URL(url);
                    java.net.HttpURLConnection c = (java.net.HttpURLConnection) u.openConnection();
                    c.setConnectTimeout(4000);
                    c.setReadTimeout(4000);
                    java.io.InputStream is = c.getInputStream();
                    final android.graphics.Bitmap bmp = android.graphics.BitmapFactory.decodeStream(is);
                    is.close();
                    if (bmp != null) {
                        runOnUiThread(new Runnable() {
                            @Override
                            public void run() {
                                iconCache.put(url, bmp);
                                view.clearColorFilter();
                                view.setImageBitmap(bmp);
                            }
                        });
                    }
                } catch (Exception ignored) {
                }
            }
        }, "lg-icon").start();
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
        commandWithFallback("ssap://audio/volumeUp", null, "الصوت أعلى", "VOLUMEUP", true);
    }

    private void volumeDown() {
        commandWithFallback("ssap://audio/volumeDown", null, "الصوت أوطى", "VOLUMEDOWN", true);
    }

    /**
     * Sends the ssap request first; if the TV errors, times out or answers
     * returnValue:false, sends the same thing as a remote-control key over the
     * pointer socket, which is what a real remote sends.
     */
    private void commandWithFallback(String uri, JSONObject payload, final String okMessage,
                                     final String keyName, final boolean refreshVolume) {
        tv.request(uri, payload, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject p, String error) {
                if (ok) {
                    result(okMessage);
                    if (refreshVolume) {
                        refreshInfo();
                    }
                } else {
                    appendLog("ssap فشل (" + error + ")، بجرب زرار " + keyName);
                    result(okMessage + " - بجرب زرار الريموت");
                    sendKey(keyName);
                    if (refreshVolume) {
                        ui.postDelayed(new Runnable() {
                            @Override
                            public void run() {
                                refreshInfo();
                            }
                        }, 800);
                    }
                }
            }
        });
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
        commandWithFallback(up ? "ssap://tv/channelUp" : "ssap://tv/channelDown", null,
                up ? "قناة أعلى" : "قناة أوطى", up ? "CHANNELUP" : "CHANNELDOWN", false);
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
        appendLog("launch " + id);
        tv.request("ssap://system.launcher/launch", p, new SsapClient.Callback() {
            @Override
            public void onResult(boolean ok, JSONObject payload, String error) {
                if (ok) {
                    result("تم فتح التطبيق");
                } else {
                    result("مش قدرت أفتح التطبيق: " + error);
                    appendLog("launch فشل للتطبيق " + id + ": " + error);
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
                        boolean secure = path.startsWith("wss");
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
                        int port = secure ? 3001 : 3000;
                        if (colon > 0) {
                            try {
                                port = Integer.parseInt(hostPort.substring(colon + 1));
                            } catch (NumberFormatException ignored) {
                            }
                        }
                        final MiniWebSocket keySocket = new MiniWebSocket();
                        keySocket.connect(host, port, secure, new MiniWebSocket.Stage() {
                            @Override
                            public void stage(String text) {
                                appendLog("pointer: " + text);
                            }

                            @Override
                            public void frame(String raw) {
                            }
                        }, new MiniWebSocket.Listener() {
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
                            public void onClosed(int failCode, String detail) {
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
        if (apps.isEmpty()) {
            pendingAppName = spoken;
            result("بجيب قائمة التطبيقات الأول...");
            appendLog("مفيش قائمة تطبيقات محمّلة، بجيبها وأحاول تاني: " + spoken);
            refreshApps();
            return;
        }
        String appId = findAppId(spoken);
        if (appId == null) {
            appendLog("مفيش تطبيق مطابق لـ " + spoken + " (" + apps.size() + " تطبيق متاح)");
            result("مش لاقي تطبيق أو قناة اسمها " + spoken);
            return;
        }
        appendLog("اخترت " + appId + " لـ " + spoken);
        launchApp(appId, spoken);
    }

    private String findAppId(String spoken) {
        return AppMatcher.find(apps, spoken);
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
        setMicListening(true);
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
                setMicListening(false);
            }

            @Override
            public void onError(int error) {
                listening = false;
                setMicListening(false);
                result("مش سمعت كويس (" + errorText(error) + "). جرب تاني أو اكتب الأمر.");
            }

            @Override
            public void onResults(Bundle results) {
                listening = false;
                setMicListening(false);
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
        setStatus("بدور على الشاشة على الشبكة ...", COLOR_WARN);
        new Thread(new Runnable() {
            @Override
            public void run() {
                List<String> found = SsdpDiscovery.discover(4500);
                if (found.isEmpty()) {
                    found = tcpScan();
                }
                final List<String> result = found;
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        discoveryDone = true;
                        if (result.isEmpty()) {
                            noTvFound();
                            return;
                        }
                        ipEdit.setText(result.get(0));
                        setStatus("لقيت الشاشة على " + result.get(0), COLOR_OK);
                        connectTo(result.get(0), false);
                    }
                });
            }
        }, "lg-scan").start();
    }

    /** Last resort: try every address on this /24 on the two SSAP ports. */
    private List<String> tcpScan() {
        final List<String> found = Collections.synchronizedList(new ArrayList<String>());
        String myIp = localIpv4();
        if (myIp == null) {
            return found;
        }
        String prefix = myIp.substring(0, myIp.lastIndexOf('.') + 1);
        ExecutorService pool = Executors.newFixedThreadPool(24);
        for (int i = 1; i <= 254; i++) {
            final String ip = prefix + i;
            pool.submit(new Runnable() {
                @Override
                public void run() {
                    int[] ports = {3000, 3001};
                    for (int p = 0; p < ports.length; p++) {
                        Socket s = new Socket();
                        try {
                            s.connect(new InetSocketAddress(ip, ports[p]), 500);
                            found.add(ip);
                            break;
                        } catch (Exception ignored) {
                        } finally {
                            try {
                                s.close();
                            } catch (Exception ignored) {
                            }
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
        return found;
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
