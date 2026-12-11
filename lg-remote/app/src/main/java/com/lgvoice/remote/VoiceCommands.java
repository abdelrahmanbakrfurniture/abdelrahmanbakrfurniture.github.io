package com.lgvoice.remote;

import java.util.HashMap;
import java.util.Map;

/**
 * Turns an Egyptian-Arabic sentence into a remote-control command.
 * Everything is matched on a normalized form of the text so that hamza,
 * taa marbuta, diacritics and Arabic-Indic digits do not matter.
 */
final class VoiceCommands {

    static final int NONE = 0;
    static final int VOL_UP = 1;
    static final int VOL_DOWN = 2;
    static final int MUTE = 3;
    static final int UNMUTE = 4;
    static final int VOL_SET = 5;
    static final int CH_UP = 6;
    static final int CH_DOWN = 7;
    static final int CHANNEL = 8;
    static final int APP = 9;
    static final int INPUT = 10;
    static final int POWER_OFF = 11;
    static final int BACK = 12;
    static final int HOME = 13;

    static final class Command {
        final int type;
        final String arg;
        final int number;

        Command(int type) {
            this(type, "", -1);
        }

        Command(int type, String arg, int number) {
            this.type = type;
            this.arg = arg == null ? "" : arg;
            this.number = number;
        }

        boolean isNone() {
            return type == NONE;
        }
    }

    private static final Map<String, Integer> WORDS = new HashMap<String, Integer>();

    static {
        WORDS.put("صفر", 0);
        WORDS.put("واحد", 1);
        WORDS.put("واحده", 1);
        WORDS.put("اتنين", 2);
        WORDS.put("اثنين", 2);
        WORDS.put("تنين", 2);
        WORDS.put("تلاته", 3);
        WORDS.put("ثلاثه", 3);
        WORDS.put("اربعه", 4);
        WORDS.put("خمسه", 5);
        WORDS.put("سته", 6);
        WORDS.put("سبعه", 7);
        WORDS.put("تمانيه", 8);
        WORDS.put("ثمانيه", 8);
        WORDS.put("تسعه", 9);
        WORDS.put("عشره", 10);
        WORDS.put("حداشر", 11);
        WORDS.put("اتناشر", 12);
        WORDS.put("تلتاشر", 13);
        WORDS.put("ربعتاشر", 14);
        WORDS.put("خمستاشر", 15);
        WORDS.put("ستاشر", 16);
        WORDS.put("سبعتاشر", 17);
        WORDS.put("تمنتاشر", 18);
        WORDS.put("تسعتاشر", 19);
        WORDS.put("عشرين", 20);
        WORDS.put("تلاتين", 30);
        WORDS.put("اربعين", 40);
        WORDS.put("خمسين", 50);
        WORDS.put("ستين", 60);
        WORDS.put("سبعين", 70);
        WORDS.put("تمنين", 80);
        WORDS.put("تمانين", 80);
        WORDS.put("تسعين", 90);
        WORDS.put("ميه", 100);
        WORDS.put("مايه", 100);
    }

    private VoiceCommands() {
    }

    /** Normalizes Arabic text for matching. */
    static String norm(String raw) {
        if (raw == null) {
            return "";
        }
        StringBuilder sb = new StringBuilder(raw.length());
        for (int i = 0; i < raw.length(); i++) {
            char c = raw.charAt(i);
            if (c >= 0x064B && c <= 0x0652) {
                continue;
            }
            if (c == 0x0670 || (c >= 0x06D6 && c <= 0x06ED) || c == 0x0640) {
                continue;
            }
            if (c == 'أ' || c == 'إ' || c == 'آ' || c == 'ٱ' || c == 'ا') {
                sb.append('ا');
            } else if (c == 'ى' || c == 'ي' || c == 'ئ') {
                sb.append('ي');
            } else if (c == 'ة' || c == 'ه') {
                sb.append('ه');
            } else if (c == 'ؤ') {
                sb.append('و');
            } else if (c >= 0x0660 && c <= 0x0669) {
                sb.append((char) ('0' + (c - 0x0660)));
            } else if (c >= 0x06F0 && c <= 0x06F9) {
                sb.append((char) ('0' + (c - 0x06F0)));
            } else if (c == '؟' || c == '!' || c == '.' || c == '،' || c == ',' || c == ':' || c == ';'
                    || c == '"' || c == '\'' || c == '-' || c == '_' || c == '(' || c == ')') {
                sb.append(' ');
            } else {
                sb.append(Character.toLowerCase(c));
            }
        }
        return sb.toString().replaceAll("\\s+", " ").trim();
    }

    /** Reads a number written with digits or with Egyptian Arabic words. -1 when there is none. */
    static int parseNumber(String normalized) {
        StringBuilder digits = new StringBuilder();
        for (int i = 0; i < normalized.length(); i++) {
            char c = normalized.charAt(i);
            if (c >= '0' && c <= '9') {
                digits.append(c);
            }
        }
        if (digits.length() > 0) {
            try {
                return Integer.parseInt(digits.toString());
            } catch (NumberFormatException e) {
                return -1;
            }
        }
        int total = 0;
        boolean found = false;
        String[] tokens = normalized.split(" ");
        for (int i = 0; i < tokens.length; i++) {
            String t = tokens[i];
            Integer v = WORDS.get(t);
            if (v == null && t.length() > 1 && t.charAt(0) == 'و') {
                v = WORDS.get(t.substring(1));
            }
            if (v != null) {
                total += v.intValue();
                found = true;
            }
        }
        return found ? total : -1;
    }

