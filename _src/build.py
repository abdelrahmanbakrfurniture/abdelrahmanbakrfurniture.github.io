import hashlib, json, os, base64, subprocess, shutil, html as H
from seo import PAGES, COLS, AREAS_AR, AREAS_EN, BRAND
from home_sections import home_extra, GROUPS_AR, GROUPS_EN
SITE = "https://abdelrahmanbakrfurniture.github.io"
OUT = ".."
css = open('out.css').read(); data = open('data.json').read(); cfg = open('config.js').read(); app = open('app.js').read()
CONF = json.loads(subprocess.check_output(["node", "-e", "const fs=require('fs');eval(fs.readFileSync('config.js','utf8').replace(/^const CONFIG/m,'global.CONFIG'));process.stdout.write(JSON.stringify(CONFIG))"]))
DATA = json.loads(data)
def durl(p): return 'data:image/svg+xml;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
LOGOS = json.loads(open('logos.js').read().split("const LOGOS = ",1)[1].strip().rstrip(";"))
FAV = durl('../brand/favicon.svg')
RENAME = {"living-rooms": {"name_ar": "الريسبشن والمعيشة", "name_en": "Reception & Living"}}
CATS = {c["slug"]: {**c, **RENAME.get(c["slug"], {})} for c in DATA["cats"]}
SHORT = "عبدالرحمن بكر"
def clip(s, n):
    s = " ".join(s.split())
    return s if len(s) <= n else s[:n - 1].rsplit(" ", 1)[0] + "…"

# SEO map for JS + pages
SEO = {}
for k, v in PAGES.items(): SEO[k] = v
for k, v in COLS.items(): SEO["c:" + k] = v
for p in CONF["projects"]:
    cat = CATS.get(p["category"], {})
    t = f'{p["title_ar"]} | {BRAND}'
    if len(t) > 60: t = f'{p["title_ar"]} | {SHORT}'
    te = f'{p["title_en"]} | Abdelrahman Bakr Furniture'
    if len(te) > 70: te = f'{clip(p["title_en"], 70 - 31)} | Abdelrahman Bakr Furniture'
    d = clip(f'{p["summary_ar"]} {cat.get("name_ar","")} تفصيل من مصنع عبدالرحمن بكر فرنيتشر في القاهرة. اطلب معاينة وعرض سعر.', 158)
    de = clip(f'{p["summary_en"]} Built in our own factory.', 155)
    SEO["p:" + p["slug"]] = dict(t=t, d=d, te=te, de=de, img=p.get("cover", ""))

js = f"""{cfg}
const LOGOS = {json.dumps(LOGOS)};
const DATA = {data};
const SEO = {json.dumps(SEO, ensure_ascii=False)};
const SEO_AREAS = {json.dumps({"ar": AREAS_AR, "en": AREAS_EN}, ensure_ascii=False)};
{app}"""
os.makedirs(f"{OUT}/assets", exist_ok=True)
open(f"{OUT}/assets/site.css", "w").write(css)
open(f"{OUT}/assets/site.js", "w").write(js)
ver = hashlib.md5((css + js).encode()).hexdigest()[:8]

ORG = {"@context": "https://schema.org", "@type": "FurnitureStore", "@id": SITE + "/#org", "name": "Abdelrahman Bakr Furniture", "alternateName": ["عبدالرحمن بكر فرنيتشر", "عبد الرحمن بكر للأثاث", "Abdelrahman Bakr", "ABF Furniture"], "brand": {"@type": "Brand", "name": "Abdelrahman Bakr Furniture", "alternateName": "عبدالرحمن بكر فرنيتشر"},
       "url": SITE + "/", "logo": SITE + "/brand/logo-h-burgundy.svg", "image": SITE + "/" + CONF["heroSlides"][0],
       "description": PAGES[""]["d"], "slogan": "Crafted to Fit Your Life.", "telephone": "+201100381235",
       "address": {"@type": "PostalAddress", "streetAddress": "شارع 9 بجوار الركن الرياضي، المول الجديد رقم 7971", "addressLocality": "المقطم", "addressRegion": "القاهرة", "addressCountry": "EG"},
       "areaServed": ["التجمع الخامس", "القاهرة الجديدة", "المقطم", "مدينتي", "الرحاب", "العاصمة الإدارية الجديدة", "الشيخ زايد", "6 أكتوبر", "مصر"],
       "sameAs": [u for u in [CONF["contact"].get("facebook"), CONF["contact"].get("instagram"), CONF["contact"].get("tiktok"), CONF["contact"].get("youtube")] if u],
       "knowsAbout": ["مطابخ خشب تفصيل", "دريسنج روم", "غرف نوم مودرن", "أثاث حسب الطلب", "custom kitchens", "dressing rooms"],
       "parentOrganization": {"@type": "Organization", "name": "Abdelrahman Bakr Group", "sameAs": ["https://www.linkedin.com/company/abdelrahman-bakr-designs"]}}

