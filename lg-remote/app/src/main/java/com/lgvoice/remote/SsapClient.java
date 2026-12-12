package com.lgvoice.remote;

import android.os.Handler;
import android.os.Looper;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * SSAP client for LG webOS TVs.
 *
 * Tries ws:// on port 3000 first and wss:// on port 3001 (self-signed certificate)
 * second, retries each port once, and reports the stage it failed at so the UI can
 * tell the user what actually went wrong.
 */
final class SsapClient {

    interface Callback {
        void onResult(boolean ok, JSONObject payload, String error);
    }

    interface Listener {
        void onAttempt(String host, int port, boolean secure, int attemptNumber);

        void onPairingPrompt();

        void onConnected(int port, boolean secure);

        void onClientKey(String clientKey);

        void onDisconnected(String reason);

        void onFailed(String summary, int lastFailCode, String lastDetail);

        void onLog(String line);
    }

    /** Newer firmware serves SSAP over TLS on 3001, so that is tried first. */
    private static final int[] PORTS = {3001, 3000};
    private static final int MAX_ATTEMPTS_PER_PORT = 2;
    private static final long RETRY_DELAY_MS = 1200L;

    /** Same manifest webOS clients use; the TV ignores a register without it. */
    private static final String SIGNATURE =
            "eyJhbGdvcml0aG0iOiJSU0EtU0hBMjU2Iiwia2V5SWQiOiJ0ZXN0LXNpZ25pbm"
                    + "ctY2VydCIsInNpZ25hdHVyZVZlcnNpb24iOjF9.hrVRgjCwXVvE2OOSpDZ58hR"
                    + "+59aFNwYDyjQgKk3auukd7pcegmE2CzPCa0bJ0ZsRAcKkCTJrWo5iDzNhMBWRy"
                    + "aMOv5zWSrthlf7G128qvIlpMT0YNY+n/FaOHE73uLrS/g7swl3/qH/BGFG2Hu4"
                    + "RlL48eb3lLKqTt2xKHdCs6Cd4RMfJPYnzgvI4BNrFUKsjkcu+WD4OO2A27Pq1n"
                    + "50cMchmcaXadJhGrOqH5YmHdOCj5NSHzJYrsW0HPlpuAx/ECMeIZYDh6RMqaFM"
                    + "2DXzdKX9NmmyqzJ3o/0lkk/N97gfVRLW5hA29yeAwaCViZNCP8iC9aO0q9fQoj"
                    + "oa7NQnAtw==";

    private static final String[] PERMISSIONS = {
            "LAUNCH", "LAUNCH_WEBAPP", "APP_TO_APP", "CLOSE", "TEST_OPEN", "TEST_PROTECTED",
            "CONTROL_AUDIO", "CONTROL_DISPLAY", "CONTROL_INPUT_JOYSTICK",
            "CONTROL_INPUT_MEDIA_RECORDING", "CONTROL_INPUT_MEDIA_PLAYBACK", "CONTROL_INPUT_TV",
            "CONTROL_POWER", "CONTROL_TV_SCREEN", "READ_APP_STATUS", "READ_CURRENT_CHANNEL",
            "READ_INPUT_DEVICE_LIST", "READ_NETWORK_STATE", "READ_RUNNING_APPS",
            "READ_TV_CHANNEL_LIST", "WRITE_NOTIFICATION_TOAST", "READ_POWER_STATE",
            "READ_COUNTRY_INFO", "CONTROL_INPUT_TEXT", "CONTROL_MOUSE_AND_KEYBOARD",
            "READ_INSTALLED_APPS", "READ_SETTINGS"
    };

