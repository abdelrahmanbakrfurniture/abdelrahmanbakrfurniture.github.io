/* محرك الحساب: من المقاسات الخارجية إلى قائمة قطع التصنيع */
(function (global) {
  'use strict';

  var EPS = 1e-6;
  function r1(x) { return Math.round(x * 10) / 10; }
  function edgeLen(e, w, h) {
    if (!e) return 0;
    return ((e.front || 0) + (e.back || 0)) * w + ((e.left || 0) + (e.right || 0)) * h;
  }
  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0];
  }

  var TYPES_BY_ID = {};
  (global.KAT_DATA ? global.KAT_DATA.TYPES : []).forEach(function (t) { TYPES_BY_ID[t.id] = t; });

  function typeSpec(id) { return TYPES_BY_ID[id] || TYPES_BY_ID.custom; }

  /* ---------------- التحقق ---------------- */

  function validate(u) {
    var errs = [], warns = [];
    var W = num(u.w), H = num(u.h), D = num(u.d);
    if (!(W > 0) || !(H > 0) || !(D > 0)) errs.push({ ar: 'لازم تدخل العرض والارتفاع والعمق.', en: 'Width, height and depth are required.' });
    if (W && (W < 150 || W > 6000)) errs.push({ ar: 'العرض لازم يكون بين 15 و600 سم.', en: 'Width must be between 150 and 6000 mm.' });
    if (H && (H < 150 || H > 3000)) errs.push({ ar: 'الارتفاع لازم يكون بين 15 و300 سم.', en: 'Height must be between 150 and 3000 mm.' });
    if (D && (D < 80 || D > 1200)) errs.push({ ar: 'العمق لازم يكون بين 8 و120 سم.', en: 'Depth must be between 80 and 1200 mm.' });
    if (!(Math.round(num(u.count)) >= 1)) errs.push({ ar: 'عدد الوحدات لازم 1 على الأقل.', en: 'Repeat count must be at least 1.' });
    return { errors: errs, warnings: warns };
  }

  /* ---------------- حساب القطع ---------------- */

  function buildUnitParts(u, ctx) {
    var mats = ctx.materials, st = ctx.settings;
    var spec = typeSpec(u.type);
    var body = byId(mats, u.bodyMat), back = byId(mats, u.backMat), door = byId(mats, u.doorMat || u.bodyMat);
    var t = num(body.thickness), bt = num(back.thickness);
    var W = num(u.w), H = num(u.h), D = num(u.d);
    var gap = num(u.doorGap != null ? u.doorGap : st.doorGap);
    var dgap = num(u.drawerGap != null ? u.drawerGap : st.drawerGap);
    var edgeBody = u.edgeBody || 'edge-pvc1', edgeDoor = u.edgeDoor || edgeBody;
    var grainOn = (u.grain !== 'free');
    var assembly = u.assembly || 'sidesFull';
    var backMode = u.backMode || 'inset';
    var plinthH = spec.plinth ? num(st.plinthH) : 0;
    var railW = spec.rails ? num(st.railW) : 0;

    var parts = [], warns = [], errs = [];
    var seq = 0;
    var codePrefix = (u.code || 'U');

    function add(nameAr, nameEn, w, h, qty, mat, grainLocked, edge, kind) {
      if (!(qty > 0) || w <= EPS || h <= EPS) return;
      if (!mat.grain) grainLocked = false; // خامة من غير عرق: القطعة تتقلب عادي
      var e = edge || {};
      var elen = edgeLen(e, w, h);
      parts.push({
        code: codePrefix + '-' + String(++seq).padStart(2, '0'),
        nameAr: nameAr, nameEn: nameEn,
        w: r1(w), h: r1(h), qty: Math.round(qty),
        mat: mat.id, grainLocked: !!grainLocked,
        edge: e, edgeLen: r1(elen), edgeId: elen > 0 ? (kind === 'door' ? edgeDoor : edgeBody) : null,
        kind: kind || 'body'
      });
    }

    var v = validate(u);
    errs = errs.concat(v.errors);
    if (errs.length) return { parts: [], errors: errs, warnings: warns, layout: null };

    var innerW = W - 2 * t;
    var plinth = plinthH;
    var frontH = H - plinth;
    var topT = (assembly === 'topBottomFull') ? 0 : t;
    var innerH = H - 2 * t;
    if (spec.rails) innerH = H - plinth - t; // من القاعدة السفلية للسقف

    if (innerW < 50) errs.push({ ar: 'العرض أصغر من سمك الجانبين.', en: 'Width is smaller than the two sides.' });
    if (frontH < 100) errs.push({ ar: 'الارتفاع أقل من ارتفاع القاعدة.', en: 'Height is below the plinth height.' });

    // الأقسام
    var compsIn = (u.comps && u.comps.length) ? u.comps : [{ shelves: num(u.shelves), drawers: num(u.drawers), doors: num(u.doors) }];
    var nC = compsIn.length;
    var divs = nC - 1;
    var avail = innerW - divs * t;
    if (avail < 100) errs.push({ ar: 'عدد الفواصل أكبر من اللازم لهذا العرض.', en: 'Too many dividers for this width.' });
    if (errs.length) return { parts: [], errors: errs, warnings: warns, layout: null };

    var widths = [];
    var sumW = 0;
    var custom = (u.compWidths && u.compWidths.length === nC);
    for (var i = 0; i < nC; i++) { var cw = custom ? num(u.compWidths[i]) : 1; widths.push(cw); sumW += cw; }
    var compW = [], acc = 0;
    for (var j = 0; j < nC; j++) {
      var wj = custom ? widths[j] * (avail / sumW) : avail / nC;
      compW.push(wj);
      acc += wj;
    }

    var shelfD = D - (backMode === 'overlay' ? 0 : bt + 1) - num(st.shelfSetback);
    var backInsetW = innerW;
    var backInsetH = spec.rails ? (H - plinth - t) : (H - 2 * t);

    /* --- الجسم --- */
    if (assembly === 'topBottomFull') {
      add('سقف', 'Top', W, D, 1, body, grainOn, { front: 1 });
      if (!u.noBottom) add('قاعدة', 'Bottom', W, D, 1, body, grainOn, { front: 1 });
      add('جانب', 'Side', H - 2 * t, D, 2, body, grainOn, { front: 1 });
      add('فاصل رأسي', 'Divider', H - 2 * t, D, divs, body, grainOn, { front: 1 });
    } else {
      add('جانب', 'Side', H, D, 2, body, grainOn, { front: 1 });
      if (spec.rails) {
        add('قاعدة سفلية', 'Bottom panel', innerW, D, 1, body, false, { front: 1 });
        add('عارضة علوية', 'Top rail', innerW, railW, 2, body, false, null);
        add('فاصل رأسي', 'Divider', H - plinth - t, D, divs, body, grainOn, { front: 1 });
      } else {
        add('سقف', 'Top', innerW, D, 1, body, false, { front: 1 });
        if (!u.noBottom) add('قاعدة', 'Bottom', innerW, D, 1, body, false, { front: 1 });
        add('فاصل رأسي', 'Divider', H - 2 * t, D, divs, body, grainOn, { front: 1 });
      }
    }

    // وزرة
    if (plinthH > 0) add('وزرة', 'Plinth', W, plinthH, 1, body, false, null);

    // الظهر (بيتقسم شرايح لو أعرض من اللوح)
    var buw = num(back.sheetW) - 2 * num(back.trim), buh = num(back.sheetH) - 2 * num(back.trim);
    function addBack(w, h) {
      var fits = (w <= buw + EPS && h <= buh + EPS) || (h <= buw + EPS && w <= buh + EPS);
      if (fits) { add('ظهر', 'Back', w, h, 1, back, false, null); return; }
      var strips = Math.ceil(w / buh);
      if (strips < 2) { add('ظهر', 'Back', w, h, 1, back, false, null); return; }
      var sw = w / strips;
      for (var i = 0; i < strips; i++) add('ظهر ' + (i + 1) + '/' + strips, 'Back ' + (i + 1) + '/' + strips, sw, h, 1, back, false, null);
    }
    if (backMode === 'overlay') addBack(W, H); else addBack(backInsetW, backInsetH);

    // الأرفف + الدرج + الضلف لكل قسم
    var layoutComps = [];
    var x = t;
    for (var c = 0; c < nC; c++) {
      var comp = compsIn[c] || {};
      var sh = Math.max(0, Math.round(num(comp.shelves)));
      var dr = Math.max(0, Math.round(num(comp.drawers)));
      var dlist = (comp.drawerList && comp.drawerList.length) ? comp.drawerList : null;
      var dor = Math.max(0, Math.round(num(comp.doors)));
      add('رف', 'Shelf', compW[c], shelfD, sh, body, grainOn, { front: 1 });
      if (sh > 0 && num(st.stiffenOver) > 0 && compW[c] > num(st.stiffenOver)) {
        add('تدعيم رف', 'Shelf stiffener', compW[c], 80, sh, body, false, null);
      }
      // الضلف
      var frontW = W * compW[c] / (innerW || 1);
      if (dor > 0 && dr === 0) {
        if (u.doorType === 'sliding') {
          var sdW = frontW / dor + 25;
          add('ضلفة جرار', 'Sliding door', frontH - 2 * gap - 40, sdW, dor, door, false, { front: 1, back: 1, left: 1, right: 1 }, 'door');
        } else {
          var dW = (frontW - (dor + 1) * gap) / dor;
          var dH = frontH - 2 * gap;
          add('ضلفة', 'Door', dH, dW, dor, door, grainOn, { front: 1, back: 1, left: 1, right: 1 }, 'door');
        }
      }
      // الأدراج
      var fhs = [];
      if (dr > 0) {
        var boxW = compW[c] - 2 * num(st.slideClear);
        var space = frontH - (dr + 1) * dgap;
        var fixedH = 0, autos = 0, di, hh;
        for (di = 0; di < dr; di++) {
          hh = (dlist && dlist[di]) ? num(dlist[di].h) : 0;
          if (hh > 0) fixedH += hh; else autos++;
        }
        var autoH = autos ? (space - fixedH) / autos : 0;
        if (autos && autoH <= 0) {
          warns.push({ ar: 'الأدراج: المقاسات المدخلة أكبر من مساحة القسم.', en: 'Drawers: the entered heights exceed the compartment space.', block: true });
        }
        for (di = 0; di < dr; di++) {
          hh = (dlist && dlist[di] && num(dlist[di].h) > 0) ? num(dlist[di].h) : Math.max(0, autoH);
          fhs.push(r1(hh));
        }
        if (!autos) {
          var sumF = fhs.reduce(function (a, b) { return a + b; }, 0);
          if (Math.abs(space - sumF) > 0.6) {
            var dfr = r1(sumF - space);
            warns.push({
              ar: 'الأدراج: مجموع الارتفاعات ' + r1(sumF) + ' مم، والمساحة المتاحة ' + r1(space) + ' مم — فرق ' + r1(Math.abs(dfr)) + ' مم ' + (dfr > 0 ? '(زيادة، مش هيدخل)' : '(فاضي)'),
              en: 'Drawers: heights differ from the opening by ' + r1(Math.abs(dfr)) + ' mm.',
              block: true
            });
          }
        }
        // بنجمع قطع الأدراج المتشابهة في سطر واحد
        var drMap = {};
        var dadd = function (ar, en, pw, ph, qty, mat2, grain2, edge2, kind2) {
          if (!(qty > 0) || pw <= EPS || ph <= EPS) return;
          var k = ar + '|' + r1(pw) + '|' + r1(ph) + '|' + mat2.id;
          var o = drMap[k];
          if (!o) { o = drMap[k] = { ar: ar, en: en, w: pw, h: ph, qty: 0, mat: mat2, grain: grain2, edge: edge2, kind: kind2 }; }
          o.qty += qty;
        };
        for (di = 0; di < dr; di++) {
          var fh = fhs[di];
          if (!(fh > 0)) continue;
          var dd = (dlist && dlist[di] && num(dlist[di].d) > 0) ? Math.min(num(dlist[di].d), D) : Math.max(150, D - num(st.drawerDepthCut));
          var boxH = Math.min(num(st.drawerBoxH), Math.max(80, fh - 40));
          dadd('وش درج', 'Drawer front', fh, frontW - gap, 1, door, grainOn, { front: 1, back: 1, left: 1, right: 1 }, 'door');
          dadd('جانب درج', 'Drawer side', dd, boxH, 2, body, false, null, 'body');
          dadd('مقدمة/خلف درج', 'Drawer front/back', boxW - 2 * t, boxH, 2, body, false, null, 'body');
          dadd('قاع درج', 'Drawer bottom', boxW, dd, 1, back, false, null, 'body');
        }
        Object.keys(drMap).forEach(function (k) {
          var o = drMap[k];
          add(o.ar, o.en, o.w, o.h, o.qty, o.mat, o.grain, o.edge, o.kind);
        });
      }
      layoutComps.push({ x: x, w: compW[c], shelves: sh, drawers: dr, doors: dor, frontW: frontW, fhs: fhs, dgap: dgap, gap: gap });
      x += compW[c] + t;
    }

    // تحذيرات
    var usableW = num(body.sheetW) - 2 * num(body.trim), usableH = num(body.sheetH) - 2 * num(body.trim);
    parts.forEach(function (p) {
      var m = byId(mats, p.mat);
      var uw = num(m.sheetW) - 2 * num(m.trim), uh = num(m.sheetH) - 2 * num(m.trim);
      // اتجاه عرق اللوح: العرق بيجري على الطول (عرض اللوح) أو على العرض (ارتفاع اللوح)
      var gd = (m.grainDir || 'length');
      var ga = gd === 'width' ? uh : uw;   // المحور اللي فيه العرق
      var ca = gd === 'width' ? uw : uh;   // المحور العمودي
      var fits = p.grainLocked ? (p.w <= ga && p.h <= ca) : ((p.w <= ga && p.h <= ca) || (p.h <= ga && p.w <= ca));
      if (!fits) warns.push({ ar: 'القطعة ' + p.nameAr + ' ' + p.w + '×' + p.h + ' أكبر من اللوح — محتاج لوح أكبر أو تقسيم معتمد أو تعديل الوحدة.', en: p.nameEn + ' ' + p.w + '×' + p.h + ' exceeds the board - needs a bigger board, an approved split, or a redesigned unit.', block: true });
    });

    var doorLeaves = [], drawerDepths = [], shelfTotal = 0;
    parts.forEach(function (p) {
      if (p.kind === 'door' && /ضلفة|Door/.test(p.nameAr + p.nameEn) && !/وش درج|Drawer/.test(p.nameAr + p.nameEn)) {
        for (var q = 0; q < p.qty; q++) doorLeaves.push(p.w);
      }
      if (/وش درج/.test(p.nameAr)) { /* الدرج بيتحسب من الجوانب */ }
      if (/^رف/.test(p.nameAr)) shelfTotal += p.qty;
    });
    var drawerFronts = 0;
    compsIn.forEach(function (c) {
      var dl = (c.drawerList && c.drawerList.length) ? c.drawerList : null;
      var dr = Math.max(0, Math.round(num(c.drawers)));
      drawerFronts += dr;
      for (var i = 0; i < dr; i++) {
        var ddi = (dl && dl[i] && num(dl[i].d) > 0) ? Math.min(num(dl[i].d), D) : Math.max(150, D - num(st.drawerDepthCut));
        drawerDepths.push(ddi);
      }
    });
    var metrics = {
      doorLeaves: doorLeaves, drawerDepths: drawerDepths, shelves: shelfTotal,
      comps: nC, doors: doorLeaves.length, drawers: drawerDepths.length, drawerFronts: drawerFronts,
      W: W, H: H, D: D, plinthH: plinthH
    };

    var layout = {
      type: u.type, W: W, H: H, D: D, t: t,
      plinthH: plinthH, railW: railW, frontH: frontH,
      comps: layoutComps, dividers: divs,
      doorType: u.doorType || 'hinged',
      backMode: backMode, assembly: assembly
    };

    return { parts: parts, errors: [], warnings: warns, layout: layout, metrics: metrics };
  }

  global.KAT_ENGINE = { buildUnitParts: buildUnitParts, validate: validate, typeSpec: typeSpec, byId: byId, edgeLen: edgeLen };
})(typeof window !== 'undefined' ? window : globalThis);