def crumbs(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items)]}

def page(path, s, h1, intro, links, ld, img=None, extra=""):
    lang = s.get("_lang", "ar")
    ar_url = SITE + path
    en_url = SITE + "/en" + path
    url = en_url if lang == "en" else ar_url
    title = s["te"] if lang == "en" else s["t"]
    desc = s["de"] if lang == "en" else s["d"]
    img = SITE + "/" + (img or CONF["heroSlides"][0])
    lds = "".join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in ld)
    nos = "".join(f'<li><a href="{u}">{H.escape(n)}</a></li>' for n, u in links)
    return f'''<!DOCTYPE html>
<html lang="{lang}" dir="{'ltr' if lang == 'en' else 'rtl'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light">
<base href="/">
<title>{H.escape(title)}</title>
<meta name="description" content="{H.escape(desc)}">
<link rel="alternate" hreflang="ar" href="{ar_url}">
<link rel="alternate" hreflang="en" href="{en_url}">
<link rel="alternate" hreflang="x-default" href="{ar_url}">
{('<meta name="keywords" content="' + H.escape(s[("kwe" if lang == "en" else "kw")]) + '">') if s.get("kwe" if lang == "en" else "kw") else ''}
<link rel="canonical" href="{url}">
<meta name="google-site-verification" content="Hvi4XxPfJghOKzs21mGfbKlbg3NJ7ZSS28cKUOulm2E">
<meta name="theme-color" content="#6b1e2e">
<meta property="og:type" content="website">
<meta property="og:locale" content="{'en_US' if lang == 'en' else 'ar_EG'}">
<meta property="og:site_name" content="Abdelrahman Bakr Furniture">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{H.escape(title)}">
<meta property="og:description" content="{H.escape(desc)}">
<meta property="og:image" content="{img}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{FAV}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap">
<link rel="stylesheet" href="/assets/site.css?v={ver}">
{lds}
</head>
<body>
<div id="app"><main style="padding:120px 20px;max-width:900px;margin:auto"><h1>{H.escape(h1)}</h1><p>{H.escape(intro)}</p><ul>{nos}</ul></main>{extra}</div>
<script src="/assets/site.js?v={ver}" defer></script>
</body>
</html>
'''

def write(path, content):
    d = OUT + path
    os.makedirs(d, exist_ok=True)
    open(d + "index.html", "w").write(content)

order = CONF.get("categoryOrder") or list(CATS)
nav = [("الرئيسية", "/"), ("التصنيفات", "/collections/"), ("الأسعار", "/prices/")] + [(CATS[c]["name_ar"], f"/collections/{c}/") for c in order if c in CATS] + [("أعمالنا", "/projects/"), ("المصنع", "/factory/"), ("آراء العملاء", "/reviews/"), ("للمصريين بره مصر", "/abroad/"), ("تواصل معنا", "/contact/")]
urls = []
HOME_INTRO = "مصنع أثاث حسب الطلب في القاهرة: مطابخ خشب تفصيل، دريسنج روم، غرف نوم مودرن، سفرة وريسبشن وركنات بالمقاس من المصنع مباشرة. أكتر من 500 وحدة و10 سنين خبرة ومصنع 1800 م². " + AREAS_AR
# home
home_html = page("/", PAGES[""], "عبدالرحمن بكر فرنيتشر — مصنع أثاث حسب الطلب", HOME_INTRO, nav, [ORG], extra=home_extra(GROUPS_AR, "ar"))
open(OUT + "/index.html", "w").write(home_html); urls.append(("/", "1.0"))

# ── English site (/en/…) ──
NAV_EN = [("Home", "/en/"), ("Collections", "/en/collections/"), ("Prices", "/en/prices/")] + [(CATS[c].get("name_en") or c, f"/en/collections/{c}/") for c in order if c in CATS] + [("Projects", "/en/projects/"), ("Factory", "/en/factory/"), ("Reviews", "/en/reviews/"), ("For Egyptians abroad", "/en/abroad/"), ("Contact", "/en/contact/")]
HOME_INTRO_EN = "Custom furniture made in our own factory in Cairo: wooden kitchens, dressing rooms, modern bedrooms, dining and reception furniture built to measure. More than 500 units, over 10 years of experience, an 1,800 m² workshop. " + AREAS_EN

