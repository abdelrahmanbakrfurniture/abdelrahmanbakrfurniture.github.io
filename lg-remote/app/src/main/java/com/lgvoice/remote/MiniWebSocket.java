package com.lgvoice.remote;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.ConnectException;
import java.net.InetSocketAddress;
import java.net.NoRouteToHostException;
import java.net.Socket;
import java.net.SocketTimeoutException;
import java.net.UnknownHostException;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.security.cert.X509Certificate;
import java.util.concurrent.atomic.AtomicBoolean;

import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLException;
import javax.net.ssl.SSLSocket;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;

/**
 * Small RFC 6455 WebSocket client for the LG webOS SSAP service.
 * Supports ws:// (port 3000) and wss:// (port 3001, self-signed certificate).
 */
final class MiniWebSocket {

    static final int FAIL_UNKNOWN = 0;
    static final int FAIL_REFUSED = 1;
    static final int FAIL_TIMEOUT = 2;
    static final int FAIL_RESET = 3;
    static final int FAIL_HTTP = 4;
    static final int FAIL_TLS = 5;
    static final int FAIL_NETWORK = 6;

    interface Stage {
        void stage(String text);

        void frame(String raw);
    }

    interface Listener {
        void onOpen();

        void onMessage(String text);

        void onClosed(int failCode, String detail);
    }

    private static final SecureRandom RANDOM = new SecureRandom();

    private final AtomicBoolean open = new AtomicBoolean(false);
    private final AtomicBoolean notified = new AtomicBoolean(false);
    private Socket socket;
    private InputStream in;
    private OutputStream out;
    private Listener listener;
    private Stage stage;