    private static final String[] SIGNED_PERMISSIONS = {
            "TEST_SECURE", "CONTROL_INPUT_TEXT", "CONTROL_MOUSE_AND_KEYBOARD",
            "READ_INSTALLED_APPS", "READ_LGE_SDX", "READ_NOTIFICATIONS", "SEARCH",
            "WRITE_SETTINGS", "WRITE_NOTIFICATION_ALERT", "CONTROL_POWER",
            "READ_CURRENT_CHANNEL", "READ_RUNNING_APPS", "READ_UPDATE_INFO",
            "UPDATE_FROM_REMOTE_APP", "READ_LGE_TV_INPUT_EVENTS", "READ_TV_CURRENT_TIME"
    };

    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Map<String, Callback> pending = new HashMap<String, Callback>();
    private final Map<String, Runnable> timeouts = new HashMap<String, Runnable>();
    private MiniWebSocket ws;
    private Listener listener;
    private int counter = 0;
    private volatile boolean connected = false;

    private String host = "";
    private String clientKey;
    private String registerId = "";
    private int portIndex = 0;
    private int attemptNo = 0;
    private boolean registered = false;
    private boolean handshakeOk = false;
    private int lastCode = MiniWebSocket.FAIL_UNKNOWN;
    private String lastDetail = "";
    private boolean stopped = false;
    private int attemptToken = 0;
    private int currentPort = 3000;
    private boolean currentSecure = false;

    boolean isConnected() {
        return connected;
    }

    void setListener(Listener l) {
        this.listener = l;
    }

    void connect(String host, String storedClientKey) {
        close();
        stopped = false;
        this.host = host;
        this.clientKey = storedClientKey;
        this.portIndex = 0;
        this.attemptNo = 0;
        this.registered = false;
        this.lastCode = MiniWebSocket.FAIL_UNKNOWN;
        this.lastDetail = "";
        attempt();
    }

    private void log(String line) {
        if (listener != null) {
            listener.onLog(line);
        }
    }

    private String prefix() {
        return currentPort + (currentSecure ? " wss" : " ws") + ": ";
    }

    private void attempt() {
        if (stopped) {
            return;
        }
        if (portIndex >= PORTS.length) {
            if (listener != null) {
                listener.onFailed(summaryFor(lastCode, lastDetail), lastCode, lastDetail);
            }
            return;
        }
        final int port = PORTS[portIndex];
        final boolean secure = port == 3001;
        currentPort = port;
        currentSecure = secure;
        attemptNo++;
        handshakeOk = false;
        final int token = ++attemptToken;
        if (listener != null) {
            listener.onAttempt(host, port, secure, attemptNo);
        }
        log(prefix() + "محاولة " + attemptNo + (attemptNo == 1 ? " (payload قديم)" : " (manifest كامل)")
                + (clientKey != null && clientKey.length() > 0 ? " مع client-key محفوظ" : " من غير client-key"));
        ws = new MiniWebSocket();
        ws.connect(host, port, secure, new MiniWebSocket.Stage() {
            @Override
            public void stage(final String text) {
                handler.post(new Runnable() {
                    @Override
                    public void run() {
                        log(prefix() + text);
                    }
                });
            }
        }, new MiniWebSocket.Listener() {
            @Override
            public void onOpen() {
                handshakeOk = true;
                sendRegister();
                handler.postDelayed(new Runnable() {
                    @Override
                    public void run() {
                        if (token != attemptToken || registered || stopped) {
                            return;
                        }
                        log(prefix() + "مفيش رد على رسالة الاقتران بعد 20 ثانية");
                        if (ws != null) {
                            ws.close();
                        }
                    }
                }, 20000);
            }

            @Override
            public void onMessage(final String text) {
                handler.post(new Runnable() {
                    @Override
                    public void run() {
                        handle(text);
                    }
                });
            }

            @Override
            public void onClosed(final int code, final String detail) {
                handler.post(new Runnable() {
                    @Override
                    public void run() {
                        onSocketFailed(code, detail);
                    }
                });
            }
        });
    }

    private void sendRegister() {
        JSONObject msg = new JSONObject();
        try {
            msg.put("id", registerId());
            msg.put("type", "register");
            JSONObject payload = attemptNo >= 2 ? registrationPayload() : legacyPayload();
            if (clientKey != null && clientKey.length() > 0) {
                payload.put("client-key", clientKey);
            }
            msg.put("payload", payload);
        } catch (Exception ignored) {
        }
        ws.sendText(msg.toString());
        log(prefix() + "اتبعت register id=" + registerId);
    }