    private static boolean has(String text, String... needles) {
        for (int i = 0; i < needles.length; i++) {
            String needle = norm(needles[i]);
            if (needle.length() > 0 && text.contains(needle)) {
                return true;
            }
        }
        return false;
    }

    private static boolean startsWithAny(String text, String... prefixes) {
        for (int i = 0; i < prefixes.length; i++) {
            String prefix = norm(prefixes[i]);
            if (prefix.length() > 0 && text.startsWith(prefix)) {
                return true;
            }
        }
        return false;
    }

    private static String strip(String text, String... words) {
        String out = " " + text + " ";
        for (int i = 0; i < words.length; i++) {
            out = out.replace(" " + words[i] + " ", " ");
        }
        return out.replaceAll("\\s+", " ").trim();
    }

    static Command parse(String raw) {
        String n = norm(raw);
        if (n.length() == 0) {
            return new Command(NONE);
        }

        boolean powerExact = n.equals("اقفل") || n.equals("اقفلي") || n.equals("اطفي")
                || n.equals("اطفئ") || n.equals("باور اوف") || n.equals("power off");
        boolean powerPhrase = has(n, "اطفي التلفزيون", "اطفي الشاشه", "اقفل التلفزيون", "اقفل الشاشه",
                "اغلق التلفزيون", "اغلق الشاشه", "طفي التلفزيون", "قفل التلفزيون",
                "باور اوف", "power off", "turn off");
        if (powerExact || powerPhrase) {
            return new Command(POWER_OFF);
        }

        if (has(n, "الغي الكتم", "شيل الكتم", "فك الكتم", "الغاء الكتم", "شغل الصوت",
                "رجع الصوت", "unmute")) {
            return new Command(UNMUTE);
        }
        if (has(n, "اكتم", "ميوت", "صامت", "من غير صوت", "mute")) {
            return new Command(MUTE);
        }

        if (has(n, "صوت")) {
            int num = parseNumber(n);
            if (num >= 0) {
                return new Command(VOL_SET, "", num);
            }
            if (has(n, "اعلي", "زود", "ارفع", "اكبر", "علي الصوت", "اعلي الصوت", "up")) {
                return new Command(VOL_UP);
            }
            if (has(n, "اوطي", "وطي", "نزل", "قلل", "اخفض", "اصغر", "down")) {
                return new Command(VOL_DOWN);
            }
        }

        if (has(n, "قناه", "قنوات", "channel")) {
            int num = parseNumber(n);
            if (num >= 0) {
                return new Command(CHANNEL, "", num);
            }
            if (has(n, "اللي بعد", "تالي", "بعدها", "اعلي", "فوق", "زياده")) {
                return new Command(CH_UP);
            }
            if (has(n, "اللي قبل", "قبلها", "تحت", "اوطي", "ناقل", "ناقص", "اقل")) {
                return new Command(CH_DOWN);
            }
            String rest = strip(n, "قناه", "قنوات", "علي", "شغل", "افتح", "روح", "channel");
            if (rest.length() > 0) {
                return new Command(CHANNEL, rest, -1);
            }
            return new Command(CH_UP);
        }

        if (has(n, "hdmi", "اتش دي ام اي", "مدخل", "المصدر", "سويتش", "input")
                || startsWithAny(n, "خد علي", "حول علي", "غير علي", "انتقل الي", "خد على")) {
            String rest = strip(n, "خد", "حول", "علي", "الى", "الي", "غير", "انتقل", "مدخل", "المصدر",
                    "سويتش", "input", "افتح", "شغل");
            return new Command(INPUT, rest, -1);
        }

        if (has(n, "ارجع", "رجوع", "back")) {
            return new Command(BACK);
        }
        if (has(n, "الرئيسيه", "home", "الشاشه الرئيسيه")) {
            return new Command(HOME);
        }

        if (startsWithAny(n, "شغل", "افتح", "فتح", "ابدا", "ابدأ", "play", "open", "launch")) {
            String rest = strip(n, "شغل", "افتح", "فتح", "ابدا", "play", "open", "launch",
                    "برنامج", "تطبيق", "ابليكيشن", "app");
            if (rest.length() > 0) {
                return new Command(APP, rest, -1);
            }
        }

        int only = parseNumber(n);
        if (only >= 0 && n.replaceAll("[^0-9]", "").length() > 0) {
            return new Command(CHANNEL, "", only);
        }

        return new Command(NONE);
    }

    /** Human readable form, used for the on-screen log. */
    static String describe(Command c) {
        switch (c.type) {
            case VOL_UP:
                return "صوت أعلى";
            case VOL_DOWN:
                return "صوت أوطى";
            case MUTE:
                return "كتم الصوت";
            case UNMUTE:
                return "إلغاء الكتم";
            case VOL_SET:
                return "الصوت " + c.number;
            case CH_UP:
                return "قناة أعلى";
            case CH_DOWN:
                return "قناة أوطى";
            case CHANNEL:
                return c.number >= 0 ? ("قناة " + c.number) : ("قناة " + c.arg);
            case APP:
                return "فتح " + c.arg;
            case INPUT:
                return "تحويل المدخل إلى " + c.arg;
            case POWER_OFF:
                return "إطفاء الشاشة";
            case BACK:
                return "رجوع";
            case HOME:
                return "الشاشة الرئيسية";
            default:
                return "مش فاهم الأمر";
        }
    }
}