def en(s):
    d = dict(s); d["_lang"] = "en"; return d

def write_en(path, s, h1, intro, links, ld, img=None, extra=""):
    write("/en" + path, page(path, en(s), h1, intro, links, ld, img, extra))
    urls.append(("/en" + path, "0.8"))

write_en("/", PAGES[""], "Abdelrahman Bakr Furniture — Custom Furniture Factory in Cairo", HOME_INTRO_EN, NAV_EN, [ORG], extra=home_extra(GROUPS_EN, "en"))
for k in ["collections", "prices", "projects", "about", "difference", "factory", "faq", "reviews", "abroad", "contact", "start"]:
    s = PAGES[k]; name = s["t"].split(" | ")[0]
    write(f"/{k}/", page(f"/{k}/", s, name, s["d"], nav, [crumbs([("الرئيسية", "/"), (name, f"/{k}/")])]))
    urls.append((f"/{k}/", "0.9" if k == "prices" else ("0.8" if k in ("collections", "projects") else "0.6")))
    ename = s["te"].split(" | ")[0]
    write_en(f"/{k}/", s, ename, s["de"], NAV_EN, [crumbs([("Home", "/en/"), (ename, f"/en/{k}/")])])
for c in order:
    if c not in CATS: continue
    s = COLS.get(c) or {"t": CATS[c]["name_ar"] + " | " + BRAND, "d": CATS[c]["name_ar"], "h1": CATS[c]["name_ar"], "i": ""}
    projs = [p for p in CONF["projects"] if p["category"] == c]
    links = [(p["title_ar"], f'/projects/{p["slug"]}/') for p in projs] + nav
    cover = (CONF.get("categoryCovers") or {}).get(c) or (projs[0]["cover"] if projs else None)
    write(f"/collections/{c}/", page(f"/collections/{c}/", s, s["h1"], s["i"] + " " + AREAS_AR, links, [crumbs([("الرئيسية", "/"), ("التصنيفات", "/collections/"), (CATS[c]["name_ar"], f"/collections/{c}/")])], cover, extra=s.get("body", "")))
    urls.append((f"/collections/{c}/", "0.9"))
    en_links = [(p["title_en"], f'/en/projects/{p["slug"]}/') for p in projs] + NAV_EN
    en_name = CATS[c].get("name_en") or c
    write_en(f"/collections/{c}/", s, s.get("h1e") or en_name, (s.get("ie") or s["de"]) + " " + AREAS_EN, en_links, [crumbs([("Home", "/en/"), ("Collections", "/en/collections/"), (en_name, f"/en/collections/{c}/")])], cover, extra=s.get("bodye", ""))
for p in CONF["projects"]:
    s = SEO["p:" + p["slug"]]; cat = CATS.get(p["category"], {})
    ld = [crumbs([("الرئيسية", "/"), (cat.get("name_ar", ""), f'/collections/{p["category"]}/'), (p["title_ar"], f'/projects/{p["slug"]}/')]),
          {"@context": "https://schema.org", "@type": "CreativeWork", "name": p["title_ar"], "description": p["summary_ar"], "image": [SITE + "/" + i for i in [p["cover"]] + p.get("images", [])], "creator": {"@id": SITE + "/#org"}, "about": cat.get("name_ar", "")}]
    write(f'/projects/{p["slug"]}/', page(f'/projects/{p["slug"]}/', s, p["title_ar"], p["summary_ar"] + " الخامات: " + p.get("finishes_ar", ""), [(cat.get("name_ar", ""), f'/collections/{p["category"]}/')] + nav, ld, p["cover"]))
    urls.append((f'/projects/{p["slug"]}/', "0.7"))
    en_cat = cat.get("name_en") or "Collections"
    ld_en = [crumbs([("Home", "/en/"), (en_cat, f'/en/collections/{p["category"]}/'), (p["title_en"], f'/en/projects/{p["slug"]}/')]),
             {"@context": "https://schema.org", "@type": "CreativeWork", "name": p["title_en"], "description": p["summary_en"], "image": [SITE + "/" + i for i in [p["cover"]] + p.get("images", [])], "creator": {"@id": SITE + "/#org"}, "about": en_cat}]
    write_en(f'/projects/{p["slug"]}/', s, p["title_en"], p["summary_en"] + " Materials: " + p.get("finishes_en", ""), [(en_cat, f'/en/collections/{p["category"]}/')] + NAV_EN, ld_en, p["cover"])