    /** What webOS 2.x expects: no manifest, just ask for the prompt. */
    private static JSONObject legacyPayload() throws Exception {
        JSONObject payload = new JSONObject();
        payload.put("forcePairing", false);
        payload.put("pairingType", "PROMPT");
        return payload;
    }

    private String registerId() {
        counter++;
        registerId = "register_" + counter;
        return registerId;
    }

    private static JSONObject registrationPayload() throws Exception {
        JSONObject payload = new JSONObject();
        payload.put("forcePairing", false);
        payload.put("pairingType", "PROMPT");

        JSONObject manifest = new JSONObject();
        manifest.put("manifestVersion", 1);
        manifest.put("appVersion", "1.1");

        JSONArray perms = new JSONArray();
        for (int i = 0; i < PERMISSIONS.length; i++) {
            perms.put(PERMISSIONS[i]);
        }
        manifest.put("permissions", perms);

        JSONObject signed = new JSONObject();
        signed.put("appId", "com.lge.test");
        signed.put("created", "20140509");
        signed.put("vendorId", "com.lge");
        signed.put("serial", "2f930e2d2cfe083771f68e4fe7bb07");
        JSONObject appNames = new JSONObject();
        appNames.put("", "LG Remote App");
        appNames.put("ko-KR", "리모컨 앱");
        signed.put("localizedAppNames", appNames);
        JSONObject vendorNames = new JSONObject();
        vendorNames.put("", "LG Electronics");
        signed.put("localizedVendorNames", vendorNames);
        JSONArray signedPerms = new JSONArray();
        for (int i = 0; i < SIGNED_PERMISSIONS.length; i++) {
            signedPerms.put(SIGNED_PERMISSIONS[i]);
        }
        signed.put("permissions", signedPerms);
        manifest.put("signed", signed);

        JSONArray signatures = new JSONArray();
        JSONObject sig = new JSONObject();
        sig.put("signature", SIGNATURE);
        sig.put("signatureVersion", 1);
        signatures.put(sig);
        manifest.put("signatures", signatures);

        payload.put("manifest", manifest);
        return payload;
    }

    private void onSocketFailed(int code, String detail) {
        if (stopped) {
            return;
        }
        if (registered || connected) {
            connected = false;
            failPending("انقطع الاتصال بالشاشة");
            if (listener != null) {
                listener.onDisconnected(describeFailure(code, detail));
            }
            return;
        }
        lastCode = code;
        lastDetail = detail;
        log(prefix() + "فشل: " + describeFailure(code, detail) + " [" + detail + "]");
        if (code == MiniWebSocket.FAIL_REFUSED) {
            // Nothing is listening on this port; no point retrying it.
            attemptNo = MAX_ATTEMPTS_PER_PORT;
        }
        if (attemptNo >= MAX_ATTEMPTS_PER_PORT) {
            portIndex++;
            attemptNo = 0;
        }
        handler.postDelayed(new Runnable() {
            @Override
            public void run() {
                attempt();
            }
        }, RETRY_DELAY_MS);
    }

    private void handle(String text) {
        JSONObject msg;
        try {
            msg = new JSONObject(text);
        } catch (Exception e) {
            return;
        }
        String type = msg.optString("type", "");
        JSONObject payload = msg.optJSONObject("payload");
        String id = msg.optString("id", "");

        if (payload != null && payload.has("client-key")) {
            String key = payload.optString("client-key", "");
            if (key.length() > 0) {
                clientKey = key;
                if (listener != null) {
                    listener.onClientKey(key);
                }
            }
        }

        if ("registered".equals(type)) {
            connected = true;
            registered = true;
            log(prefix() + "تم الاقتران، الشاشة قبلت المفتاح");
            if (listener != null) {
                listener.onConnected(PORTS[portIndex], PORTS[portIndex] == 3001);
            }
            return;
        }

        if ("response".equals(type) && id.equals(registerId) && payload != null
                && "PROMPT".equals(payload.optString("pairingType", ""))) {
            log(prefix() + "الشاشة طلبت موافقة (PROMPT) - وافق بالريموت");
            if (listener != null) {
                listener.onPairingPrompt();
            }
            return;
        }

        if ("error".equals(type)) {
            String error = msg.optString("error", "خطأ غير معروف");
            if (id.equals(registerId) && error.contains("401")) {
                if (listener != null) {
                    listener.onDisconnected("الشاشة رفضت المفتاح المحفوظ: " + error);
                }
                return;
            }
            finish(id, false, payload, error);
            return;
        }

        if ("response".equals(type)) {
            finish(id, true, payload, null);
        }
    }

