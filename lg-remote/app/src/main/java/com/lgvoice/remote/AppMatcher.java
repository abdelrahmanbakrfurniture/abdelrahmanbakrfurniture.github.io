package com.lgvoice.remote;

import java.util.List;

/** Turns a spoken Arabic app name into one of the TV's installed app ids. */
final class AppMatcher {

    private AppMatcher() {
    }

    static final String[][] APP_ALIASES = {
            {"يوتيوب كيدز", "youtube kids"}, {"يوتيوب للاطفال", "youtube kids"},
            {"يوتيوب ميوزيك", "youtube music"}, {"يوتيوب", "youtube"}, {"يوتوب", "youtube"},
            {"نتفليكس", "netflix"}, {"نتفلكس", "netflix"},
            {"امازون برايم", "prime video"}, {"برايم فيديو", "prime video"}, {"برايم", "prime"},
            {"امازون", "prime"}, {"ديزني بلس", "disney"}, {"ديزني", "disney"},
            {"شاهد", "shahid"}, {"سبوتيفاي", "spotify"}, {"سبوتفاي", "spotify"},
            {"تويتر", "twitter"}, {"المتصفح", "browser"}, {"متصفح", "browser"},
            {"انترنت", "browser"}, {"ويب", "browser"}, {"جوجل", "google"},
            {"يوتيوب", "youtube"}, {"فيديوهات", "video"}, {"الالعاب", "game"},
            {"صور", "photo"}, {"موسيقي", "music"}, {"تلفزيون", "livetv"},
            {"البث المباشر", "livetv"}, {"الاعدادات", "settings"}, {"الاعدادت", "settings"},
            {"هوم", "home"}, {"الرئيسيه", "home"}, {"ابل تي في", "appletv"},
            {"انغامي", "anghami"}, {"وطني", "watani"}, {"تليفزيون", "livetv"}
    };

    static String find(java.util.List<String[]> apps, String spoken) {
        String q = VoiceCommands.norm(spoken);
        if (q.length() == 0 || apps.isEmpty()) {
            return null;
        }
        // 1. app id
        for (int i = 0; i < apps.size(); i++) {
            if (apps.get(i)[0].equalsIgnoreCase(q)) {
                return apps.get(i)[0];
            }
        }
        for (int i = 0; i < apps.size(); i++) {
            if (apps.get(i)[0].toLowerCase(java.util.Locale.ROOT).contains(q)) {
                return apps.get(i)[0];
            }
        }
        // 2. exact title
        for (int i = 0; i < apps.size(); i++) {
            if (VoiceCommands.norm(apps.get(i)[1]).equals(q)) {
                return apps.get(i)[0];
            }
        }
        // 3. title contains / is contained
        for (int i = 0; i < apps.size(); i++) {
            String t = VoiceCommands.norm(apps.get(i)[1]);
            if (t.length() > 1 && (t.contains(q) || q.contains(t))) {
                return apps.get(i)[0];
            }
        }
        // 4. Arabic alias -> english id or title
        for (int a = 0; a < APP_ALIASES.length; a++) {
            if (q.contains(APP_ALIASES[a][0])) {
                String alias = VoiceCommands.norm(APP_ALIASES[a][1]);
                for (int i = 0; i < apps.size(); i++) {
                    String id = apps.get(i)[0].toLowerCase(java.util.Locale.ROOT);
                    String t = VoiceCommands.norm(apps.get(i)[1]);
                    if (id.contains(alias) || t.contains(alias)) {
                        return apps.get(i)[0];
                    }
                }
            }
        }
        // 5. closest title, so it opens something sensible instead of failing
        String best = null;
        int bestScore = Integer.MAX_VALUE;
        for (int i = 0; i < apps.size(); i++) {
            String t = VoiceCommands.norm(apps.get(i)[1]);
            int score = distance(q, t);
            int allowed = Math.max(2, q.length() / 3);
            if (score <= allowed && score < bestScore) {
                bestScore = score;
                best = apps.get(i)[0];
            }
        }
        return best;
    }

    static int distance(String a, String b) {
        int[] prev = new int[b.length() + 1];
        int[] cur = new int[b.length() + 1];
        for (int j = 0; j <= b.length(); j++) {
            prev[j] = j;
        }
        for (int i = 1; i <= a.length(); i++) {
            cur[0] = i;
            for (int j = 1; j <= b.length(); j++) {
                int cost = a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1;
                cur[j] = Math.min(Math.min(cur[j - 1] + 1, prev[j] + 1), prev[j - 1] + cost);
            }
            int[] swap = prev;
            prev = cur;
            cur = swap;
        }
        return prev[b.length()];
    }

}
