package com.lgvoice.remote;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Very small RFC 6455 WebSocket client, enough for the LG webOS SSAP service on port 3000.
 * Plain ws:// only, text frames, no extensions, no compression.
 */
final class MiniWebSocket {

    interface Listener {
        void onOpen();
        void onMessage(String text);
        void onClosed(String reason);
    }

    private static final SecureRandom RANDOM = new SecureRandom();

    private final AtomicBoolean open = new AtomicBoolean(false);
    private final AtomicBoolean closedNotified = new AtomicBoolean(false);
    private Socket socket;
    private InputStream in;
    private OutputStream out;
    private Listener listener;

    void connect(final String host, final int port, final Listener l) {
        this.listener = l;
        Thread t = new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    socket = new Socket();
                    socket.connect(new InetSocketAddress(host, port), 6000);
                    socket.setTcpNoDelay(true);
                    in = new BufferedInputStream(socket.getInputStream());
                    out = socket.getOutputStream();
                    handshake(host, port);
                    open.set(true);
                    if (listener != null) {
                        listener.onOpen();
                    }
                    readLoop();
                    closeQuietly();
                    notifyClosed("انتهى الاتصال");
                } catch (Exception e) {
                    closeQuietly();
                    notifyClosed(describe(e));
                }
            }
        }, "lg-ws");
        t.setDaemon(true);
        t.start();
    }

    private static String describe(Exception e) {
        String m = e.getMessage();
        if (m == null) {
            return "فشل الاتصال";
        }
        if (m.toLowerCase().contains("timed out")) {
            return "انتهت المهلة - تأكد إن الموبايل على نفس شبكة الشاشة";
        }
        if (m.toLowerCase().contains("refused")) {
            return "الشاشة رفضت الاتصال على البورت 3000";
        }
        if (m.toLowerCase().contains("unreachable") || m.toLowerCase().contains("network")) {
            return "الشبكة غير متاحة - راجع الواي فاي";
        }
        return "فشل الاتصال: " + m;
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
            throw new IOException("الشاشة لم تقبل الاتصال (HTTP: " + (status == null ? "?" : status) + ")");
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
            throw new IOException("انتهى الاتصال");
        }
        return c & 0xFF;
    }

    private void readFully(byte[] buf, int len) throws IOException {
        int read = 0;
        while (read < len) {
            int n = in.read(buf, read, len - read);
            if (n < 0) {
                throw new IOException("انتهى الاتصال");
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
                throw new IOException("إطار كبير جدا");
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
                // pong, ignore
            } else if (opcode == 0x1 || opcode == 0x2 || opcode == 0x0) {
                if (opcode != 0x0) {
                    message.reset();
                }
                message.write(payload, 0, payload.length);
                if (fin) {
                    String text = new String(message.toByteArray(), StandardCharsets.UTF_8);
                    message.reset();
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
            // connection is going away; the reader thread reports it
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

    private void notifyClosed(String reason) {
        if (closedNotified.compareAndSet(false, true) && listener != null) {
            listener.onClosed(reason);
        }
    }
}
