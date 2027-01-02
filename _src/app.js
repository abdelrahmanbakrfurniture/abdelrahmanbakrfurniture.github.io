/* Abdelrahman Bakr Furniture — static single-file site (hash routing, AR/EN, RTL/LTR) */
(function () {
  const D = DATA.dict;
  const C = Object.assign({}, DATA.contact, CONFIG.contact);

  // ───────── زائر إعلان YouTube ─────────
  // لينك الإعلان: ?src=yt&rep=neveen أو ?src=yt&rep=rehab، ومن غير rep = نيفين.
  // بيشوف رقم سيلز واحد بس، وكود Google Ads بيشتغل له هو بس: كل ضغطة واتساب = تحويل "WhatsApp Click".
  const YT_REPS = { neveen: "01100381235", rehab: "01133979020" };
  const YT_REP = (() => {
    const q = new URLSearchParams(location.search), ad = q.get("src") === "yt" || ["gclid", "gbraid", "wbraid"].some((k) => q.has(k));
    let rep = ad ? (Object.hasOwn(YT_REPS, q.get("rep")) ? q.get("rep") : "") : null;
    try {
      const saved = sessionStorage.getItem("abf-yt-rep");
      if (!rep && saved && Object.hasOwn(YT_REPS, saved)) rep = saved;
      if (rep === "") rep = "neveen";
      if (rep) sessionStorage.setItem("abf-yt-rep", rep);
    } catch (e) {}
    return rep === "" ? "neveen" : rep;
  })();
  if (YT_REP) {
    const n = YT_REPS[YT_REP], intl = "20" + n.slice(1);
    Object.assign(C, { whatsapp: intl, phone: "+" + intl, second_phone_display: "", second_phone_tel: "", second_phone_whatsapp: "" });
    const g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=AW-18660484911"; document.head.appendChild(g);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", "AW-18660484911");
    document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest('a[href*="wa.me/"]')) waHit(); }, true);
  }
  function waHit() { if (YT_REP) gtag("event", "conversion", { send_to: "AW-18660484911/pyszCJPWy9odEK_OgcJF", value: 1, currency: "EGP" }); }
  const STYLES = ["modern", "classic", "neo-classic", "minimal", "contemporary", "industrial"].filter((s) => CONFIG.projects.some((p) => p.style === s));
  const ORDER = CONFIG.categoryOrder || ["kitchens", "dressing-rooms", "master-bedrooms", "dining-rooms", "living-rooms", "sofas", "kids-bedrooms", "tv-units", "home-offices", "offices", "custom-furniture", "complete-home"];
  const RENAME = { "living-rooms": { name_ar: "الريسبشن والمعيشة", name_en: "Reception & Living" } };
  const CATS = DATA.cats
    .map((c) => Object.assign({}, c, RENAME[c.slug] || {}, { cover: (CONFIG.categoryCovers || {})[c.slug] || "" }))
    .sort((a, b) => (ORDER.indexOf(a.slug) + 1 || 99) - (ORDER.indexOf(b.slug) + 1 || 99));
  const PROJECTS = CONFIG.projects.map((p) => Object.assign({ images: [], details: [], drawings: [], factory: [] }, p, { cat: CATS.find((c) => c.slug === p.category) || null }));

  let L = "ar";
  try { L = localStorage.getItem("abf-lang") === "en" ? "en" : "ar"; } catch (e) {}
  const app = document.getElementById("app");
  const HOME_EXTRA = document.getElementById("home-extra");
  if (HOME_EXTRA) HOME_EXTRA.remove();

  // ───────── helpers ─────────
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const d = () => D[L];
  const tr = (o, f) => (o && (o[f + "_" + L] || o[f + "_" + (L === "ar" ? "en" : "ar")])) || "";
  const pad = (n) => String(n).padStart(2, "0");
  const plex = 'style="font-family:Inter,sans-serif"';
  const isVid = (u) => /\.(mp4|webm)(\?|$)/i.test(u || "");
  const wa = (msg, tag = YT_REP ? "(من إعلان YouTube)" : "") => "https://wa.me/" + String(C.whatsapp).replace(/\D/g, "") + (msg || tag ? "?text=" + encodeURIComponent([msg, tag].filter(Boolean).join("\n")) : "");
  let EN = false;
  const go = (path) => { const [p, q] = path.replace(/^\//, "").split("?"); const c = p.replace(/\/$/, ""); return (EN ? "/en" : "") + "/" + (c ? c + "/" : "") + (q ? "?" + q : ""); };
  const arrow = '<span class="inline-block rtl:rotate-180" aria-hidden="true">→</span>';
  const WA_ICON = '<svg viewBox="0 0 32 32" class="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M16.04 3C9.1 3 3.46 8.63 3.46 15.57c0 2.22.58 4.38 1.68 6.29L3.36 28.4l6.7-1.76a12.5 12.5 0 0 0 5.98 1.52h.01c6.93 0 12.58-5.64 12.58-12.58S22.98 3 16.04 3Zm0 22.98h-.01a10.4 10.4 0 0 1-5.3-1.45l-.38-.23-3.98 1.04 1.06-3.88-.25-.4a10.38 10.38 0 0 1-1.6-5.5c0-5.74 4.68-10.42 10.47-10.42 2.78 0 5.4 1.09 7.37 3.06a10.35 10.35 0 0 1 3.05 7.37c0 5.75-4.68 10.41-10.43 10.41Zm5.72-7.8c-.31-.16-1.85-.91-2.14-1.02-.29-.1-.5-.16-.7.16-.21.31-.8 1.01-.99 1.22-.18.21-.36.23-.68.08-.31-.16-1.32-.49-2.52-1.56-.93-.83-1.56-1.86-1.74-2.17-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.7-1.69-.96-2.31-.25-.61-.51-.53-.7-.54h-.6c-.21 0-.55.08-.83.39-.29.31-1.09 1.07-1.09 2.6s1.12 3.02 1.27 3.23c.16.21 2.2 3.36 5.33 4.71.75.32 1.33.51 1.78.66.75.24 1.43.2 1.97.12.6-.09 1.85-.76 2.11-1.49.26-.73.26-1.36.18-1.49-.08-.13-.28-.21-.6-.36Z"/></svg>';

  const CALL_ICON = '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.5h2.3l1.5 3.8-2 1.3a12.5 12.5 0 0 0 6.6 6.6l1.3-2 3.8 1.5v2.3a2.5 2.5 0 0 1-2.7 2.5C11.6 19.9 5.1 13.4 4.1 6.2A2.5 2.5 0 0 1 6.6 3.5Z"/></svg>';
  const phoneRecords = () => [
    { display: C.phone, tel: C.phone, whatsapp: C.whatsapp },
    { display: C.second_phone_display, tel: C.second_phone_tel, whatsapp: C.second_phone_whatsapp },
  ].filter((p) => p.display && p.tel && p.whatsapp);
  const phoneRows = (dark) => phoneRecords().map((p) => {
    const waLabel = `${L === "ar" ? "واتساب" : "WhatsApp"} ${p.display}`;
    const callLabel = `${L === "ar" ? "اتصال" : "Call"} ${p.display}`;
    const actionClass = dark ? "text-ivory/80 transition-colors hover:text-white" : "text-stone transition-colors hover:text-maroon";
    const borderClass = dark ? "border-white/15" : "border-sand/80";
    return `<li class="flex items-center justify-between gap-4 border-b ${borderClass} py-3 last:border-b-0">
      <span dir="ltr" class="font-display whitespace-nowrap text-lg ${dark ? "text-ivory" : "text-charcoal"}">${esc(p.display)}</span>
      <span class="flex shrink-0 items-center gap-4">
        <a href="${YT_REP ? wa(d().contact.waDefault) : "https://wa.me/" + esc(String(p.whatsapp).replace(/\D/g, ""))}" target="_blank" rel="noopener" data-track="whatsapp_click" aria-label="${esc(waLabel)}" title="${esc(waLabel)}" class="${actionClass}">${WA_ICON}</a>
        <a href="tel:${esc(p.tel)}" aria-label="${esc(callLabel)}" title="${esc(callLabel)}" class="${actionClass}">${CALL_ICON}</a>
      </span>
    </li>`;
  }).join("");

  function media(src, alt, tone, label, opts) {
    opts = opts || {};
    if (src && isVid(src)) return `<video class="absolute inset-0 h-full w-full object-cover" src="${esc(src)}" ${opts.poster ? `poster="${esc(opts.poster)}" ` : ""}muted loop playsinline ${opts.auto ? "autoplay" : "controls"} preload="metadata" aria-label="${esc(alt)}"></video>`;
    if (src) return `<img src="${esc(src)}" alt="${esc(alt)}" loading="${opts.eager ? "eager" : "lazy"}" decoding="async" class="absolute inset-0 h-full w-full object-cover">`;
    const t = tone && tone !== "light" ? " tone-" + tone : "";
    return `<div role="img" aria-label="${esc(alt)}" class="zoom-target media-placeholder${t} absolute inset-0 flex items-end p-5">${label ? `<span class="text-[10px] tracking-[0.3em] uppercase ${tone && tone !== "light" ? "text-ivory/40" : "text-wood-dark/60"}" ${plex}>${esc(label)}</span>` : ""}</div>`;
  }
  const tones = ["light", "dark", "maroon"];
  const RV = {
    ar: { nav: "آراء العملاء", eyebrow: "Client Experiences", title: "آراء العملاء", lead: "تجارب حقيقية من عملاء نفّذنا أثاثهم — بكلامهم وصورهم داخل بيوتهم.",
      all: "كل الآراء", video: "فيديو رأي العميل", project: "المشروع", empty: "بنجمع آراء عملائنا ونضيفها هنا قريبًا.",
      share: "اتعاملت معانا؟ شاركنا تجربتك", shareBody: "ابعت رأيك أو صورة لأثاثك في بيتك على واتساب، وهنضيفه هنا بعد موافقتك.", shareBtn: "شارك تجربتك",
      waShare: "مرحبًا، أحب أشارك تجربتي مع Abdelrahman Bakr Furniture:" },
    en: { nav: "Testimonials", eyebrow: "آراء العملاء", title: "Client Experiences", lead: "Real experiences from clients whose furniture we built — in their words, inside their homes.",
      all: "All testimonials", video: "Client video", project: "Project", empty: "We're collecting our clients' experiences and will add them here soon.",
      share: "Worked with us? Share your experience", shareBody: "Send your review or a photo of your furniture at home on WhatsApp, and we'll add it here with your permission.", shareBtn: "Share your experience",
      waShare: "Hello, I'd like to share my experience with Abdelrahman Bakr Furniture:" },
  };
  const rv = () => RV[L];
  const ytEmbed = (u) => u.replace("watch?v=", "embed/").replace("youtu.be/", "www.youtube.com/embed/").replace("/shorts/", "/embed/");
  function testimonialCard(t, i) {
    const q = tr(t, "quote"), p = t.project ? PROJECTS.find((x) => x.slug === t.project) : null;
    const fb = t.video && /facebook\.com|fb\.watch/.test(t.video);
    const fbEmbeddable = fb && /\/(videos|reel|watch)\b|fb\.watch/.test(t.video) && !/\/share\//.test(t.video);
    const vid = fb && !fbEmbeddable ? `<a href="${esc(t.video)}" target="_blank" rel="noopener" class="group relative mb-6 flex aspect-[9/16] max-h-[460px] flex-col items-center justify-center gap-4 overflow-hidden bg-burgundy-deep text-white"><span class="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 transition group-hover:scale-110"><svg viewBox="0 0 24 24" class="ms-1 h-7 w-7 fill-white"><path d="M8 5v14l11-7z"/></svg></span><span class="text-sm">${L === "ar" ? "شاهد الفيديو على فيسبوك" : "Watch on Facebook"}</span></a>`
      : fb ? `<div class="relative mb-3 aspect-[9/16] max-h-[460px] overflow-hidden bg-black"><iframe class="absolute inset-0 h-full w-full" src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(t.video)}&show_text=false&width=560" title="${esc(rv().video)}" loading="lazy" style="border:none;overflow:hidden" scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div><a href="${esc(t.video)}" target="_blank" rel="noopener" class="link-underline mb-6 inline-block !text-xs">${L === "ar" ? "شاهد الفيديو على فيسبوك" : "Watch on Facebook"}</a>`
      : t.video ? (/youtube\.com|youtu\.be/.test(t.video)
      ? `<div class="relative mb-6 aspect-[9/16] max-h-[460px] overflow-hidden bg-black"><iframe class="absolute inset-0 h-full w-full" src="${esc(ytEmbed(t.video))}" title="${esc(rv().video)}" loading="lazy" allowfullscreen></iframe></div>`
      : `<div class="mb-6"><div class="fv-wrap"><video src="${esc(t.video)}" poster="${esc(t.poster || "")}" controls playsinline preload="none" aria-label="${esc(rv().video)}"></video><button type="button" class="fv-play" data-fv-play aria-label="${esc(rv().video)}"><span class="fv-play-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></button></div></div>`) : "";
    const photo = !t.video && t.photo ? `<div class="img-zoom relative mb-6 aspect-[4/3] overflow-hidden">${media(t.photo, t.name)}</div>` : "";
    return R(`<div>${vid}${photo}${q ? `<p class="font-display text-xl leading-relaxed text-charcoal">${L === "ar" ? "«" : "“"}${esc(q)}${L === "ar" ? "»" : "”"}</p>` : ""}</div>
      <div class="${q ? "mt-8 " : ""}border-t border-sand pt-4 text-sm">
        <div class="flex items-center justify-between gap-3"><span class="font-medium text-charcoal">${esc(L === "en" && t.name_en ? t.name_en : t.name)}</span>${t.rating ? `<span class="text-maroon" aria-label="${t.rating}/5">${"★".repeat(t.rating)}</span>` : ""}</div>
        ${tr(t, "location") ? `<p class="mt-1 text-stone">${esc(tr(t, "location"))}</p>` : ""}
        ${p ? `<a href="${go("projects/" + p.slug)}" class="link-underline mt-3 !text-xs">${esc(rv().project)}: ${esc(tr(p, "title"))}</a>` : ""}
      </div>`, "flex flex-col justify-between border border-sand/80 bg-ivory p-6 sm:p-8", (i % 3) * 80);
  }
  function testimonialsEmpty() {
    return R(`<p class="lead">${esc(rv().empty)}</p>`, "border border-dashed border-sand p-10 text-center");
  }
  function shareExperience() {
    return R(`<div><p class="font-display text-2xl text-charcoal">${esc(rv().share)}</p><p class="mt-2 text-stone">${esc(rv().shareBody)}</p></div>
      <a href="${wa(rv().waShare)}" target="_blank" rel="noopener" data-track="whatsapp_click" class="btn-primary shrink-0">${WA_ICON} ${esc(rv().shareBtn)}</a>`,
      "mt-12 flex flex-col items-start justify-between gap-6 border-s-2 border-maroon bg-cream/60 p-8 md:flex-row md:items-center");
  }
  const R = (inner, cls, delay, tag) => `<${tag || "div"} class="reveal ${cls || ""}"${delay ? ` style="transition-delay:${delay}ms"` : ""}>${inner}</${tag || "div"}>`;
  const eyebrow = (t, cls) => `<p class="eyebrow ${cls || "mb-5"}"><bdi>${esc(t)}</bdi></p>`;
  const heading = (eb, title, lead, light, center) =>
    R(`${eb ? eyebrow(eb, "mb-5" + (light ? " text-white" : "")) : ""}<h2 class="h-section${light ? " !text-ivory" : ""}">${esc(title)}</h2>${lead ? `<p class="lead mt-5${light ? " !text-white/80" : ""}">${esc(lead)}</p>` : ""}`, "max-w-3xl" + (center ? " mx-auto text-center" : ""));
  const pageHero = (eb, title, lead) =>
    `<section class="border-b border-sand/70 pt-[140px] pb-16 md:pt-[180px] md:pb-24"><div class="container-lux">${R(`${eyebrow(eb, "mb-6")}<h1 class="h-display">${esc(title)}</h1>${lead ? `<p class="lead mt-6 max-w-2xl"><bdi>${esc(lead)}</bdi></p>` : ""}`, "max-w-4xl")}</div></section>`;

  function logo(light, big) {
    const custom = light ? CONFIG.logoLight || CONFIG.logo : CONFIG.logo;
    const src = custom || (big ? LOGOS.stackedWhite : light ? LOGOS.hWhite : LOGOS.hBurgundy);
    return `<img src="${src}" alt="Abdelrahman Bakr Furniture — عبدالرحمن بكر للأثاث" class="${big ? "h-28 sm:h-32" : "h-9 sm:h-10"} w-auto" width="${big ? 190 : 210}" height="${big ? 114 : 40}">`;
  }

  function projectCard(p, i, size) {
    const title = tr(p, "title");
    const asp = size === "lg" ? "aspect-[4/5] sm:aspect-[5/6]" : size === "wide" ? "aspect-[4/5] sm:aspect-[16/10]" : "aspect-[4/5]";
    return `<a href="${go("projects/" + p.slug)}" class="group block">
      <div class="img-zoom relative overflow-hidden bg-cream ${asp}">
        ${media(p.cover || p.images[0], title, tones[i % 3], p.sample ? d().projects.sample : "")}
        <div class="absolute inset-0 bg-gradient-to-t from-burgundy-deep/55 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"></div>
        ${p.featured ? `<span class="absolute top-4 bg-ivory/90 px-3 py-1 text-[10px] tracking-[0.2em] text-charcoal uppercase [inset-inline-start:1rem]">${esc(d().projects.featured)}</span>` : ""}
      </div>
      <div class="mt-5 flex items-start justify-between gap-4">
        <div>
          <p class="text-[11px] tracking-[0.2em] text-wood uppercase">${esc(p.cat ? tr(p.cat, "name") : "")} · ${esc(d().styles[p.style] || "")}</p>
          <h3 class="font-display mt-2 text-xl text-charcoal transition-colors group-hover:text-maroon sm:text-2xl">${esc(title)}</h3>
        </div>
        <span class="mt-2 text-lg text-stone transition-transform duration-500 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true">→</span>
      </div></a>`;
  }

  const waBtn = (msg, cls, label) => `<a href="${wa(msg)}" target="_blank" rel="noopener" data-track="whatsapp_click" class="${cls}">${WA_ICON} ${esc(label)}</a>`;

  function ctaBand(title, body) {
    return `<section class="relative overflow-hidden bg-maroon text-ivory">
      <div class="pointer-events-none absolute inset-0 opacity-[0.07]" style="background-image:linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px);background-size:48px 48px"></div>
      <div class="container-lux relative grid items-end gap-10 py-20 md:grid-cols-12 md:py-28">
        ${R(`${eyebrow("Start Your Project", "mb-5 text-white")}<h2 class="h-section !text-ivory">${esc(title || d().home.ctaTitle)}</h2><p class="mt-5 max-w-xl leading-8 text-white/85">${esc(body || d().home.ctaBody)}</p>`, "md:col-span-7")}
        ${R(`<a href="${go("start")}" class="inline-flex items-center justify-center gap-2 bg-ivory px-6 py-3.5 text-sm font-medium tracking-wide text-charcoal transition-colors hover:bg-cream">${esc(d().nav.start)}</a>${waBtn(d().contact.waDefault, "btn-light", d().contact.whatsapp)}`, "flex flex-wrap gap-3 md:col-span-5 md:justify-end", 150)}
      </div></section>`;
  }

  function timeline() {
    const p = d().process;
    return `<section class="bg-cream/60 py-24 md:py-32"><div class="container-lux grid gap-14 lg:grid-cols-12">
      <div class="lg:col-span-4"><div class="lg:sticky lg:top-32">${heading(p.eyebrow, p.title, p.lead)}</div></div>
      <ol class="relative lg:col-span-8"><span class="absolute top-2 bottom-2 w-px bg-sand [inset-inline-start:1.375rem]" aria-hidden="true"></span>
      ${p.steps.map((s, i) => R(`<span class="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center border border-charcoal/20 bg-ivory text-sm text-charcoal" ${plex}>${pad(i + 1)}</span><span class="font-display text-lg text-charcoal sm:text-xl">${esc(s)}</span>`, "relative flex items-center gap-6 py-4", i * 40, "li")).join("")}
      </ol></div></section>`;
  }

  // ───────── pages ─────────
  function heroMosaic() {
    const top = CATS.slice(0, 3);
    const cover = (c) => c.cover || (PROJECTS.find((p) => p.category === c.slug && (p.cover || p.images[0])) || {}).cover || "";
    const tile = (c, i, cls) => `<a href="${go("collections/" + c.slug)}" class="img-zoom group relative block overflow-hidden border border-white/10 ${cls}">
        ${media(cover(c), tr(c, "name"), i === 0 ? "maroon" : "dark")}
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
        <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <div><p class="text-[10px] tracking-[0.25em] text-white/60 uppercase" ${plex}>${pad(i + 1)} — ${esc(L === "ar" ? c.name_en : c.name_ar)}</p>
          <p class="font-display mt-1 text-lg text-white">${esc(tr(c, "name"))}</p></div>
          <span class="text-white/70 transition-transform duration-500 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true">→</span>
        </div></a>`;
    return `<div class="grid h-[520px] grid-cols-2 grid-rows-2 gap-3">
        ${tile(top[0], 0, "row-span-2")}${tile(top[1], 1, "")}${tile(top[2], 2, "")}
      </div>
      <a href="${go("collections")}" class="link-underline !text-ivory mt-5">${esc(d().collections.view)} — ${esc(d().nav.collections)} ${arrow}</a>`;
  }

  const HC = {
    ar: {
      eyebrow: "عبدالرحمن بكر فرنيتشر · مصنع أثاث حسب الطلب",
      title: "بيتك يستاهل يتعمل على مقاسك.",
      sub: "من أول رسمة لحد آخر مسمار، إحنا اللي بنصمم وبنصنّع في مصنعنا وبنركّب. أكتر من 500 وحدة اتسلّمت لأصحابها، وأكتر من 10 سنين خبرة في التشطيب والتنفيذ.",
      ctaStart: "ابدأ حكاية بيتك", ctaWork: "شوف شغلنا",
      story: "كل بيت بيبدأ بحلم صغير. مطبخ تتلم فيه العيلة، دريسنج يشيل حاجتك بترتيب، وأوضة تصحى فيها مرتاح. إحنا بنحوّل الحلم ده لخشب وخامة وتفاصيل، على مقاس حياتك بالظبط.",
      storyEb: "الحكاية",
      counts: [[500, "+", "وحدة اتسلّمت لأصحابها", "تشطيب وفرش، من الرسمة لحد التسليم."], [10, "+", "سنين خبرة في التصميم والتنفيذ", "من التشطيبات والتصميم الداخلي لحد الأثاث."], [1800, "م²", "مساحة مصنعنا", "مجهز بأحدث المعدات وأمهر الفنيين."]],
      galEb: "من بيوت عملائنا", galTitle: "بيوت بقت حكايات", galHint: "انزل وشوف",  galSwipe: "اسحب ←", galAll: "كل الأعمال",
      baEb: "قبل وبعد", baTitle: "اسحب وشوف الفرق", baBefore: "قبل الفرش", baAfter: "بعد الفرش",
      quizEb: "اختار ستايلك", quizTitle: "3 أسئلة ونوريك بيتك ممكن يبقى شكله إيه",
      q1: "هتبدأ بأنهي مكان؟", q2: "أنهي ستايل شبهك؟", q3: "ناوي تبدأ إمتى؟",
      times: ["خلال شهر", "خلال 3 شهور", "لسه بخطط"],
      resTitle: "ده اللي يشبه ذوقك", resBody: "ابعتلنا إجاباتك على الواتساب، ومهندس من فريقنا يكلمك ويبدأ معاك من المعاينة.",
      resWa: "ابعت إجاباتي على واتساب", again: "ابدأ من الأول", back: "رجوع", step: "سؤال",
      waMsg: "أهلاً، عايز أبدأ مشروع مع عبدالرحمن بكر فرنيتشر:\n- المكان: {room}\n- الستايل: {style}\n- التوقيت: {time}",
      jEb: "رحلة بيتك", jTitle: "من أول زيارة لحد ما تستلم المفتاح",
      steps: [
        ["المعاينة والمقاسات", "مهندس بيجيلك، يسمعك، وياخد كل مقاس بالملّي. لأن الأثاث اللي على المقاس بيبدأ من هنا."],
        ["التصميم 3D", "بتشوف بيتك قبل ما يتنفذ، بالخامات والألوان والإضاءة، وتعدّل لحد ما تحسه بيتك فعلاً."],
        ["اختيار الخامات", "بتلمس الخشب والقماش والإكسسوارات بإيدك، ونختار مع بعض الأنسب لاستخدامك وميزانيتك."],
        ["التصنيع في مصنعنا", "مفيش وسطاء. كل قطعة بتتقطع وتتجمع وتتراجع في مصنعنا تحت عين مهندسينا."],
        ["التركيب والتسليم", "فريقنا بيركّب ويظبط كل تفصيلة، وبنسلمك البيت جاهز تعيش فيه."],
      ],
      colEb: "التصنيفات", colTitle: "ابدأ من المكان اللي بتحلم بيه", colLead: "مطابخ خشب تفصيل، دريسنج روم، غرف نوم وأطفال مودرن، سفرة وريسبشن وركنات ووحدات شاشة، كلها بتتصنّع في مصنعنا بالمقاس ومن غير وسطاء.",
      revEb: "بكلام عملائنا", revTitle: "اسمعها منهم",
      vidEb: "من جوه البيوت", vidTitle: "شوف الشغل على الطبيعة", vidLead: "لقطات حقيقية من بيوت عملائنا بعد التركيب — شغّل الفيديو وشوف كل تفصيلة.",
      endTitle: "جاهز تبدأ حكاية بيتك؟", endBody: "كلمنا على الواتساب، وخلّي أول خطوة علينا.", endWa: "كلمنا على واتساب",
    },
    en: {
      eyebrow: "Abdelrahman Bakr Furniture · Custom furniture factory",
      title: "Your home deserves to be made to measure.",
      sub: "From the first sketch to the last screw, we design, build in our own factory and install. More than 500 units handed over, and over 10 years of finishing and build experience.",
      ctaStart: "Start your home's story", ctaWork: "See our work",
      story: "Every home starts with a small dream. A kitchen where the family gathers, a dressing room that keeps everything in its place, a bedroom you wake up rested in. We turn that dream into wood, materials and details, made to fit your life exactly.",
      storyEb: "The story",
      counts: [[500, "+", "units handed over", "Finished and furnished, from the first drawing to handover."], [10, "+", "years of design & build experience", "From finishing and interior design to furniture."], [1800, "m²", "our factory floor", "Equipped with the latest machinery and our most skilled craftsmen."]],
      galEb: "From our clients' homes", galTitle: "Homes that became stories", galHint: "Keep scrolling", galSwipe: "Swipe →", galAll: "All projects",
      baEb: "Before & after", baTitle: "Drag to see the difference", baBefore: "Before furnishing", baAfter: "Furnished",
      quizEb: "Find your style", quizTitle: "3 questions to picture your home",
      q1: "Where do you want to start?", q2: "Which style feels like you?", q3: "When are you planning to start?",
      times: ["Within a month", "Within 3 months", "Still planning"],
      resTitle: "This matches your taste", resBody: "Send us your answers on WhatsApp and one of our engineers will call you to start with a site visit.",
      resWa: "Send my answers on WhatsApp", again: "Start over", back: "Back", step: "Question",
      waMsg: "Hello, I'd like to start a project with Abdelrahman Bakr Furniture:\n- Space: {room}\n- Style: {style}\n- Timing: {time}",
      jEb: "Your home's journey", jTitle: "From the first visit to the keys in your hand",
      steps: [
        ["Site visit & measurements", "An engineer visits, listens and takes every measurement to the millimetre. Made-to-measure starts here."],
        ["3D design", "See your home before it's built, with materials, colours and lighting, and refine it until it truly feels like yours."],
        ["Choosing materials", "Touch the wood, fabrics and hardware yourself, and choose together what suits your use and budget."],
        ["Built in our factory", "No middlemen. Every piece is cut, assembled and checked in our factory under our engineers' eyes."],
        ["Installation & handover", "Our team installs and fine-tunes every detail, and hands over a home ready to live in."],
      ],
      colEb: "Collections", colTitle: "Start with the space you dream of", colLead: "Custom kitchens, dressing rooms, modern bedrooms and kids' rooms, dining, reception, sofas and TV units, all built to measure in our own factory with no middlemen.",
      revEb: "In our clients' words", revTitle: "Hear it from them",
      vidEb: "Inside the homes", vidTitle: "See the work in motion", vidLead: "Real footage from our clients' homes after installation — press play and look at every detail.",
      endTitle: "Ready to start your home's story?", endBody: "Message us on WhatsApp and let the first step be on us.", endWa: "Chat on WhatsApp",
    },
  };
  const QUIZ_ROOMS = ["kitchens", "dressing-rooms", "master-bedrooms", "living-rooms", "dining-rooms", "kids-bedrooms"];
  const QUIZ_STYLES = [["modern", "images/kitchen-white-black-glass-2-8f3e88cb8e.webp"], ["contemporary", "images/reception-arch-wall-1-52d6b67a79.webp"], ["minimal", "images/master-wave-headboard-1-403ab9fca7.webp"], ["neo-classic", "images/reception-villa-classic-1-d770fa5a47.webp"]];
  const JOURNEY_IMGS = ["images/reception-arch-wall-2-79eebadf3a.webp", "images/kitchen-green-walnut-2-3d16ec6b22.webp", "images/dining-glass-walnut-2-5a62937187.webp", "images/dressing-smoked-glass-1-dfadc29c8f.webp", "images/kids-triple-beds-1-5084746e07.webp"];
  const catCover = (c) => c.cover || (PROJECTS.find((p) => p.category === c.slug) || {}).cover || "";

  const FACTS = {
    ar: { eb: "من غير مفاجآت", title: "المواعيد والرسوم واضحة من الأول",
      items: [["30 يوم", "تصنيع وتركيب المطبخ", "من بداية التصنيع، والميعاد بيتكتب في العقد."], ["60 يوم", "الفرش الكامل للشقة", "المطبخ والدريسنج وغرف النوم والسفرة والريسبشن."], ["5 سنين", "ضمان", "على عيوب الصناعة والتركيب من تاريخ التسليم النهائي."], ["3 لـ 5 أيام عمل", "المقايسة التفصيلية", "بالبنود والكميات بعد رفع المقاسات."]],
      fees: [["معاينة شقة كاملة", "3,500 ج.م في القاهرة الكبرى · 5,000 ج.م في المحافظات"], ["معاينة مطبخ أو قطعة", "1,500 ج.م في القاهرة الكبرى · 3,000 ج.م في المحافظات"], ["المقايسة", "2,000 ج.م للشقة · 1,000 ج.م للمطبخ أو القطعة"]], feesT: "رسوم المعاينة والمقايسة" },
    en: { eb: "No surprises", title: "Clear timings and fees from day one",
      items: [["30 days", "to build and install a kitchen", "From the start of production, with the date written into the contract."], ["60 days", "for complete furnishing", "Kitchen, dressing room, bedrooms, dining and reception."], ["5 years", "warranty", "On manufacturing and installation defects from final delivery."], ["3 to 5 working days", "for a detailed quotation", "Itemised by quantity after we measure on site."]],
      fees: [["Whole apartment visit", "EGP 3,500 in Greater Cairo · EGP 5,000 in other governorates"], ["Kitchen or single piece visit", "EGP 1,500 in Greater Cairo · EGP 3,000 in other governorates"], ["Quotation", "EGP 2,000 for an apartment · EGP 1,000 for a kitchen or piece"]], feesT: "Site visit and quotation fees" },
  };
  const feesList = () => `<dl class="fees">${FACTS[L].fees.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>`;
  function factsSection() {
    const f = FACTS[L];
    return `<section class="py-24 md:py-32"><div class="container-lux">${heading(f.eb, f.title)}
      <div class="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">${f.items.map(([n, l, b], i) => R(`<p class="font-display text-3xl text-maroon">${esc(n)}</p><p class="font-display mt-3 text-xl text-charcoal">${esc(l)}</p><p class="mt-2 text-sm leading-7 text-stone">${esc(b)}</p>`, "border-t border-sand pt-6", i * 80)).join("")}</div>
      <div class="mt-14 border border-sand/80 bg-cream/40 p-6 md:p-8"><h3 class="font-display text-xl text-charcoal">${esc(f.feesT)}</h3>${feesList()}</div>
    </div></section>`;
  }

  // ───────── Egyptians abroad ─────────
  const ABROAD = {
    ar: { eb: "للمصريين بره مصر", title: "فرش بيتك في مصر وإنت بره",
      lead: "إنت في شغلك بره، وبيتك هنا بيتفرش على مقاسه. كل مرحلة بتوصلك صورها على واتساب، ومفيش مرحلة بتبدأ قبل ما تشوف اللي قبلها.",
      cardBody: "بنرفع المقاسات، ونعتمد معاك التصميم 3D والمقايسة أونلاين، ونبعتلك صور التصنيع أول بأول لحد ما تستلم.", cta: "ابدأ من بره مصر", more: "إزاي بنشتغل معاك",
      steps: [["مكالمة على واتساب", "بتحكيلنا عن البيت وميزانيتك وميعاد نزولك، وبنحدد ميعاد المعاينة."], ["معاينة ورفع مقاسات", "مهندس بيروح الشقة مع حد من طرفك يفتحله، وياخد كل المقاسات على الطبيعة."], ["تصميم 3D ومقايسة", "بتوصلك على واتساب بالخامات والألوان والبنود، وتعدّل وإنت مكانك."], ["عقد بالمواعيد", "البنود والأسعار ومدة التنفيذ والضمان مكتوبين قبل أي تصنيع."], ["متابعة بالصور", "جروب واتساب خاص بيك، بنرفع عليه صور كل مرحلة في المصنع ونبلغك أول ما تخلص."], ["تسليم وتركيب", "فريقنا بيركّب، وعندك 14 يوم بعد التسليم المبدئي تراجع وتبعت أي ملاحظات."]],
      feesT: "المعاينة والمقايسة", wa: "أهلاً، أنا مقيم بره مصر وعايز أفرش بيتي في مصر. البلد: " },
    en: { eb: "For Egyptians abroad", title: "Furnish your home in Egypt from abroad",
      lead: "You are at work abroad while your home here is furnished to measure. Photos of every stage reach you on WhatsApp, and no stage starts before you have seen the one before it.",
      cardBody: "We measure on site, agree the 3D design and quotation with you online, and send production photos as we go until handover.", cta: "Start from abroad", more: "How it works",
      steps: [["A WhatsApp call", "Tell us about the home, your budget and when you land, and we set the site visit."], ["Site visit and measuring", "An engineer visits with someone you trust to open the door and takes every measurement."], ["3D design and quotation", "Sent on WhatsApp with materials, colours and line items, and adjusted wherever you are."], ["A dated contract", "Items, prices, duration and warranty in writing before production starts."], ["Photo updates", "Your own WhatsApp group, with factory photos of each stage and a notice when it is done."], ["Delivery and installation", "Our team installs, and you have 14 days after initial delivery to review and send notes."]],
      feesT: "Site visit and quotation", wa: "Hello, I live abroad and would like to furnish my home in Egypt. Country: " },
  };
  function abroad() {
    const a = ABROAD[L];
    return `${pageHero(a.eb, a.title, a.lead)}
    <section class="py-16 md:py-24"><div class="container-lux">
      <ol class="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">${a.steps.map(([t, b], i) => R(`<span class="font-display text-3xl text-maroon/25" ${plex}>${pad(i + 1)}</span><h2 class="font-display mt-3 text-2xl text-charcoal">${esc(t)}</h2><p class="mt-3 leading-8 text-stone">${esc(b)}</p>`, "border-t border-sand pt-6", (i % 3) * 80, "li")).join("")}</ol>
      <div class="mt-16 border border-sand/80 bg-cream/40 p-6 md:p-8"><h2 class="font-display text-xl text-charcoal">${esc(a.feesT)}</h2>${feesList()}</div>
      <div class="mt-10 flex flex-wrap gap-3">${waBtn(a.wa, "btn-primary", a.cta)}<a href="${go("start?from=abroad")}" class="btn-ghost">${esc(d().nav.start)}</a></div>
    </div></section>
    ${CONFIG.testimonials.length ? `<section class="bg-cream/60 py-20 md:py-28"><div class="container-lux">${heading(rv().eyebrow, rv().title)}<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${CONFIG.testimonials.map(testimonialCard).join("")}</div></div></section>` : ""}${ctaBand()}`;
  }
  function abroadBand() {
    const a = ABROAD[L];
    return `<section class="bg-burgundy text-ivory"><div class="container-lux grid items-center gap-10 py-20 md:grid-cols-12 md:py-28"><div class="md:col-span-7">${eyebrow(a.eb, "mb-4 text-white")}<h2 class="h-section !text-ivory">${esc(a.title)}</h2><p class="mt-4 max-w-xl leading-8 text-white/85">${esc(a.cardBody)}</p></div>
      <div class="flex flex-wrap gap-3 md:col-span-5 md:justify-end">${waBtn(a.wa, "btn-primary", a.cta)}<a href="${go("abroad")}" class="btn-light">${esc(a.more)}</a></div></div></section>`;
  }

  function home() {
    const x = d(), h = x.hero, t = HC[L] || HC.ar;
    const gal = PROJECTS.slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)).slice(0, 10);
    const words = (s) => s.split(" ").map((w, i) => `<span class="w-in" style="animation-delay:${300 + i * 90}ms">${esc(w)}</span>`).join(" ");
    const ba = CONFIG.beforeAfter || [];
    return `
    <section class="relative flex min-h-[100svh] items-end overflow-hidden bg-burgundy-deep pt-[96px] pb-28 text-ivory md:items-center md:pb-20">
      ${(CONFIG.heroSlides || []).length ? `<div class="hero-slides absolute inset-0" aria-hidden="true">${CONFIG.heroSlides.map((src, i) => `<img src="${esc(src)}" alt="" class="hero-slide${i === 0 ? " is-active" : ""}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`).join("")}</div>
      <div class="hero-dots absolute inset-x-0 bottom-8 z-10 flex justify-center gap-2">${CONFIG.heroSlides.map((_, i) => `<button type="button" data-slide="${i}" aria-label="${i + 1}" class="hero-dot${i === 0 ? " is-active" : ""}"></button>`).join("")}</div>`
      : `<div class="hero-media absolute inset-0">${media(CONFIG.heroMedia, h.title, "dark", "", { auto: true, eager: true })}</div>`}
      <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25"></div>
      <div class="container-lux relative w-full">
        <div class="max-w-4xl">
          ${eyebrow(t.eyebrow, "mb-6 text-white w-in")}
          <h1 class="hero-title">${words(t.title)}</h1>
          <p class="w-in mt-6 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl sm:leading-9" style="animation-delay:1100ms">${esc(t.sub)}</p>
          <div class="w-in mt-10 flex flex-wrap gap-3" style="animation-delay:1300ms">
            <a href="${go("start")}" class="btn-primary !px-8 !py-4">${esc(t.ctaStart)}</a>
            <a href="#gallery" data-scroll="gallery" class="btn-light !px-8 !py-4">${esc(t.ctaWork)}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="story-sec bg-ivory py-28 md:py-40"><div class="container-lux">
      ${eyebrow(t.storyEb)}
      <p class="story-text font-display max-w-5xl text-[1.75rem] leading-[1.55] font-semibold text-charcoal sm:text-[2.4rem] lg:text-[3.1rem]">${t.story.split(" ").map((w) => `<span class="sw">${esc(w)}</span>`).join(" ")}</p>
    </div></section>

    <section class="bg-burgundy text-ivory"><div class="container-lux py-20 md:py-28">
      <div class="grid gap-12 md:grid-cols-3 md:gap-8">${t.counts.map((c, i) => `<div class="${i ? "md:border-s md:border-white/15 md:ps-8" : ""}">
        <div class="flex items-end gap-2" ${plex}><span class="count-num font-display text-[5.5rem] leading-none font-semibold sm:text-[7rem]" data-count="${c[0]}">0</span><span class="font-display mb-3 text-3xl text-white/70 sm:text-4xl">${esc(c[1])}</span></div>
        <p class="font-display mt-4 text-2xl">${esc(c[2])}</p><p class="mt-2 text-white/75">${esc(c[3])}</p></div>`).join("")}</div>
    </div></section>

    <section id="gallery" class="hgal relative bg-charcoal text-ivory">
      <div class="hgal-sticky">
        <div class="container-lux flex items-end justify-between gap-6 pt-20 pb-8 md:pt-24">
          <div>${eyebrow(t.galEb, "mb-4 text-white")}<h2 class="h-section !text-ivory">${esc(t.galTitle)}</h2></div>
          <span class="hidden text-sm text-white/60 md:block">${esc(t.galHint)} ↓</span><span class="text-sm text-white/60 md:hidden">${esc(t.galSwipe)}</span>
        </div>
        <div class="hgal-track">
          ${gal.map((p, i) => `<a href="${go("projects/" + p.slug)}" class="hgal-card img-zoom group">
            <div class="relative h-full overflow-hidden">${media(p.cover || p.images[0], tr(p, "title"), "dark")}<div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
            <div class="absolute inset-x-0 bottom-0 p-6"><p class="text-[11px] tracking-[0.25em] text-white/60 uppercase" ${plex}>${pad(i + 1)} · ${esc(p.cat ? tr(p.cat, "name") : "")}</p><p class="font-display mt-2 text-xl text-white sm:text-2xl">${esc(tr(p, "title"))}</p></div></div></a>`).join("")}
          <a href="${go("projects")}" class="hgal-card hgal-end flex items-center justify-center border border-white/20 text-center"><span class="font-display text-2xl">${esc(t.galAll)} ${arrow}</span></a>
        </div>
      </div>
    </section>

    ${(CONFIG.videos || []).length ? `<section id="videos" class="bg-cream/60 py-24 md:py-32"><div class="container-lux grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4"><div class="lg:sticky lg:top-32">${heading(t.vidEb, t.vidTitle, t.vidLead)}</div></div>
      <div class="grid gap-10 sm:grid-cols-2 lg:col-span-8">
        ${CONFIG.videos.map((v, i) => `<figure class="w-full">
          <div class="relative aspect-[9/16] overflow-hidden border border-sand/80 bg-charcoal">
            <video class="absolute inset-0 h-full w-full object-contain" poster="${esc(v.poster || "")}" controls playsinline preload="none" aria-label="${esc(tr(v, "title"))}"><source src="${esc(v.src)}" type="video/mp4"></video>
          </div>
          <figcaption class="mt-4 flex items-start gap-3">
            <span class="font-display shrink-0 pt-1 text-xl text-maroon/25" ${plex}>${pad(i + 1)}</span>
            <span class="flex-1"><span class="font-display block text-lg text-charcoal sm:text-xl">${esc(tr(v, "title"))}</span>${tr(v, "note") ? `<span class="mt-1 block text-sm leading-7 text-stone">${esc(tr(v, "note"))}</span>` : ""}</span>
          </figcaption>
        </figure>`).join("")}
      </div>
    </div></section>` : ""}


    ${ba.length ? `<section class="py-24 md:py-32"><div class="container-lux">${heading(t.baEb, t.baTitle)}
      <div class="mt-12 grid gap-10 ${ba.length > 1 ? "lg:grid-cols-2" : ""}">${ba.map((b) => `<figure>
        <div class="ba relative aspect-[4/5] overflow-hidden select-none sm:aspect-[4/3]" style="--pos:50%">
          <img src="${esc(b.after)}" alt="${esc(t.baAfter)}" class="absolute inset-0 h-full w-full object-cover" loading="lazy">
          <img src="${esc(b.before)}" alt="${esc(t.baBefore)}" class="ba-before absolute inset-0 h-full w-full object-cover" loading="lazy">
          <span class="ba-line" aria-hidden="true"><span class="ba-knob">⟷</span></span>
          <span class="absolute top-4 start-4 bg-black/60 px-3 py-1 text-xs text-white">${esc(t.baBefore)}</span><span class="absolute top-4 end-4 bg-maroon px-3 py-1 text-xs text-white">${esc(t.baAfter)}</span>
          <input type="range" min="0" max="100" value="50" class="ba-range" aria-label="${esc(t.baTitle)}">
        </div>${tr(b, "title") ? `<figcaption class="mt-3 text-stone">${esc(tr(b, "title"))}</figcaption>` : ""}</figure>`).join("")}</div>
    </div></section>` : ""}

    ${factsSection()}

    ${abroadBand()}

    <section class="bg-cream py-24 md:py-32"><div class="container-lux">
      ${heading(t.quizEb, t.quizTitle)}
      <div id="quiz" class="mt-12"></div>
    </div></section>

    <section class="py-24 md:py-32"><div class="container-lux">
      ${heading(t.jEb, t.jTitle)}
      <div class="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div class="j-stick hidden lg:block"><div class="sticky top-28 relative aspect-[4/5] overflow-hidden">${JOURNEY_IMGS.map((s, i) => `<img src="${esc(s)}" alt="" class="j-img${i === 0 ? " is-active" : ""}" loading="lazy">`).join("")}</div></div>
        <ol class="j-steps">${t.steps.map((s, i) => `<li class="j-step${i === 0 ? " is-active" : ""}" data-j="${i}">
          <img src="${esc(JOURNEY_IMGS[i])}" alt="" class="mb-6 aspect-[4/3] w-full object-cover lg:hidden" loading="lazy">
          <span class="font-display text-5xl text-maroon/25" ${plex}>${pad(i + 1)}</span>
          <h3 class="font-display mt-3 text-2xl font-semibold text-charcoal sm:text-3xl">${esc(s[0])}</h3>
          <p class="mt-4 text-lg leading-8 text-stone">${esc(s[1])}</p></li>`).join("")}</ol>
      </div>
    </div></section>

    <section class="bg-ivory pb-24 md:pb-32"><div class="container-lux">
      <div class="flex flex-wrap items-end justify-between gap-6">${heading(t.colEb, t.colTitle, t.colLead)}<a href="${go("collections")}" class="link-underline">${esc(x.collections.view)} ${arrow}</a></div>
      <div class="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      ${CATS.slice(0, 8).map((c, i) => R(`<a href="${go("collections/" + c.slug)}" class="img-zoom group relative block h-full min-h-[180px] overflow-hidden sm:min-h-[240px]">${media(catCover(c), tr(c, "name"), "dark")}<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div><div class="absolute inset-x-0 bottom-0 p-5"><p class="font-display text-lg text-ivory sm:text-2xl">${esc(tr(c, "name"))}</p></div></a>`, i === 0 ? "col-span-2 row-span-2" : "", (i % 4) * 80)).join("")}
      </div>
    </div></section>

    ${CONFIG.testimonials.length ? `<section class="bg-burgundy-deep py-24 text-ivory md:py-32"><div class="container-lux">
      <div class="flex flex-wrap items-end justify-between gap-6">${heading(t.revEb, t.revTitle, "", true)}<a href="${go("reviews")}" class="link-underline !text-ivory">${esc(rv().all)} ${arrow}</a></div>
      <div class="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">${CONFIG.testimonials.map((r, i) => `<div class="w-[78%] shrink-0 snap-start sm:w-[340px]">${testimonialCard(r, i)}</div>`).join("")}</div>
    </div></section>` : ""}

    <section class="relative overflow-hidden bg-charcoal text-ivory">
      <img src="images/reception-arch-wall-2-79eebadf3a.webp" alt="" class="absolute inset-0 h-full w-full object-cover opacity-40" loading="lazy">
      <div class="container-lux relative py-28 text-center md:py-40">
        <h2 class="font-display mx-auto max-w-3xl text-[2.4rem] leading-tight font-semibold sm:text-6xl">${esc(t.endTitle)}</h2>
        <p class="mx-auto mt-6 max-w-xl text-lg text-white/80">${esc(t.endBody)}</p>
        <div class="mt-10 flex flex-wrap justify-center gap-3"><a href="${wa("")}" target="_blank" rel="noopener" data-track="whatsapp_click" class="btn-primary !px-8 !py-4">${WA_ICON} ${esc(t.endWa)}</a><a href="${go("start")}" class="btn-light !px-8 !py-4">${esc(t.ctaStart)}</a></div>
      </div>
    </section>`;
  }

  function homeFx() {
    if (window.__homeOff) { window.__homeOff(); window.__homeOff = null; }
    const t = HC[L] || HC.ar;
    // quiz
    const qz = document.getElementById("quiz");
    if (qz) {
      const st = { room: "", style: "", time: "" };
      const opt = (k, v, label, img) => `<button type="button" class="quiz-opt group" data-k="${k}" data-v="${esc(v)}">${img ? `<span class="block aspect-[4/3] overflow-hidden"><img src="${esc(img)}" alt="" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy"></span>` : ""}<span class="block p-4 font-display text-lg text-charcoal">${esc(label)}</span></button>`;
      const head = (n, q) => `<div class="mb-6 flex items-center justify-between gap-4"><p class="font-display text-2xl text-charcoal sm:text-3xl">${esc(q)}</p><span class="shrink-0 text-sm text-stone" ${plex}>${esc(t.step)} ${n}/3</span></div><div class="mb-8 h-0.5 bg-sand"><div class="h-full bg-maroon transition-all duration-700" style="width:${(n / 3) * 100}%"></div></div>`;
      const draw = () => {
        let html = "";
        if (!st.room) html = head(1, t.q1) + `<div class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">${QUIZ_ROOMS.map((s) => CATS.find((c) => c.slug === s)).filter(Boolean).map((c) => opt("room", c.slug, tr(c, "name"), catCover(c))).join("")}</div>`;
        else if (!st.style) html = head(2, t.q2) + `<div class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">${QUIZ_STYLES.map(([s, img]) => opt("style", s, d().styles[s], img)).join("")}</div>`;
        else if (!st.time) html = head(3, t.q3) + `<div class="grid gap-3 sm:grid-cols-3">${t.times.map((x) => opt("time", x, x)).join("")}</div>`;
        else {
          const cat = CATS.find((c) => c.slug === st.room);
          let m = PROJECTS.filter((p) => p.category === st.room && p.style === st.style);
          if (m.length < 3) m = m.concat(PROJECTS.filter((p) => p.category === st.room && !m.includes(p)));
          if (m.length < 3) m = m.concat(PROJECTS.filter((p) => p.style === st.style && !m.includes(p)));
          const msg = t.waMsg.replace("{room}", tr(cat, "name")).replace("{style}", d().styles[st.style]).replace("{time}", st.time);
          html = `<div class="quiz-res"><p class="font-display text-3xl text-charcoal sm:text-4xl">${esc(t.resTitle)}</p>
            <div class="mt-8 grid gap-6 md:grid-cols-3">${m.slice(0, 3).map((p, i) => projectCard(p, i)).join("")}</div>
            <div class="mt-10 flex flex-col items-start justify-between gap-6 border-s-2 border-maroon bg-ivory p-8 md:flex-row md:items-center"><p class="max-w-xl text-lg text-charcoal">${esc(t.resBody)}</p>
            <div class="flex flex-wrap gap-3"><a href="${wa(msg)}" target="_blank" rel="noopener" data-track="quiz_whatsapp" class="btn-primary">${WA_ICON} ${esc(t.resWa)}</a><button type="button" data-reset class="btn-ghost">${esc(t.again)}</button></div></div></div>`;
          track("quiz_complete", st);
        }
        if (st.room && !(st.room && st.style && st.time)) html += `<button type="button" data-back class="link-underline mt-8">${esc(t.back)}</button>`;
        qz.innerHTML = `<div class="quiz-fade">${html}</div>`;
        qz.querySelectorAll(".quiz-res .reveal").forEach((el) => el.classList.add("is-visible"));
      };
      qz.addEventListener("click", (e) => {
        const b = e.target.closest(".quiz-opt");
        if (b) { st[b.dataset.k] = b.dataset.v; draw(); qz.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
        if (e.target.closest("[data-reset]")) { st.room = st.style = st.time = ""; draw(); return; }
        if (e.target.closest("[data-back]")) { if (st.style) st.style = ""; else st.room = ""; draw(); }
      });
      draw();
    }
    // counter
    document.querySelectorAll(".count-num").forEach((cn) => {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return; io.disconnect();
        const end = +cn.dataset.count, t0 = performance.now(), dur = 1800;
        const step = (now) => { const k = Math.min(1, (now - t0) / dur); cn.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      }), { threshold: 0.5 });
      io.observe(cn);
    });
    // before/after
    document.querySelectorAll(".ba").forEach((b) => b.querySelector(".ba-range").addEventListener("input", (e) => b.style.setProperty("--pos", e.target.value + "%")));
    // smooth anchor
    document.querySelectorAll("[data-scroll]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); document.getElementById(a.dataset.scroll).scrollIntoView({ behavior: "smooth" }); }));
    // journey
    const jSteps = [...document.querySelectorAll(".j-step")], jImgs = [...document.querySelectorAll(".j-img")];
    const jio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; const i = +e.target.dataset.j;
      jSteps.forEach((s, k) => s.classList.toggle("is-active", k === i)); jImgs.forEach((s, k) => s.classList.toggle("is-active", k === i));
    }), { rootMargin: "-45% 0px -45% 0px" });
    jSteps.forEach((s) => jio.observe(s));
    // scroll-driven: story words + horizontal gallery
    const sws = [...document.querySelectorAll(".story-text .sw")], storyEl = document.querySelector(".story-text");
    const gal = document.querySelector(".hgal"), track_ = gal && gal.querySelector(".hgal-track");
    const wide = () => matchMedia("(min-width: 768px)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = () => {
      if (!gal) return;
      if (wide()) { const dist = track_.scrollWidth - window.innerWidth; gal.style.height = (window.innerHeight + Math.max(0, dist)) + "px"; gal.classList.add("is-pinned"); }
      else { gal.style.height = ""; gal.classList.remove("is-pinned"); track_.style.transform = ""; }
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false; const vh = window.innerHeight;
        if (storyEl) { const r = storyEl.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35))); const n = Math.round(p * sws.length); sws.forEach((w, i) => w.classList.toggle("on", i < n)); }
        if (gal && gal.classList.contains("is-pinned")) {
          const r = gal.getBoundingClientRect(), dist = track_.scrollWidth - window.innerWidth;
          const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
          track_.style.transform = `translate3d(${(L === "ar" ? 1 : -1) * p * dist}px,0,0)`;
        }
      });
    };
    size(); onScroll();
    const onResize = () => { size(); onScroll(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize, { once: true });
    window.__homeOff = () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); jio.disconnect(); };
  }

  function about() {
    const a = d().about;
    return `${pageHero(a.eyebrow, a.title, a.lead)}
    <section class="py-24 md:py-32"><div class="container-lux grid gap-14 lg:grid-cols-12">
      ${R(media(CONFIG.aboutImage, a.title, "dark", "Abdelrahman Bakr Group"), "relative aspect-[4/5] overflow-hidden lg:col-span-5")}
      <div class="space-y-6 lg:col-span-6 lg:col-start-7">
        ${R(`<h2 class="font-display text-3xl text-charcoal">${esc(a.storyTitle)}</h2><p class="lead">${esc(a.story)}</p>`, "", 0)}
        ${a.body.map((p, i) => R(`<p class="${i === 0 ? "font-display text-2xl leading-relaxed text-charcoal" : "lead"}">${esc(p)}</p>`, "", (i + 1) * 80)).join("")}
      </div>
    </div></section>
    <section class="bg-burgundy py-20 text-white md:py-24"><div class="container-lux grid gap-10 md:grid-cols-2">
      ${a.identity.map((item, i) => R(`<h3 class="font-display text-3xl text-ivory">${esc(item.title)}</h3><p class="mt-5 leading-8 text-white/80">${esc(item.body)}</p>`, "border-t border-white/20 pt-6", i * 80)).join("")}
    </div></section>
    <section class="border-y border-sand/70 bg-cream/40"><div class="container-lux py-24">
      ${R(eyebrow(a.pillarsTitle, "mb-12"))}
      <div class="grid gap-12 md:grid-cols-3">${a.pillars.map((p, i) => R(`<p class="text-[11px] tracking-[0.25em] text-wood uppercase">${esc(p.en)}</p><h3 class="font-display mt-3 text-3xl text-charcoal">${esc(p.title)}</h3><p class="mt-5 leading-8 text-stone">${esc(p.body)}</p>`, "", i * 120)).join("")}</div>
      ${R(`<p class="font-display text-2xl text-charcoal sm:text-3xl"><bdi>${esc(a.signature)}</bdi></p><p class="mt-3 text-stone">${esc(a.signatureAr)}</p>`, "mt-20 border-t border-sand pt-10 text-center")}
    </div></section>
    ${timeline()}${ctaBand()}`;
  }

  function difference() {
    const x = d(), f = x.difference;
    const withStages = PROJECTS.find((p) => p.drawings && p.drawings.length >= 2);
    const stageSrc = [withStages && withStages.drawings[0], withStages && withStages.drawings[1], withStages && (withStages.cover || withStages.images[0])];
    const details = PROJECTS.flatMap((p) => p.details || []);
    return `${pageHero(f.eyebrow, f.title, f.titleEn)}
    <section class="py-24 md:py-32"><div class="container-lux">${R(`
      <div class="border-b border-sand/80 bg-cream/40 p-6 md:border-e md:border-b-0 md:p-8"><p class="text-xs tracking-[0.2em] text-stone uppercase">${esc(f.traditional)}</p></div>
      <div class="bg-burgundy p-6 md:p-8"><p class="text-xs tracking-[0.2em] text-white uppercase">${esc(f.ours)}</p></div>
      ${f.compare.map(([a, b]) => `<div class="border-t border-sand/80 p-6 text-stone line-through decoration-sand md:border-e md:p-8">${esc(a)}</div><div class="border-t border-sand/80 bg-ivory p-6 text-charcoal md:p-8"><span class="text-maroon me-3">✓</span>${esc(b)}</div>`).join("")}`, "grid border border-sand/80 md:grid-cols-2")}
    </div></section>
    <section class="bg-burgundy text-ivory"><div class="container-lux py-24 md:py-32">${heading("The Abdelrahman Bakr Difference", f.title, "", true)}
      <ol class="mt-16 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
        ${f.points.map((p, i) => R(`<span class="text-xs text-wood" ${plex}>${pad(i + 1)}</span><p class="mt-4 leading-8 text-white">${esc(p)}</p>`, "bg-burgundy p-8", (i % 3) * 80, "li")).join("")}
        <li class="flex items-end bg-maroon p-8"><p class="font-display text-xl leading-snug text-ivory"><bdi>${esc(x.about.signature)}</bdi></p></li>
      </ol></div></section>
    <section class="py-24 md:py-32"><div class="container-lux">${heading("Drawing → 3D → Product", f.stagesTitle)}
      <div class="mt-14 grid gap-4 md:grid-cols-3">${f.stages.map((s, i) => stageSrc[i] ? R(`<div class="relative aspect-[4/3] overflow-hidden bg-cream">${media(stageSrc[i], s.title, i === 2 ? "dark" : "light", s.en)}</div><p class="mt-4 flex items-center gap-3"><span class="text-xs text-wood" ${plex}>0${i + 1}</span><span class="font-display text-xl text-charcoal">${esc(s.title)}</span></p>`, "", i * 120) : R(`<span class="text-xs text-wood" ${plex}>0${i + 1}</span><h3 class="font-display mt-4 text-2xl text-charcoal">${esc(s.title)}</h3><p class="mt-2 text-[11px] tracking-[0.25em] text-stone uppercase" ${plex}>${esc(s.en)}</p>`, "border-t-2 border-maroon/25 pt-6", i * 120)).join("")}</div>
    </div></section>
    <section class="border-t border-sand/70 bg-cream/40 py-24 md:py-32"><div class="container-lux">${heading(f.detailsEyebrow, f.detailsTitle, f.detailsBody)}
      <div class="mt-14 grid gap-px bg-sand/70 sm:grid-cols-2 lg:grid-cols-5">${f.details.map((label, i) => details[i] ? R(`<div class="img-zoom relative aspect-square overflow-hidden">${media(details[i], label, i % 2 ? "dark" : "light")}</div><p class="mt-3 text-sm text-charcoal">${esc(label)}</p>`, "", (i % 5) * 60) : R(`<span class="text-xs text-wood" ${plex}>${pad(i + 1)}</span><p class="font-display mt-3 text-lg leading-snug text-charcoal">${esc(label)}</p>`, "bg-ivory p-6", (i % 5) * 60)).join("")}</div>
    </div></section>
    <section class="py-24 md:py-32"><div class="container-lux grid gap-12 lg:grid-cols-2">${heading(f.valueEyebrow, f.valueTitle, f.valueBody)}
      ${R(`<div class="flex flex-wrap gap-2">${f.valueList.map((v) => `<span class="chip cursor-default">${esc(v)}</span>`).join("")}</div><p class="font-display mt-10 text-3xl text-maroon"><bdi>${esc(f.valueSignature)}</bdi></p>`, "", 120)}
    </div></section>${ctaBand()}`;
  }

  function collections() {
    const c = d().collections;
    return `${pageHero(c.eyebrow, c.title, c.lead)}
    <section class="py-20 md:py-28"><div class="container-lux grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      ${CATS.map((cat, i) => R(`<a href="${go("collections/" + cat.slug)}" class="group block"><div class="img-zoom relative aspect-[4/5] overflow-hidden">${media(cat.cover, tr(cat, "name"), i % 3 === 1 ? "dark" : "light")}</div>
        <div class="mt-5 flex items-end justify-between border-b border-sand pb-4"><div><p class="text-[11px] tracking-[0.2em] text-wood uppercase">${esc(L === "ar" ? cat.name_en : cat.name_ar)}</p><h2 class="font-display mt-1 text-2xl text-charcoal transition-colors group-hover:text-maroon">${esc(tr(cat, "name"))}</h2></div><span class="text-xs text-stone" ${plex}>${pad(i + 1)}</span></div></a>`, "", (i % 3) * 100)).join("")}
    </div></section>${ctaBand()}`;
  }

  function collection(slug) {
    const cat = CATS.find((c) => c.slug === slug);
    if (!cat) return notFound();
    const list = PROJECTS.filter((p) => p.category === slug);
    const x = d();
    const s = SEO["c:" + slug] || {};
    return `${pageHero(tr(cat, "name"), (L === "en" ? s.h1e : s.h1) || tr(cat, "name"), (L === "en" ? s.ie : s.i) || x.collections.lead)}
    <section class="py-20 md:py-28"><div class="container-lux">
      ${fromLine(slug)}
      ${list.length ? `<div class="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">${list.map((p, i) => R(projectCard(p, i), "", (i % 3) * 100)).join("")}</div>` : `<p class="lead">${esc(x.collections.empty)}</p>`}
      ${(L === "en" ? s.bodye : s.body) ? `<div class="mt-20 max-w-3xl border-t border-sand pt-10">${L === "en" ? (s.bodye || "") : (s.body || "")}</div>` : ""}
      <p class="mt-16 max-w-3xl text-stone">${esc(L === "en" ? SEO_AREAS.en : SEO_AREAS.ar)}</p>
      <div class="mt-8 flex flex-wrap gap-3"><a href="${go("start?type=" + slug)}" class="btn-primary">${esc(x.collections.similar)}</a><a href="${go("collections")}" class="btn-ghost">${esc(x.common.back)}</a></div>
    </div></section>${ctaBand()}`;
  }

  const FROM_PRICE = {
    kitchens: { ar: "6,499 ج.م للمتر المربع", en: "EGP 6,499 per m²" },
    "dressing-rooms": { ar: "5,200 ج.م للمتر المربع", en: "EGP 5,200 per m²" },
    "master-bedrooms": { ar: "50,000 ج.م للغرفة", en: "EGP 50,000 per room" },
    "kids-bedrooms": { ar: "45,000 ج.م للغرفة", en: "EGP 45,000 per room" },
    sofas: { ar: "54,999 ج.م", en: "EGP 54,999" },
    "dining-rooms": { ar: "35,000 ج.م", en: "EGP 35,000" }
  };
  function fromLine(slug) {
    const f = FROM_PRICE[slug];
    if (!f) return "";
    const x = d();
    return `<div class="mb-12 border border-sand/80 bg-cream/40 px-5 py-4">
      <p class="text-sm text-stone">${esc(L === "ar" ? "تبدأ من" : "From")} <span class="font-display text-xl text-maroon">${esc(f[L])}</span></p>
      <a href="${go("prices")}" class="link-underline mt-1 inline-block text-sm text-charcoal">${esc(L === "ar" ? "شوف قائمة الأسعار والمواصفات" : "See the full price list")}</a>
    </div>`;
  }

  function prices() {
    const p = DATA.prices[L], x = d();
    const row = (r) => `<div class="grid gap-4 border-t border-sand/70 py-6 md:grid-cols-12">
        <div class="md:col-span-3"><p class="font-display text-lg text-charcoal">${esc(r.code)}</p></div>
        <div class="md:col-span-5"><p class="text-sm leading-7 text-stone">${esc(r.spec)}</p></div>
        <div class="md:col-span-4">${String(r.price).split(" · ").map((v) => `<p class="font-display text-lg whitespace-nowrap text-maroon" style="text-align:end">${esc(v)}</p>`).join("")}</div>
      </div>`;
    return `${pageHero(p.eyebrow, p.title, p.lead)}
    <section class="py-16 md:py-24"><div class="container-lux max-w-5xl">
      <p class="text-xs tracking-[0.2em] text-stone uppercase" ${plex}>${esc(p.updated)}</p>
      ${p.sections.map((s) => `<div class="mt-14">
        <h2 class="font-display text-2xl text-charcoal sm:text-3xl">${esc(s.title)}</h2>
        ${s.sub ? `<p class="mt-2 max-w-3xl text-sm leading-7 text-stone">${esc(s.sub)}</p>` : ""}
        ${s.range ? `<div class="mt-4 border border-sand/80 bg-cream/40 px-4 py-3"><p class="text-[11px] tracking-[0.2em] text-stone uppercase">${esc(p.rangeLabel)}</p><p class="font-display mt-1 text-xl text-maroon">${esc(s.range)}</p></div>` : ""}
        <div class="mt-5">${s.rows.map(row).join("")}</div>
        ${s.extras ? `<ul class="mt-5 space-y-3 border-s-2 border-maroon/30 ps-4 text-sm text-stone">${s.extras.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>` : ""}
      </div>`).join("")}
      <div class="mt-16 border border-sand/80 bg-cream/40 p-6 md:p-8">
        <h2 class="font-display text-xl text-charcoal">${esc(p.termsTitle)}</h2>
        <ul class="mt-4 space-y-3 text-sm leading-7 text-stone">${p.terms.map((t) => `<li class="flex gap-3"><span class="mt-1 text-maroon">•</span><span>${esc(t)}</span></li>`).join("")}</ul>
      </div>
      <div class="mt-10 flex flex-wrap gap-4"><a href="${go("start")}" class="btn-primary">${esc(x.nav.start)}</a><a href="${wa(x.contact.waDefault)}" target="_blank" rel="noopener" data-track="whatsapp_click" class="btn-ghost">${esc(x.common.whatsapp)}</a></div>
    </div></section>${ctaBand()}`;
  }

  function projects(q) {
    const x = d(), cat = q.get("category") || "", style = STYLES.includes(q.get("style")) ? q.get("style") : "";
    const list = PROJECTS.filter((p) => (!cat || p.category === cat) && (!style || p.style === style));
    const link = (c, s) => { const u = new URLSearchParams(); if (c) u.set("category", c); if (s) u.set("style", s); const qs = u.toString(); return go("projects" + (qs ? "?" + qs : "")); };
    const chip = (href, label, on) => `<a href="${href}" data-noscroll class="chip shrink-0 !py-1.5${on ? " chip-active" : ""}">${esc(label)}</a>`;
    return `${pageHero(x.projects.eyebrow, x.projects.title, x.projects.lead)}
    <section class="sticky top-[76px] z-30 border-b border-sand/70 bg-ivory/95 backdrop-blur"><div class="container-lux space-y-3 py-4">
      <div class="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"><span class="me-2 shrink-0 text-[11px] tracking-[0.2em] text-stone uppercase">${esc(x.projects.filterCategory)}</span>${chip(link("", style), x.projects.all, !cat)}${CATS.map((c) => chip(link(c.slug, style), tr(c, "name"), cat === c.slug)).join("")}</div>
      <div class="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"><span class="me-2 shrink-0 text-[11px] tracking-[0.2em] text-stone uppercase">${esc(x.projects.filterStyle)}</span>${chip(link(cat, ""), x.projects.all, !style)}${STYLES.map((s) => chip(link(cat, s), x.styles[s], style === s)).join("")}</div>
    </div></section>
    <section class="py-16 md:py-24"><div class="container-lux">
      ${list.length ? `<div class="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">${list.map((p, i) => R(projectCard(p, i, i % 7 === 0 ? "wide" : "md"), i % 7 === 0 ? "sm:col-span-2 lg:col-span-2" : "", (i % 3) * 90)).join("")}</div>` : `<p class="lead py-16 text-center">${esc(x.projects.empty)}</p>`}
    </div></section>`;
  }

  function gallery(items, layout, title) {
    if (!items.length) return "";
    return `<div class="${layout === "grid" ? "grid grid-cols-2 gap-3 md:grid-cols-4" : "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4"}">${items.map((u, i) =>
      `<button type="button" data-lightbox="${esc(JSON.stringify(items))}" data-index="${i}" class="img-zoom group relative block w-full overflow-hidden bg-cream break-inside-avoid${layout === "grid" ? " aspect-square" : ""}" aria-label="${esc(title)} ${i + 1}">
        ${isVid(u) ? `<video src="${esc(u)}" muted playsinline preload="metadata" class="h-full w-full object-cover"></video>` : `<img src="${esc(u)}" alt="${esc(title)} ${i + 1}" loading="lazy" class="${layout === "grid" ? "absolute inset-0 h-full w-full object-cover" : "h-auto w-full"}">`}
      </button>`).join("")}</div>`;
  }

  function project(slug) {
    const p = PROJECTS.find((x) => x.slug === slug);
    if (!p) return notFound();
    const x = d(), P = x.projects, title = tr(p, "title");
    const url = location.origin + "/projects/" + p.slug + "/";
    const specs = [[P.materials, tr(p, "materials")], [P.finishes, tr(p, "finishes")], [P.engineering, tr(p, "engineering")]].filter((s) => s[1]);
    const similar = PROJECTS.filter((o) => o.slug !== p.slug && o.category === p.category).concat(PROJECTS.filter((o) => o.slug !== p.slug && o.category !== p.category)).slice(0, 3);
    const yt = p.video && /youtube\.com|youtu\.be/.test(p.video);
    const meta = [];
    if (p.cat) meta.push(`<div><dt class="label">${esc(P.category)}</dt><dd><a class="text-charcoal hover:text-maroon" href="${go("collections/" + p.cat.slug)}">${esc(tr(p.cat, "name"))}</a></dd></div>`);
    meta.push(`<div><dt class="label">${esc(P.style)}</dt><dd class="text-charcoal">${esc(x.styles[p.style] || "")}</dd></div>`);
    if (tr(p, "location")) meta.push(`<div><dt class="label">${esc(P.location)}</dt><dd class="text-charcoal">${esc(tr(p, "location"))}</dd></div>`);
    meta.push(`<div><button type="button" data-share="${esc(url)}" data-title="${esc(title)}" class="link-underline">↗ <span>${esc(P.share)}</span></button></div>`);
    return `
    <section class="relative h-[88svh] min-h-[520px] overflow-hidden bg-burgundy-deep">
      <div class="hero-media absolute inset-0">${media(p.cover || p.images[0], title, "dark", p.sample ? P.sample : "", { eager: true })}</div>
      <div class="absolute inset-0 bg-gradient-to-t from-burgundy-deep/85 via-burgundy-deep/10 to-burgundy-deep/30"></div>
      <div class="container-lux relative flex h-full flex-col justify-end pb-14">${R(`<a href="${go("projects")}" class="text-xs tracking-[0.2em] text-white/80 uppercase hover:text-ivory">← ${esc(P.title)}</a><h1 class="h-display mt-5 max-w-4xl !text-ivory">${esc(title)}</h1>`)}</div>
    </section>
    <section class="border-b border-sand/70"><div class="container-lux grid gap-10 py-14 lg:grid-cols-12">
      <dl class="grid grid-cols-2 gap-6 lg:col-span-4 lg:grid-cols-1">${meta.join("")}</dl>
      ${tr(p, "summary") ? R(`<p class="font-display text-2xl leading-relaxed text-charcoal sm:text-3xl">${esc(tr(p, "summary"))}</p>`, "lg:col-span-7 lg:col-start-6") : ""}
    </div></section>
    ${p.images.length ? `<section class="py-16 md:py-24"><div class="container-lux">${eyebrow(P.gallery, "mb-10")}${gallery(p.images, "masonry", title)}</div></section>` : ""}
    ${specs.length ? `<section class="bg-cream/50 py-16 md:py-24"><div class="container-lux grid gap-10 md:grid-cols-3">${specs.map(([l, v], i) => R(`<h2 class="eyebrow mb-4"><bdi>${esc(l)}</bdi></h2><p class="leading-8 whitespace-pre-line text-charcoal">${esc(v)}</p>`, "border-t border-charcoal/20 pt-6", i * 100)).join("")}</div></section>` : ""}
    ${p.details.length ? `<section class="py-16 md:py-24"><div class="container-lux">${eyebrow("Luxury Is in the Details.", "mb-3")}<h2 class="h-section mb-10">${esc(P.details)}</h2>${gallery(p.details, "grid", title)}</div></section>` : ""}
    ${p.drawings.length ? `<section class="border-t border-sand/70 py-16 md:py-24"><div class="container-lux"><h2 class="h-section mb-10">${esc(P.drawings)}</h2>${gallery(p.drawings, "grid", title)}</div></section>` : ""}
    ${p.video ? `<section class="bg-burgundy-deep py-16 md:py-24"><div class="container-lux">${eyebrow(P.video, "mb-8 text-white")}<div class="${yt ? "relative aspect-video overflow-hidden" : "mx-auto max-w-md"}">${yt ? `<iframe class="absolute inset-0 h-full w-full" src="${esc(p.video.replace("watch?v=", "embed/").replace("youtu.be/", "www.youtube.com/embed/"))}" title="${esc(title)}" loading="lazy" allowfullscreen></iframe>` : `<div class="fv-wrap"><video src="${esc(p.video)}" poster="${esc(p.poster || "")}" controls playsinline preload="none" aria-label="${esc(title)}"></video><button type="button" class="fv-play" data-fv-play aria-label="${esc(title)}"><span class="fv-play-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></button></div>`}</div></div></section>` : ""}
    <section class="bg-maroon text-ivory"><div class="container-lux grid items-center gap-10 py-20 md:grid-cols-12">
      ${R(`${eyebrow(P.inspiredEn, "mb-4 text-white")}<h2 class="h-section !text-ivory">${esc(P.inspired)}</h2><p class="mt-4 max-w-xl leading-8 text-white/85">${esc(P.inspiredBody)}</p>`, "md:col-span-7")}
      <div class="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
        ${waBtn(P.waMessage.replace("{title}", title).replace("{url}", url), "inline-flex items-center justify-center gap-2 bg-ivory px-6 py-3.5 text-sm font-medium tracking-wide text-charcoal transition-colors hover:bg-cream", (L === "ar" ? P.discussAr : P.discuss))}
        <a href="${go("start?ref=" + p.slug + "&type=" + p.category)}" class="btn-light">${esc(x.nav.start)}</a>
      </div></div></section>
    ${similar.length ? `<section class="py-20 md:py-28"><div class="container-lux"><h2 class="h-section mb-12">${esc(P.similar)}</h2><div class="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">${similar.map((s, i) => projectCard(s, i)).join("")}</div></div></section>` : ""}`;
  }

  function reviews() {
    const list = CONFIG.testimonials;
    return `${pageHero(rv().eyebrow, rv().title, rv().lead)}
    <section class="py-16 md:py-24"><div class="container-lux">
      ${list.length ? `<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${list.map(testimonialCard).join("")}</div>` : testimonialsEmpty()}
      ${shareExperience()}
    </div></section>${ctaBand()}`;
  }

  function factory() {
    const f = d().factory;
    return `${pageHero(f.eyebrow, f.title, f.lead)}
    ${(CONFIG.factoryVideo && CONFIG.factoryVideo.src) ? `<section class="bg-burgundy-deep py-20 text-ivory md:py-28"><div class="container-lux grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-7">${eyebrow(L === "ar" ? "جوّه المصنع" : "Inside the factory", "mb-5 text-white")}<h2 class="h-section !text-ivory">${esc(L === "ar" ? "شوف المصنع بعينك" : "See the factory for yourself")}</h2><p class="lead mt-5 !text-white/80">${esc(L === "ar" ? "جولة جوّه مصنعنا في القناطر الخيرية: القطع والتجميع والتنجيد، وكل مرحلة بتعدّي على عين مهندسينا قبل ما تطلع للتركيب." : "A walk through our factory in El Qanater El Khayreya: cutting, assembly and upholstery, every stage checked by our engineers before it leaves for installation.")}</p></div>
      <div class="lg:col-span-5"><div class="fv-wrap mx-auto max-w-md">
        <video poster="${esc(CONFIG.factoryVideo.poster || "")}" controls playsinline preload="metadata" aria-label="${esc(L === "ar" ? "جولة جوّه مصنع عبدالرحمن بكر فرنيتشر" : "Factory tour, Abdelrahman Bakr Furniture")}"><source src="${esc(CONFIG.factoryVideo.src)}" type="video/mp4"></video>
        <button type="button" class="fv-play" data-fv-play aria-label="${esc(L === "ar" ? "شغّل فيديو المصنع" : "Play the factory tour")}"><span class="fv-play-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></button>
      </div></div>
    </div></section>` : ""}
    <section class="py-24 md:py-32"><div class="container-lux grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      ${f.stages.map((s, i) => !(CONFIG.factoryPhotos || [])[i] ? R(`<div class="stage-note"><span ${plex}>${pad(i + 1)}</span><p>${esc((f.notes || {})[i] || "")}</p></div><div class="mt-4 flex items-baseline gap-4 border-t border-sand pt-4"><span class="text-xs text-wood" ${plex}>${pad(i + 1)}</span><h2 class="font-display text-xl text-charcoal">${esc(s)}</h2></div>`, "", (i % 3) * 100) : R(`<div class="img-zoom relative overflow-hidden ${i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}">${media((CONFIG.factoryPhotos || [])[i], s, i % 3 === 0 ? "dark" : "light", "Stage " + pad(i + 1), { auto: true, poster: isVid(CONFIG.factoryPhotos[i]) ? CONFIG.factoryPhotos[i].replace(/\.mp4$/, "-poster.webp") : "" })}</div><div class="mt-4 flex items-baseline gap-4 border-t border-sand pt-4"><span class="text-xs text-wood" ${plex}>${pad(i + 1)}</span><h2 class="font-display text-xl text-charcoal">${esc(s)}</h2></div>`, i === 0 ? "sm:col-span-2 lg:col-span-2" : "", (i % 3) * 100)).join("")}
    </div><div class="container-lux mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-sand/70 pt-8"><p class="text-stone">${esc((L === "ar" ? "المصنع في " : "Factory: ") + (L === "ar" ? C.factory_address_ar : C.factory_address_en))}</p><a href="${go("contact?kind=visit")}" class="btn-dark">${esc(f.visit)}</a></div></section>${ctaBand()}`;
  }

  function faq() {
    const f = d().faq;
    return `${pageHero(f.eyebrow, f.title)}
    <section class="py-16 md:py-24"><div class="container-lux max-w-4xl">
      ${f.items.map(([q, a], i) => R(`<details class="group border-b border-sand/80 py-6"><summary class="flex cursor-pointer list-none items-center justify-between gap-6"><span class="font-display text-xl text-charcoal sm:text-2xl">${esc(q)}</span><span class="text-2xl text-wood transition-transform duration-500 group-open:rotate-45" aria-hidden="true">+</span></summary><p class="lead mt-4 max-w-3xl">${esc(a)}</p></details>`, "", i * 30)).join("")}
      ${R(`<p class="font-display text-2xl">${esc(f.more)}</p>${waBtn(d().contact.waDefault, "btn-light", f.ask)}`, "mt-16 flex flex-wrap items-center justify-between gap-6 bg-burgundy p-8 text-ivory")}
    </div></section>`;
  }

  function leadForm(opts) {
    const f = d().form, x = d();
    const compact = opts.compact;
    return `<form id="lead-form" class="space-y-10" novalidate data-kind="${esc(opts.kind || "project")}" data-ref="${esc(opts.ref || "")}">
      <div class="grid gap-8 sm:grid-cols-2">
        <label class="block"><span class="label">${esc(f.name)} *</span><input name="name" required minlength="2" maxlength="120" autocomplete="name" class="field"></label>
        <label class="block"><span class="label">${esc(f.phone)} *</span><input name="phone" required inputmode="tel" autocomplete="tel" dir="ltr" placeholder="01xxxxxxxxx / +966xxxxxxxxx" class="field text-start"></label>
        ${compact ? "" : `<label class="block sm:col-span-2"><span class="label">${esc(f.location)}</span><input name="location" maxlength="200" placeholder="${esc(f.locationPh)}" class="field"></label>
        <label class="block sm:col-span-2"><span class="label">${esc(L === "ar" ? "مقيم فين دلوقتي؟" : "Where do you live now?")}</span><select name="country" class="field">${opts.abroad ? `<option value="">—</option>` : ""}${(L === "ar" ? ["مصر", "السعودية", "الإمارات", "الكويت", "قطر", "أوروبا", "أمريكا أو كندا", "بلد تاني"] : ["Egypt", "Saudi Arabia", "UAE", "Kuwait", "Qatar", "Europe", "USA or Canada", "Another country"]).map((c, i) => `<option>${esc(c)}</option>`).join("")}</select></label>`}
      </div>
      ${compact ? "" : `
      <fieldset><legend class="label mb-4">${esc(f.scope)}</legend><div class="flex flex-wrap gap-2" data-single="scope">
        <button type="button" class="chip${opts.type === "complete-home" ? " chip-active" : ""}" data-val="${esc(f.fullUnit)}">${esc(f.fullUnit)}</button><button type="button" class="chip${opts.type === "complete-home" ? "" : " chip-active"}" data-val="${esc(f.rooms)}">${esc(f.rooms)}</button></div></fieldset>
      <fieldset><legend class="label mb-4">${esc(f.types)}</legend><div class="flex flex-wrap gap-2" data-multi="types">
        ${CATS.map((c) => `<button type="button" class="chip${opts.type === c.slug ? " chip-active" : ""}" data-val="${esc(tr(c, "name"))}">${esc(tr(c, "name"))}</button>`).join("")}</div></fieldset>
      <div class="grid gap-8 sm:grid-cols-2">
        <label class="block"><span class="label">${esc(f.style)}</span><select name="style" class="field"><option value="">${esc(f.any)}</option>${STYLES.map((s) => `<option>${esc(x.styles[s])}</option>`).join("")}</select></label>
        <label class="block"><span class="label">${esc(f.budget)}</span><select name="budget" class="field"><option value="">—</option>${f.budgetOptions.map((b) => `<option>${esc(b)}</option>`).join("")}</select></label>
        <label class="block sm:col-span-2"><span class="label">${esc(f.dimensions)}</span><textarea name="dimensions" rows="2" maxlength="1000" placeholder="${esc(f.dimensionsPh)}" class="field resize-none"></textarea></label>
      </div>
      <p class="border border-dashed border-sand px-5 py-4 text-sm text-stone">📎 ${esc(L === "ar" ? "الصور المرجعية والـ Layout: أرسلها في محادثة واتساب بعد الضغط على إرسال." : "Reference images & layout: attach them in the WhatsApp chat after you press send.")}</p>`}
      <label class="block"><span class="label">${esc(f.notes)}</span><textarea name="notes" rows="${compact ? 3 : 4}" maxlength="3000" class="field resize-none"></textarea></label>
      <p role="alert" class="hidden border-s-2 border-maroon bg-maroon/5 px-4 py-3 text-sm text-maroon" data-error></p>
      <div class="flex flex-wrap items-center justify-between gap-4"><p class="text-xs text-stone">${esc(f.privacy)}</p>
        <button type="submit" class="btn-primary min-w-48">${WA_ICON} ${esc(f.submit)}</button></div>
    </form>`;
  }

  function start(q) {
    const x = d(), f = x.form;
    const type = CATS.some((c) => c.slug === q.get("type")) ? q.get("type") : "";
    return `<section class="pt-[140px] pb-24 md:pt-[180px]"><div class="container-lux grid gap-16 lg:grid-cols-12">
      ${R(`<div class="lg:sticky lg:top-32">${eyebrow(f.eyebrow, "mb-6")}<h1 class="h-display">${esc(f.title)}</h1><p class="lead mt-6">${esc(f.lead)}</p>
        <ol class="mt-10 space-y-3 border-t border-sand pt-8 text-sm text-stone">${x.process.steps.slice(0, 5).map((s, i) => `<li class="flex gap-4"><span class="text-wood" ${plex}>0${i + 1}</span>${esc(s)}</li>`).join("")}</ol>
        <div class="mt-8 border-t border-sand pt-6"><p class="label">${esc(FACTS[L].feesT)}</p>${feesList()}</div></div>`, "lg:col-span-4")}
      ${R(leadForm({ type, ref: q.get("ref") || "", abroad: q.get("from") === "abroad" }), "lg:col-span-7 lg:col-start-6", 120)}
    </div></section>`;
  }

  function contact(q) {
    const x = d(), c = x.contact;
    const kinds = ["visit", "consultation", "quote"];
    const kind = kinds.includes(q.get("kind")) ? q.get("kind") : "consultation";
    const cards = [
      ["✉", c.email, C.email, "mailto:" + C.email, true],
      ["⌖", L === "ar" ? "المعرض والشركة" : "Showroom & company", L === "ar" ? C.address_ar : C.address_en, C.maps_url, false, c.openMaps],
      ...(C.factory_address_ar ? [["⌂", L === "ar" ? "المصنع" : "Factory", L === "ar" ? C.factory_address_ar : C.factory_address_en, C.factory_maps_url, false, c.openMaps]] : []),
      ["◷", c.hours, L === "ar" ? C.hours_ar : C.hours_en, "", false],
    ];
    return `${pageHero(c.eyebrow, c.title, c.lead)}
    <section class="py-16 md:py-24"><div class="container-lux grid gap-16 lg:grid-cols-12">
      <div class="space-y-px lg:col-span-5">
        ${R(`<div class="bg-burgundy p-7 text-ivory transition-colors hover:bg-maroon"><ul>${phoneRows(true)}</ul></div>`)}
        ${cards.map(([ic, label, val, href, ltr, cta], i) => R(`<span class="mt-1 w-5 text-center text-wood">${ic}</span><div><p class="label">${esc(label)}</p>${href ? `<a href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} class="text-lg text-charcoal hover:text-maroon"${ltr ? ' dir="ltr"' : ""}>${esc(val)}</a>` : `<p class="text-lg text-charcoal">${esc(val)}</p>`}${cta ? `<br><a href="${esc(href)}" target="_blank" rel="noopener" class="link-underline mt-2 !text-xs">${esc(cta)}</a>` : ""}</div>`, "flex items-start gap-4 border-b border-sand/80 py-6", i * 60)).join("")}
        <div class="flex flex-wrap gap-6 pt-6 text-xs tracking-[0.2em] uppercase">${C.instagram ? `<a href="${esc(C.instagram)}" target="_blank" rel="noopener" class="hover:text-maroon">Instagram</a>` : ""}${C.facebook ? `<a href="${esc(C.facebook)}" target="_blank" rel="noopener" class="hover:text-maroon">Facebook</a>` : ""}${C.tiktok ? `<a href="${esc(C.tiktok)}" target="_blank" rel="noopener" class="hover:text-maroon">TikTok</a>` : ""}${C.youtube ? `<a href="${esc(C.youtube)}" target="_blank" rel="noopener" class="hover:text-maroon">YouTube</a>` : ""}</div>
      </div>
      ${R(`${eyebrow(c.quick, "mb-6")}<div class="mb-10 flex flex-wrap gap-2">${kinds.map((k) => `<a href="${go("contact?kind=" + k)}" data-noscroll class="chip${kind === k ? " chip-active" : ""}">${esc(c.kinds[k])}</a>`).join("")}</div>${leadForm({ compact: true, kind })}`, "lg:col-span-6 lg:col-start-7", 120)}
    </div></section>`;
  }

  function notFound() {
    return `<section class="flex min-h-[70vh] items-center pt-[76px]"><div class="container-lux text-center">${eyebrow("404", "mb-6")}<h1 class="h-section">الصفحة غير موجودة — Page not found</h1><a href="/" class="btn-dark mt-10">الرئيسية / Home</a></div></section>`;
  }

  // ───────── shell ─────────
  function header(path) {
    const n = d().nav;
    const isHome = path === "" ;
    const links = [["", n.home], ["about", n.about], ["difference", n.difference], ["collections", n.collections], ["prices", n.prices], ["projects", n.projects], ["factory", n.factory], ["reviews", rv().nav], ["abroad", ABROAD[L].eb], ["contact", n.contact]];
    const active = (h) => (h === "" ? isHome : path === h || path.startsWith(h + "/"));
    return `<header id="hdr" data-home="${isHome ? 1 : 0}" class="fixed inset-x-0 top-0 z-50 transition-all duration-700">
      <div class="container-lux flex h-[76px] items-center justify-between gap-6">
        <a href="/" class="shrink-0" aria-label="${esc(D[L].brand)}"><span class="logo-dark">${logo(false)}</span><span class="logo-light">${logo(true)}</span></a>
        <nav class="hidden items-center gap-7 xl:flex" aria-label="Main">${links.slice(1).filter(([h]) => h !== "abroad").map(([h, l]) => `<a href="${go(h)}" class="nav-link text-[13px] tracking-wide transition-colors${active(h) ? " is-active" : ""}">${esc(l)}</a>`).join("")}</nav>
        <div class="flex items-center gap-3">
          <a href="${(EN ? "" : "/en") + "/" + (path ? path + "/" : "")}" data-lang class="nav-link hidden text-[13px] sm:inline">${esc(n.language)}</a>
          <a href="${go("start")}" class="hdr-cta hidden sm:inline-flex !px-5 !py-2.5">${esc(n.start)}</a>
          <a href="tel:${esc(C.phone)}" class="nav-link p-2" aria-label="${L === "ar" ? "اتصل بينا" : "Call us"}"><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3.5h2.3l1.5 3.8-2 1.3a12.5 12.5 0 0 0 6.6 6.6l1.3-2 3.8 1.5v2.3a2.5 2.5 0 0 1-2.7 2.5C11.6 19.9 5.1 13.4 4.1 6.2A2.5 2.5 0 0 1 6.6 3.5Z"/></svg></a>
          <button type="button" data-menu class="nav-link p-2 xl:hidden" aria-label="${esc(n.menu)}" aria-expanded="false"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
        </div>
      </div>
      <div id="mmenu" class="invisible fixed inset-x-0 top-[76px] bottom-0 bg-ivory opacity-0 transition-all duration-500 xl:hidden">
        <nav class="container-lux flex h-full flex-col justify-between overflow-y-auto py-8" aria-label="Mobile">
          <ul class="space-y-1">${links.map(([h, l]) => `<li><a href="${go(h)}" class="font-display block border-b border-sand/60 py-3.5 text-2xl ${active(h) ? "text-maroon" : "text-charcoal"}">${esc(l)}</a></li>`).join("")}</ul>
          <div class="flex items-center justify-between gap-4 pt-6"><a href="${go("start")}" class="btn-primary flex-1">${esc(n.start)}</a><a href="${(EN ? "" : "/en") + "/" + (path ? path + "/" : "")}" data-lang class="btn-ghost">${esc(n.language)}</a></div>
        </nav>
      </div>
    </header>`;
  }

  function footer() {
    const x = d(), n = x.nav;
    const links = [["about", n.about], ["difference", n.difference], ["collections", n.collections], ["prices", n.prices], ["projects", n.projects], ["factory", n.factory], ["reviews", rv().nav], ["faq", n.faq], ["abroad", ABROAD[L].eb], ["contact", n.contact]];
    return `<footer class="bg-burgundy-deep text-white">
      <div class="container-lux grid gap-12 py-20 md:grid-cols-12">
        <div class="md:col-span-5">${logo(true, true)}<p class="mt-4 text-sm text-white/80"><bdi>Crafted to Fit Your Life.</bdi> — متصمم على مقاس حياتك</p><p class="mt-6 max-w-md text-sm leading-7 text-white/70">${esc(x.footer.message)}</p>
          <p class="mt-8 font-display text-lg text-ivory/90"><bdi>${esc(x.tagline)}</bdi></p><p class="mt-1 text-xs tracking-[0.25em] text-wood uppercase"><bdi>Premium Quality. Factory-Direct Value.</bdi></p></div>
        <div class="md:col-span-3">${eyebrow(x.footer.explore, "mb-6 text-white/60")}<ul class="grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">${links.map(([h, l]) => `<li><a href="${go(h)}" class="text-white/80 transition-colors hover:text-ivory">${esc(l)}</a></li>`).join("")}</ul></div>
        <div class="md:col-span-4">${eyebrow(x.footer.contact, "mb-6 text-white/60")}
          <ul class="space-y-3 text-sm">
            ${phoneRows(true)}
            <li><a href="mailto:${esc(C.email)}" class="text-white/80 hover:text-ivory">${esc(C.email)}</a></li>
            <li class="text-white/80"><a href="${esc(C.maps_url)}" target="_blank" rel="noopener" class="hover:text-ivory"><span class="text-white/50">${L === "ar" ? "المعرض والشركة: " : "Showroom & company: "}</span>${esc(L === "ar" ? C.address_ar : C.address_en)}</a></li>
            ${C.factory_address_ar ? `<li class="text-white/80"><a href="${esc(C.factory_maps_url)}" target="_blank" rel="noopener" class="hover:text-ivory"><span class="text-white/50">${L === "ar" ? "المصنع: " : "Factory: "}</span>${esc(L === "ar" ? C.factory_address_ar : C.factory_address_en)}</a></li>` : ""}<li class="text-white/60">${esc(L === "ar" ? C.hours_ar : C.hours_en)}</li>
          </ul>
          <div class="mt-6 flex flex-wrap gap-5 text-xs tracking-[0.2em] uppercase">${C.instagram ? `<a href="${esc(C.instagram)}" target="_blank" rel="noopener" class="hover:text-ivory">Instagram</a>` : ""}${C.facebook ? `<a href="${esc(C.facebook)}" target="_blank" rel="noopener" class="hover:text-ivory">Facebook</a>` : ""}${C.tiktok ? `<a href="${esc(C.tiktok)}" target="_blank" rel="noopener" class="hover:text-ivory">TikTok</a>` : ""}${C.youtube ? `<a href="${esc(C.youtube)}" target="_blank" rel="noopener" class="hover:text-ivory">YouTube</a>` : ""}</div>
        </div>
      </div>
      <div class="border-t border-ivory/10"><div class="container-lux flex flex-col justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row"><span>${esc(x.footer.group)}</span><span>© ${new Date().getFullYear()} <bdi>Abdelrahman Bakr Furniture</bdi> — ${esc(x.footer.rights)}</span></div></div>
    </footer>
    <a href="${wa(x.contact.waDefault)}" target="_blank" rel="noopener" data-track="whatsapp_click" class="group fixed bottom-5 z-40 flex h-14 items-center gap-3 rounded-full bg-maroon ps-4 pe-4 text-ivory shadow-[0_12px_40px_-12px_rgba(107,30,46,0.6)] transition-all duration-500 hover:bg-black sm:bottom-8 [inset-inline-end:1.25rem] sm:[inset-inline-end:2rem]" aria-label="${esc(x.common.whatsapp)}">${WA_ICON.replace("h-5 w-5", "h-6 w-6")}<span class="hidden max-w-0 overflow-hidden text-sm whitespace-nowrap transition-all duration-500 group-hover:max-w-48 sm:inline">${esc(x.common.whatsapp)}</span></a>`;
  }

  const TITLES = { "": null, about: "about.title", difference: "nav.difference", collections: "collections.title", projects: "projects.title", factory: "nav.factory", faq: "faq.title", contact: "contact.title", start: "form.title" };

  // ───────── router ─────────
  function render() {
    const raw = location.pathname.replace(/^\/+/, "").replace(/index\.html$/, "");
    EN = /^en(\/|$)/.test(raw);
    L = EN ? "en" : "ar";
    const pathPart = EN ? raw.replace(/^en\/?/, "") : raw, qs = location.search.slice(1);
    const path = decodeURIComponent(pathPart.replace(/\/$/, ""));
    const q = new URLSearchParams(qs || "");
    const seg = path.split("/");
    let body;
    switch (seg[0]) {
      case "": body = home(); break;
      case "about": body = about(); break;
      case "difference": body = difference(); break;
      case "collections": body = seg[1] ? collection(seg[1]) : collections(); break;
      case "prices": body = prices(); break;
      case "projects": body = seg[1] ? project(seg[1]) : projects(q); break;
      case "factory": body = factory(); break;
      case "faq": body = faq(); break;
      case "abroad": body = abroad(); break;
      case "reviews": body = reviews(); break;
      case "contact": body = contact(q); break;
      case "start": body = start(q); break;
      default: body = notFound();
    }
    document.documentElement.lang = L;
    document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
    app.innerHTML = header(path) + `<main id="main">${body}</main>` + footer();
    if (seg[0] === "" && HOME_EXTRA) document.getElementById("main").appendChild(HOME_EXTRA);
    // title
    let t = "";
    if (seg[0] === "projects" && seg[1]) { const p = PROJECTS.find((x) => x.slug === seg[1]); t = p ? tr(p, "title") : ""; }
    else if (seg[0] === "collections" && seg[1]) { const c = CATS.find((x) => x.slug === seg[1]); t = c ? tr(c, "name") : ""; }
    else if (seg[0] === "reviews") t = rv().title;
    else if (TITLES[seg[0]]) t = TITLES[seg[0]].split(".").reduce((o, k) => o[k], d());
    const sk = seg[0] === "collections" && seg[1] ? "c:" + seg[1] : seg[0] === "projects" && seg[1] ? "p:" + seg[1] : seg[0];
    const s = SEO[sk];
    document.title = s ? (L === "en" ? s.te : s.t) : (t ? t + " | " : "") + (L === "ar" ? "عبدالرحمن بكر فرنيتشر" : "Abdelrahman Bakr Furniture");
    const md = document.querySelector('meta[name="description"]'); if (md && s) md.setAttribute("content", L === "en" ? s.de : s.d);
    bind();
    if (seg[0] === "projects" && seg[1]) track("project_view", { project: seg[1] });
  }

  let lastPath = null;
  function onRoute() {
    if (/^#\//.test(location.hash)) { history.replaceState(null, "", go(location.hash.slice(2))); }
    const p = location.pathname;
    let keepScroll = false;
    try { keepScroll = sessionStorage.getItem("abf-noscroll") === "1"; sessionStorage.removeItem("abf-noscroll"); } catch (e) {}
    const y = window.scrollY;
    render();
    if (keepScroll && p === lastPath) window.scrollTo(0, y);
    else window.scrollTo(0, 0);
    lastPath = p;
  }

  // ───────── behaviour ─────────
  function heroSlider() {
    clearInterval(window.__heroT);
    const slides = [...document.querySelectorAll(".hero-slide")], dots = [...document.querySelectorAll(".hero-dot")];
    if (slides.length < 2) return;
    let i = 0;
    const show = (n) => { i = (n + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle("is-active", k === i)); dots.forEach((d, k) => d.classList.toggle("is-active", k === i)); };
    const start = () => { clearInterval(window.__heroT); window.__heroT = setInterval(() => { if (!document.querySelector(".hero-slide")) return clearInterval(window.__heroT); show(i + 1); }, 5000); };
    dots.forEach((d) => d.addEventListener("click", () => { show(+d.dataset.slide); start(); }));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) start();
  }
  function bind() {
    heroSlider();
    if (document.getElementById("quiz") || document.querySelector(".hgal")) homeFx(); else if (window.__homeOff) { window.__homeOff(); window.__homeOff = null; }
    if (!document.getElementById("sprog")) { const b = document.createElement("div"); b.id = "sprog"; document.body.appendChild(b); window.addEventListener("scroll", () => { const m = document.documentElement.scrollHeight - innerHeight; b.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; }, { passive: true }); }
    const hdr = document.getElementById("hdr");
    const menu = document.getElementById("mmenu");
    const setHdr = () => {
      const open = menu.classList.contains("is-open");
      const overlay = hdr.dataset.home === "1" && window.scrollY < 40 && !open;
      hdr.classList.toggle("is-overlay", overlay);
    };
    setHdr();
    window.onscroll = setHdr;
    document.querySelectorAll("[data-menu]").forEach((b) => b.addEventListener("click", () => {
      const open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      menu.classList.toggle("invisible", !open); menu.classList.toggle("opacity-0", !open);
      document.body.style.overflow = open ? "hidden" : "";
      b.setAttribute("aria-expanded", String(open));
      setHdr();
    }));
    document.body.style.overflow = "";
    document.querySelectorAll("[data-noscroll]").forEach((a) => a.addEventListener("click", () => { try { sessionStorage.setItem("abf-noscroll", "1"); } catch (e) {} }));
    document.querySelectorAll("[data-track]").forEach((a) => a.addEventListener("click", () => track(a.dataset.track, { source: location.pathname })));

    // reveal
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    // share
    document.querySelectorAll("[data-share]").forEach((b) => b.addEventListener("click", async () => {
      const url = b.dataset.share;
      try { if (navigator.share) await navigator.share({ title: b.dataset.title, url }); else { await navigator.clipboard.writeText(url); b.querySelector("span").textContent = d().projects.copied; } } catch (e) {}
    }));

    // lightbox
    document.querySelectorAll("[data-lightbox]").forEach((b) => b.addEventListener("click", () => openLightbox(JSON.parse(b.dataset.lightbox), +b.dataset.index)));

    // chips
    document.querySelectorAll("[data-single] .chip").forEach((c) => c.addEventListener("click", () => { c.parentElement.querySelectorAll(".chip").forEach((x) => x.classList.remove("chip-active")); c.classList.add("chip-active"); }));
    document.querySelectorAll("[data-multi] .chip").forEach((c) => c.addEventListener("click", () => c.classList.toggle("chip-active")));

    // form → WhatsApp
    const form = document.getElementById("lead-form");
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = d().form, fd = new FormData(form), err = form.querySelector("[data-error]");
      const name = String(fd.get("name") || "").trim();
      const phone = String(fd.get("phone") || "").replace(/[٠-٩]/g, (x) => "٠١٢٣٤٥٦٧٨٩".indexOf(x)).replace(/[۰-۹]/g, (x) => "۰۱۲۳۴۵۶۷۸۹".indexOf(x)).replace(/[^\d+]/g, "");
      err.classList.add("hidden");
      if (name.length < 2) { err.textContent = f.name + ": " + f.required; err.classList.remove("hidden"); return; }
      if (!/^(\+|00)?\d{8,15}$/.test(phone)) { err.textContent = f.invalidPhone; err.classList.remove("hidden"); return; }
      const get = (k) => String(fd.get(k) || "").trim();
      const single = form.querySelector("[data-single] .chip-active");
      const types = [...form.querySelectorAll("[data-multi] .chip-active")].map((c) => c.dataset.val);
      const kind = form.dataset.kind;
      const lines = [
        L === "ar" ? `طلب جديد من الموقع — ${kind === "project" ? f.title : d().contact.kinds[kind] || ""}` : `New website request — ${kind === "project" ? f.title : d().contact.kinds[kind] || ""}`,
        `${f.name}: ${name}`, `${f.phone}: ${phone}`,
        get("location") && `${f.location}: ${get("location")}`,
        get("country") && `${L === "ar" ? "مقيم في" : "Lives in"}: ${get("country")}`,
        single && `${f.scope}: ${single.dataset.val}`,
        types.length && `${f.types}: ${types.join("، ")}`,
        get("style") && `${f.style}: ${get("style")}`,
        get("budget") && `${f.budget}: ${get("budget")}`,
        get("dimensions") && `${f.dimensions}: ${get("dimensions")}`,
        get("notes") && `${f.notes}: ${get("notes")}`,
        form.dataset.ref && `${L === "ar" ? "المشروع" : "Project"}: ${location.origin}/projects/${form.dataset.ref}/`,
      ].filter(Boolean);
      track("lead_submit", { kind });
      waHit();
      window.open(wa(lines.join("\n")), "_blank", "noopener");
      form.outerHTML = `<div class="border border-sand bg-ivory p-10 text-center"><span class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-maroon text-2xl text-ivory">✓</span><h3 class="font-display mt-6 text-3xl text-charcoal">${esc(L === "ar" ? "تم تجهيز طلبك على واتساب" : "Your request is ready on WhatsApp")}</h3><p class="lead mx-auto mt-3 max-w-md">${esc(L === "ar" ? "اضغط إرسال في واتساب، وأرفق الصور أو الـ Layout في نفس المحادثة." : "Press send in WhatsApp and attach any images or layout in the same chat.")}</p><a href="${wa(lines.join("\n"))}" target="_blank" rel="noopener" class="btn-dark mt-8">${WA_ICON} ${esc(f.continueWa)}</a></div>`;
    });
  }

  function openLightbox(items, idx) {
    const box = document.createElement("div");
    box.className = "fixed inset-0 z-[70] flex items-center justify-center bg-burgundy-deep/96";
    box.setAttribute("role", "dialog");
    const draw = () => {
      const u = items[idx];
      box.innerHTML = `<button data-x class="absolute top-5 p-2 text-3xl text-ivory [inset-inline-end:1.25rem]" aria-label="Close">×</button>
        <button data-p class="absolute p-3 text-4xl text-ivory/80 hover:text-ivory [inset-inline-start:0.5rem] sm:[inset-inline-start:1.5rem]" aria-label="Previous">‹</button>
        <figure class="relative h-[80vh] w-[88vw] max-w-6xl">${isVid(u) ? `<video src="${esc(u)}" controls autoplay class="h-full w-full object-contain"></video>` : `<img src="${esc(u)}" alt="" class="h-full w-full object-contain">`}
        <figcaption class="absolute -bottom-9 inset-x-0 text-center text-sm text-white/60" ${plex}>${idx + 1} / ${items.length}</figcaption></figure>
        <button data-n class="absolute p-3 text-4xl text-ivory/80 hover:text-ivory [inset-inline-end:0.5rem] sm:[inset-inline-end:1.5rem]" aria-label="Next">›</button>`;
    };
    const step = (n) => { idx = (idx + n + items.length) % items.length; draw(); };
    const close = () => { box.remove(); document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
    const rtl = () => document.documentElement.dir === "rtl";
    const key = (e) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(rtl() ? -1 : 1); if (e.key === "ArrowLeft") step(rtl() ? 1 : -1); };
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-x]") || e.target === box) return close();
      if (e.target.closest("[data-p]")) return step(rtl() ? 1 : -1);
      if (e.target.closest("[data-n]")) return step(rtl() ? -1 : 1);
    });
    draw(); document.body.appendChild(box); document.body.style.overflow = "hidden"; window.addEventListener("keydown", key);
  }

  // ───────── analytics (after consent) ─────────
  function track(event, params) {
    window.dataLayer && window.dataLayer.push(Object.assign({ event }, params || {}));
    if (window.fbq) { if (event === "lead_submit") fbq("track", "Lead"); if (event === "whatsapp_click") fbq("track", "Contact"); if (event === "project_view") fbq("track", "ViewContent"); }
    if (window.ttq) { if (event === "lead_submit") ttq.track("SubmitForm"); if (event === "whatsapp_click") ttq.track("Contact"); }
  }
  function loadTracking() {
    window.dataLayer = window.dataLayer || [];
    const add = (src) => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); };
    if (CONFIG.gtmId) { window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" }); add("https://www.googletagmanager.com/gtm.js?id=" + CONFIG.gtmId); }
    if (CONFIG.metaPixelId) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", CONFIG.metaPixelId); fbq("track", "PageView");
    }
    if (CONFIG.tiktokPixelId) {
      !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"]; ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.load = function (e) { var o = d.createElement("script"); o.async = !0; o.src = "https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=" + e + "&lib=" + t; var a = d.getElementsByTagName("script")[0]; a.parentNode.insertBefore(o, a); }; ttq.load(CONFIG.tiktokPixelId); ttq.page(); }(window, document, "ttq");
    }
  }
  function consent() {
    if (!(CONFIG.gtmId || CONFIG.metaPixelId || CONFIG.tiktokPixelId)) return;
    let v = null; try { v = localStorage.getItem("abf-consent"); } catch (e) {}
    if (v === "granted") return loadTracking();
    if (v === "denied") return;
    const bar = document.createElement("div");
    bar.className = "fixed inset-x-0 bottom-0 z-50 border-t border-sand bg-ivory/95 backdrop-blur";
    bar.innerHTML = `<div class="container-lux flex flex-col items-start justify-between gap-4 py-4 sm:flex-row sm:items-center"><p class="text-sm text-ink">${esc(d().consent.text)}</p><div class="flex gap-3"><button data-c="denied" class="btn-ghost !py-2">${esc(d().consent.decline)}</button><button data-c="granted" class="btn-dark !py-2">${esc(d().consent.accept)}</button></div></div>`;
    bar.addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (!b) return; try { localStorage.setItem("abf-consent", b.dataset.c); } catch (x) {} bar.remove(); if (b.dataset.c === "granted") loadTracking(); });
    document.body.appendChild(bar);
  }

  document.addEventListener("play", (e) => {
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    const w = v.closest(".fv-wrap");
    if (w) w.classList.add("is-playing");
  }, true);
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-fv-play]");
    if (!b) return;
    const w = b.closest(".fv-wrap"), v = w && w.querySelector("video");
    if (!v) return;
    e.preventDefault();
    v.controls = true;
    w.classList.add("is-playing");
    const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
  });
  window.addEventListener("popstate", onRoute);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
    const href = a.getAttribute("href");
    if (!href.startsWith("/") || href.startsWith("//") || /\.(webp|jpe?g|png|pdf|mp4|xml|txt|apk)$/i.test(href.split("?")[0])) return;
    if (href.startsWith("/katining")) return;
    e.preventDefault();
    if (href !== location.pathname + location.search) history.pushState(null, "", href);
    onRoute();
  });
  onRoute();
  consent();
})();
