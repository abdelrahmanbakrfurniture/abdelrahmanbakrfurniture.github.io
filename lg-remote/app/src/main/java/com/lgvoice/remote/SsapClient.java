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
 * Talks to the LG webOS TV over the SSAP protocol (WebSocket on port 3000).
 * Handles pairing (client key) and request/response matching.
 */
final class SsapClient {

    interface Callback {
        void onResult(boolean ok, JSONObject payload, String error);
    }

    interface Listener {
        void onConnected();
        void onClientKey(String clientKey);
        void onDisconnected(String reason);
        void onPairingError(String error);
    }

    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Map<String, Callback> pending = new HashMap<String, Callback>();
    private final Map<String, Runnable> timeouts = new HashMap<String, Runnable>();
    private MiniWebSocket ws;
    private Listener listener;
    private int counter = 0;
    private volatile boolean connected = false;
    private String registerId = "";

    boolean isConnected() {
        return connected;
    }

    void setListener(Listener l) {
        this.listener = l;
    }

    void connect(final String host, final String storedClientKey) {
        close();
        ws = new MiniWebSocket();
        ws.connect(host, 3000, new MiniWebSocket.Listener() {
            @Override
            public void onOpen() {
                JSONObject payload = new JSONObject();
                JSONObject msg = new JSONObject();
                try {
                    payload.put("forcePairing", false);
                    payload.put("pairingType", "PROMPT");
                    if (storedClientKey != null && storedClientKey.length() > 0) {
                        payload.put("client-key", storedClientKey);
                    }
                    payload.put("manifest", manifest());
                    registerId = nextId();
                    msg.put("id", registerId);
                    msg.put("type", "register");
                    msg.put("payload", payload);
                } catch (Exception ignored) {
                }
                ws.sendText(msg.toString());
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
            public void onClosed(final String reason) {
                handler.post(new Runnable() {
                    @Override
                    public void run() {
                        connected = false;
                        failPending(reason);
                        if (listener != null) {
                            listener.onDisconnected(reason);
                        }
                    }
                });
            }
        });
    }

    private static JSONObject manifest() throws Exception {
        JSONObject m = new JSONObject();
        m.put("manifestVersion", 1);
        JSONObject app = new JSONObject();
        app.put("name", "LG Voice Remote");
        app.put("id", "com.lgvoice.remote");
        app.put("version", "1.0.0");
        app.put("vendor", "Instinct");
        m.put("app", app);
        JSONObject permissions = new JSONObject();
        JSONArray fileSystem = new JSONArray();
        fileSystem.put("read");
        permissions.put("fileSystem", fileSystem);
        JSONArray signed = new JSONArray();
        signed.put("READ_INSTALLED_APPS");
        signed.put("READ_INPUT_DEVICE_LIST");
        signed.put("READ_TV_CURRENT_CHANNEL");
        signed.put("CONTROL_TV_POWER");
        signed.put("CONTROL_AUDIO");
        signed.put("CONTROL_INPUT_TV");
        signed.put("CONTROL_INPUT_JOYSTICK");
        signed.put("CONTROL_INPUT_MEDIA_PLAYBACK");
        signed.put("CONTROL_POWER");
        permissions.put("signed", signed);
        m.put("permissions", permissions);
        return m;
    }

    private String nextId() {
        counter++;
        return "c" + counter;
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
            if (key.length() > 0 && listener != null) {
                listener.onClientKey(key);
            }
        }

        if ("registered".equals(type)) {
            connected = true;
            if (listener != null) {
                listener.onConnected();
            }
            return;
        }

        if ("error".equals(type)) {
            String error = msg.optString("error", "خطأ غير معروف");
            if (id.length() > 0 && id.equals(registerId) && error.contains("401")) {
                if (listener != null) {
                    listener.onPairingError(error);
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
                finish(id, false, null, "الشاشة ما ردتش (انتهت المهلة)");
            }
        };
        synchronized (timeouts) {
            timeouts.put(id, timeout);
        }
        handler.postDelayed(timeout, 10000);
        ws.sendText(msg.toString());
    }

    void close() {
        connected = false;
        failPending("تم قطع الاتصال");
        if (ws != null) {
            ws.close();
            ws = null;
        }
    }
}