# /materials/ was removed on the client's instruction; the old address must never show a 404,
# so it resolves with an instant redirect to /collections/ (200 + meta refresh + JS + canonical).
os.makedirs(OUT + "/materials", exist_ok=True)
REDIRECT_TARGET = "/collections/"
open(OUT + "/materials/index.html", "w").write(f"""<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>\u0627\u0644\u0627\u0646\u062a\u0642\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u062a\u0635\u0646\u064a\u0641\u0627\u062a | {BRAND}</title>
<link rel="canonical" href="{SITE}{REDIRECT_TARGET}">
<meta http-equiv="refresh" content="0; url={REDIRECT_TARGET}">
<script>location.replace("{REDIRECT_TARGET}");</script>
<style>body{{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#faf7f2;color:#3a3a3a;text-align:center;padding:24px}}a{{color:#6b1e2e}}</style>
</head>
<body>
<div>
<p>\u062c\u0627\u0631\u064a \u062a\u062d\u0648\u064a\u0644\u0643 \u0625\u0644\u0649 \u0635\u0641\u062d\u0629 \u0627\u0644\u062a\u0635\u0646\u064a\u0641\u0627\u062a\u2026</p>
<p><a href="{REDIRECT_TARGET}">\u0627\u0636\u063a\u0637 \u0647\u0646\u0627 \u0644\u0648 \u0645\u0627 \u0627\u062a\u062d\u0648\u0644\u062a\u0634 \u062a\u0644\u0642\u0627\u0626\u064a\u064b\u0627</a></p>
<p style="font-size:14px;color:#8a8a8a">Redirecting to our collections &middot; <a href="{REDIRECT_TARGET}">continue</a></p>
</div>
</body>
</html>
""")
# /collections/home-offices/ was retired in the site audit but is still indexed by Google;
# keep the old address alive with an instant redirect to its replacement instead of a 404.
os.makedirs(OUT + "/collections/home-offices", exist_ok=True)
OLD_TARGET = "/collections/offices/"
open(OUT + "/collections/home-offices/index.html", "w").write(f"""<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>\u0627\u0644\u0627\u0646\u062a\u0642\u0627\u0644 \u0625\u0644\u0649 \u0645\u0643\u0627\u062a\u0628 \u0627\u0644\u0634\u0631\u0643\u0627\u062a | {BRAND}</title>
<link rel="canonical" href="{SITE}{OLD_TARGET}">
<meta http-equiv="refresh" content="0; url={OLD_TARGET}">
<script>location.replace("{OLD_TARGET}");</script>
<style>body{{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#faf7f2;color:#3a3a3a;text-align:center;padding:24px}}a{{color:#6b1e2e}}</style>
</head>
<body>
<div>
<p>\u062c\u0627\u0631\u064a \u062a\u062d\u0648\u064a\u0644\u0643 \u0625\u0644\u0649 \u0635\u0641\u062d\u0629 \u0623\u062b\u0627\u062b \u0627\u0644\u0645\u0643\u0627\u062a\u0628\u2026</p>
<p><a href="{OLD_TARGET}">\u0627\u0636\u063a\u0637 \u0647\u0646\u0627 \u0644\u0648 \u0645\u0627 \u0627\u062a\u062d\u0648\u0644\u062a\u0634 \u062a\u0644\u0642\u0627\u0626\u064a\u064b\u0627</a></p>
</div>
</body>
</html>
""")

# 404 (GitHub Pages serves it for unknown paths; app renders from pathname)
open(OUT + "/404.html", "w").write(page("/", {"t": "الصفحة غير موجودة | " + BRAND, "d": PAGES[""]["d"]}, "الصفحة غير موجودة", "", nav, []).replace('<link rel="canonical" href="' + SITE + '/">', '<meta name="robots" content="noindex">'))
# sitemap + robots
from datetime import date
today = date.today().isoformat()
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{SITE}{u}</loc><lastmod>{today}</lastmod><priority>{pr}</priority></url>\n" for u, pr in urls) + "</urlset>\n"
open(OUT + "/sitemap.xml", "w").write(sm)
open(OUT + "/robots.txt", "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
pass
print("pages:", len(urls), "js:", len(js), "css:", len(css))
# title/desc length report
for k, v in SEO.items():
    if len(v["t"]) > 60 or not (120 <= len(v["d"]) <= 160): print("LEN", k, len(v["t"]), len(v["d"]))
