package com.lgvoice.remote;

import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.SocketTimeoutException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;

/**
 * Finds LG TVs on the local network with SSDP (M-SEARCH over UDP 1900).
 * webOS answers as urn:lge-com:service:webos-second-screen:1 and as a
 * UPnP MediaRenderer, so both are searched and the replies are ranked.
 */
final class SsdpDiscovery {

    private static final String[] TARGETS = {
            "urn:lge-com:service:webos-second-screen:1",
            "urn:schemas-upnp-org:device:MediaRenderer:1",
            "ssdp:all"
    };

    private SsdpDiscovery() {
    }

    static List<String> discover(int timeoutMs) {
        LinkedHashSet<String> lg = new LinkedHashSet<String>();
        LinkedHashSet<String> others = new LinkedHashSet<String>();
        DatagramSocket socket = null;
        try {
            socket = new DatagramSocket();
            socket.setSoTimeout(500);
            InetAddress group = InetAddress.getByName("239.255.255.250");
            for (int i = 0; i < TARGETS.length; i++) {
                String search = "M-SEARCH * HTTP/1.1\r\n"
                        + "HOST: 239.255.255.250:1900\r\n"
                        + "MAN: \"ssdp:discover\"\r\n"
                        + "MX: 3\r\n"
                        + "ST: " + TARGETS[i] + "\r\n"
                        + "\r\n";
                byte[] data = search.getBytes(StandardCharsets.UTF_8);
                socket.send(new DatagramPacket(data, data.length, group, 1900));
            }
            String self = null;
            try {
                self = InetAddress.getLocalHost().getHostAddress();
            } catch (Exception ignored) {
            }
            long deadline = System.currentTimeMillis() + timeoutMs;
            byte[] buffer = new byte[2048];
            while (System.currentTimeMillis() < deadline) {
                DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
                try {
                    socket.receive(packet);
                } catch (SocketTimeoutException e) {
                    continue;
                }
                String ip = packet.getAddress().getHostAddress();
                if (ip == null || ip.startsWith("127.") || ip.equals(self)) {
                    continue;
                }
                String text = new String(packet.getData(), 0, packet.getLength(),
                        StandardCharsets.UTF_8).toLowerCase();
                if (text.contains("webos") || text.contains("lge") || text.contains("lg electronics")
                        || text.contains("second-screen") || text.contains("lg.com")) {
                    lg.add(ip);
                } else if (text.contains("mediarenderer") || text.contains("upnp")) {
                    others.add(ip);
                }
            }
        } catch (Exception ignored) {
        } finally {
            if (socket != null) {
                socket.close();
            }
        }
        List<String> out = new ArrayList<String>(lg);
        for (String ip : others) {
            if (!out.contains(ip)) {
                out.add(ip);
            }
        }
        return out;
    }
}