    private void finish(String id, boolean ok, JSONObject payload, String error) {
        if (ok && payload != null && payload.has("returnValue") && !payload.optBoolean("returnValue", true)) {
            ok = false;
            String text = payload.optString("errorText", "");
            error = text.length() > 0 ? text : "الشاشة رجعت returnValue=false";
        }
        log("← " + id + " " + (ok ? "ok " : "ERROR ") + (payload == null ? "" : payload.toString())
                + (error == null ? "" : (" [" + error + "]")));
        Callback cb;
        synchronized (pending) {
            cb = pending.remove(id);
        }
        Runnable timeout;
        synchronized (timeouts) {
            timeout = timeouts.remove(id);
        }
        if (timeout != null) {
            handler.removeCallbacks(timeout);
        }
        if (cb != null) {
            cb.onResult(ok, payload, error);
        }
    }

    private void failPending(String reason) {
        List<Callback> callbacks = new ArrayList<Callback>();
        synchronized (pending) {
            callbacks.addAll(pending.values());
            pending.clear();
        }
        synchronized (timeouts) {
            for (Runnable r : timeouts.values()) {
                handler.removeCallbacks(r);
            }
            timeouts.clear();
        }
        for (Callback cb : callbacks) {
            cb.onResult(false, null, reason);
        }
    }

    void request(String uri, JSONObject payload, Callback cb) {
        if (!connected || ws == null) {
            cb.onResult(false, null, "مش متصل بالشاشة");
            return;
        }
        final String id = nextId();
        JSONObject msg = new JSONObject();
        try {
            msg.put("id", id);
            msg.put("type", "request");
            msg.put("uri", uri);
            msg.put("payload", payload == null ? new JSONObject() : payload);
        } catch (Exception ignored) {
        }
        synchronized (pending) {
            pending.put(id, cb);
        }
        Runnable timeout = new Runnable() {
            @Override
            public void run() {
                log("⏱ مفيش رد على " + id + " خلال 10 ثواني");
                finish(id, false, null, "الشاشة ما ردتش (انتهت المهلة)");
            }
        };
        synchronized (timeouts) {
            timeouts.put(id, timeout);
        }
        handler.postDelayed(timeout, 10000);
        log("→ " + uri + " " + (payload == null ? "{}" : payload.toString()) + "  (id=" + id + ")");
        ws.sendText(msg.toString());
    }

    private String nextId() {
        counter++;
        return "c" + counter;
    }

    void close() {
        stopped = true;
        attemptToken++;
        connected = false;
        registered = false;
        failPending("تم قطع الاتصال");
        if (ws != null) {
            ws.close();
            ws = null;
        }
    }

    static String describeFailure(int code, String detail) {
        switch (code) {
            case MiniWebSocket.FAIL_REFUSED:
                return "الشاشة رفضت الاتصال (البورت مقفول)";
            case MiniWebSocket.FAIL_TIMEOUT:
                return "انتهت المهلة والشاشة مش بترد";
            case MiniWebSocket.FAIL_RESET:
                return "الشاشة قطعت الاتصال بعد ما اتصلنا";
            case MiniWebSocket.FAIL_HTTP:
                return "الشاشة رفضت طلب الاتصال: " + detail;
            case MiniWebSocket.FAIL_TLS:
                return "فشل الاتصال الآمن (TLS)";
            case MiniWebSocket.FAIL_NETWORK:
                return "الشبكة غير متاحة - راجع الواي فاي";
            default:
                return "خطأ غير متوقع: " + detail;
        }
    }

    private static String summaryFor(int code, String detail) {
        return describeFailure(code, detail);
    }
}