    void connect(final String host, final int port, final boolean secure, final Stage stage,
                 final Listener l) {
        this.listener = l;
        this.stage = stage;
        Thread t = new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    socket = openSocket(host, port, secure);
                    report(secure ? "TCP ok, TLS ok" : "TCP ok");
                    in = new BufferedInputStream(socket.getInputStream());
                    out = socket.getOutputStream();
                    handshake(host, port);
                    report("WS handshake 101");
                    open.set(true);
                    if (listener != null) {
                        listener.onOpen();
                    }
                    readLoop();
                    closeQuietly();
                    notifyClosed(FAIL_RESET, "server closed the websocket");
                } catch (Exception e) {
                    closeQuietly();
                    notifyClosed(codeFor(e), messageOf(e));
                }
            }
        }, "lg-ws");
        t.setDaemon(true);
        t.start();
    }

    private void report(String text) {
        if (stage != null) {
            stage.stage(text);
        }
    }

    private Socket openSocket(String host, int port, boolean secure) throws Exception {
        if (!secure) {
            Socket s = new Socket();
            s.connect(new InetSocketAddress(host, port), 6000);
            s.setTcpNoDelay(true);
            return s;
        }
        SSLContext ctx = SSLContext.getInstance("TLS");
        ctx.init(null, new TrustManager[]{TRUST_ALL}, new SecureRandom());
        SSLSocket s = (SSLSocket) ctx.getSocketFactory().createSocket();
        s.connect(new InetSocketAddress(host, port), 8000);
        s.setTcpNoDelay(true);
        java.util.List<String> allowed = new java.util.ArrayList<String>();
        String[] supported = s.getSupportedProtocols();
        for (int i = 0; i < supported.length; i++) {
            String name = supported[i];
            if ("TLSv1".equals(name) || "TLSv1.1".equals(name) || "TLSv1.2".equals(name)
                    || "TLSv1.3".equals(name)) {
                allowed.add(name);
            }
        }
        if (!allowed.isEmpty()) {
            s.setEnabledProtocols(allowed.toArray(new String[0]));
        }
        // LG firmware still offers old ciphers; offer everything the device supports.
        try {
            s.setEnabledCipherSuites(s.getSupportedCipherSuites());
        } catch (Exception ignored) {
        }
        try {
            javax.net.ssl.SSLParameters params = s.getSSLParameters();
            params.setEndpointIdentificationAlgorithm(null);
            java.util.List<javax.net.ssl.SNIServerName> names =
                    new java.util.ArrayList<javax.net.ssl.SNIServerName>();
            names.add(new javax.net.ssl.SNIHostName(host));
            params.setServerNames(names);
            s.setSSLParameters(params);
        } catch (Exception ignored) {
        }
        s.startHandshake();
        report("TLS " + s.getSession().getProtocol() + " / " + s.getSession().getCipherSuite()
                + " / cert " + s.getSession().getPeerCertificates()[0].getPublicKey().getAlgorithm());
        return s;
    }

    /** LG TVs present a self-signed certificate on 3001, so the chain is not verified. */
    private static final X509TrustManager TRUST_ALL = new X509TrustManager() {
        @Override
        public void checkClientTrusted(X509Certificate[] chain, String authType) {
        }

        @Override
        public void checkServerTrusted(X509Certificate[] chain, String authType) {
        }

        @Override
        public X509Certificate[] getAcceptedIssuers() {
            return new X509Certificate[0];
        }
    };

    private static int codeFor(Exception e) {
        String m = e.getMessage() == null ? "" : e.getMessage().toLowerCase();
        if (e instanceof ConnectException) {
            return FAIL_REFUSED;
        }
        if (e instanceof SocketTimeoutException) {
            return FAIL_TIMEOUT;
        }
        if (e instanceof UnknownHostException || e instanceof NoRouteToHostException) {
            return FAIL_NETWORK;
        }
        if (e instanceof SSLException) {
            return FAIL_TLS;
        }
        if (m.startsWith("http_reject")) {
            return FAIL_HTTP;
        }
        if (m.contains("reset")) {
            return FAIL_RESET;
        }
        if (m.contains("refused")) {
            return FAIL_REFUSED;
        }
        if (m.contains("timed out") || m.contains("timeout")) {
            return FAIL_TIMEOUT;
        }
        if (m.contains("unreachable") || m.contains("network is down") || m.contains("no route")) {
            return FAIL_NETWORK;
        }
        if (m.contains("closed") || m.contains("eof") || m.contains("انتهى")) {
            return FAIL_RESET;
        }
        return FAIL_UNKNOWN;
    }

    private static String messageOf(Exception e) {
        String m = e.getMessage();
        if (m == null || m.length() == 0) {
            return e.getClass().getSimpleName();
        }
        if (m.startsWith("http_reject")) {
            return m.substring("http_reject".length()).trim();
        }
        return m;
    }

    private void handshake(String host, int port) throws IOException {
        byte[] nonce = new byte[16];
        RANDOM.nextBytes(nonce);
        String key = android.util.Base64.encodeToString(nonce, android.util.Base64.NO_WRAP);
        String request = "GET / HTTP/1.1\r\n"
                + "Host: " + host + ":" + port + "\r\n"
                + "Upgrade: websocket\r\n"
                + "Connection: Upgrade\r\n"
                + "Sec-WebSocket-Key: " + key + "\r\n"
                + "Sec-WebSocket-Version: 13\r\n"
                + "\r\n";
        out.write(request.getBytes(StandardCharsets.UTF_8));
        out.flush();
        String status = readLine();
        if (status == null || status.indexOf(" 101") < 0) {
            throw new IOException("http_reject " + (status == null ? "no response" : status));
        }
        while (true) {
            String line = readLine();
            if (line == null || line.length() == 0) {
                break;
            }
        }
    }

    private String readLine() throws IOException {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        int c;
        while ((c = in.read()) >= 0) {
            if (c == '\n') {
                break;
            }
            if (c != '\r') {
                buf.write(c);
            }
            if (buf.size() > 8192) {
                break;
            }
        }
        if (c < 0 && buf.size() == 0) {
            return null;
        }
        return new String(buf.toByteArray(), StandardCharsets.UTF_8);
    }

    private int readByte() throws IOException {
        int c = in.read();
        if (c < 0) {
            throw new IOException("connection closed");
        }
        return c & 0xFF;
    }

    private void readFully(byte[] buf, int len) throws IOException {
        int read = 0;
        while (read < len) {
            int n = in.read(buf, read, len - read);
            if (n < 0) {
                throw new IOException("connection closed");
            }
            read += n;
        }
    }

    private void readLoop() throws IOException {
        ByteArrayOutputStream message = new ByteArrayOutputStream();
        while (open.get()) {
            int b0 = readByte();
            int b1 = readByte();
            boolean fin = (b0 & 0x80) != 0;
            int opcode = b0 & 0x0F;
            boolean masked = (b1 & 0x80) != 0;
            long len = b1 & 0x7F;
            if (len == 126) {
                len = ((long) readByte() << 8) | readByte();
            } else if (len == 127) {
                len = 0;
                for (int i = 0; i < 8; i++) {
                    len = (len << 8) | readByte();
                }
            }
            byte[] mask = null;
            if (masked) {
                mask = new byte[4];
                readFully(mask, 4);
            }
            if (len < 0 || len > 4L * 1024L * 1024L) {
                throw new IOException("frame too large");
            }
            byte[] payload = new byte[(int) len];
            readFully(payload, payload.length);
            if (mask != null) {
                for (int i = 0; i < payload.length; i++) {
                    payload[i] = (byte) (payload[i] ^ mask[i & 3]);
                }
            }
            if (opcode == 0x8) {
                return;
            } else if (opcode == 0x9) {
                sendFrame(0xA, payload);
            } else if (opcode == 0xA) {
                // pong
            } else if (opcode == 0x1 || opcode == 0x2 || opcode == 0x0) {
                if (opcode != 0x0) {
                    message.reset();
                }
                message.write(payload, 0, payload.length);
                if (fin) {
                    String text = new String(message.toByteArray(), StandardCharsets.UTF_8);
                    message.reset();
                    if (stage != null) {
                        stage.frame(text.length() > 600 ? text.substring(0, 600) + "..." : text);
                    }
                    if (listener != null) {
                        listener.onMessage(text);
                    }
                }
            }
        }
    }

    void sendText(String text) {
        if (!open.get()) {
            return;
        }
        sendFrame(0x1, text.getBytes(StandardCharsets.UTF_8));
    }

    private void sendFrame(int opcode, byte[] payload) {
        try {
            synchronized (this) {
                if (out == null) {
                    return;
                }
                ByteArrayOutputStream f = new ByteArrayOutputStream();
                f.write(0x80 | opcode);
                int len = payload.length;
                if (len < 126) {
                    f.write(0x80 | len);
                } else if (len < 65536) {
                    f.write(0x80 | 126);
                    f.write((len >> 8) & 0xFF);
                    f.write(len & 0xFF);
                } else {
                    f.write(0x80 | 127);
                    for (int i = 7; i >= 0; i--) {
                        f.write((int) (((long) len >> (8 * i)) & 0xFF));
                    }
                }
                byte[] mask = new byte[4];
                RANDOM.nextBytes(mask);
                f.write(mask, 0, 4);
                byte[] body = new byte[len];
                for (int i = 0; i < len; i++) {
                    body[i] = (byte) (payload[i] ^ mask[i & 3]);
                }
                f.write(body, 0, len);
                out.write(f.toByteArray());
                out.flush();
            }
        } catch (Exception ignored) {
        }
    }

    void close() {
        open.set(false);
        closeQuietly();
    }

    private void closeQuietly() {
        try {
            if (socket != null) {
                socket.close();
            }
        } catch (Exception ignored) {
        }
    }

    private void notifyClosed(int code, String detail) {
        if (notified.compareAndSet(false, true) && listener != null) {
            listener.onClosed(code, detail);
        }
    }
}
