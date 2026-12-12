/* محسّن التقطيع ثنائي الأبعاد: عدة استراتيجيات واختيار الأفضل القابل للتنفيذ */
(function (global) {
  'use strict';

  var EPS = 1e-6;

  /* ---------- أدوات ---------- */

  function Bin(w, h, isOffcut, matId) {
    this.w = w; this.h = h;
    this.free = [{ x: 0, y: 0, w: w, h: h }];
    this.items = [];
    this.isOffcut = !!isOffcut;
    this.matId = matId;
  }

  function findBest(bin, w, h, allowRot) {
    var best = null;
    for (var i = 0; i < bin.free.length; i++) {
      var fr = bin.free[i];
      var tries = (allowRot && Math.abs(w - h) > EPS) ? [[w, h, false], [h, w, true]] : [[w, h, false]];
      for (var k = 0; k < tries.length; k++) {
        var ww = tries[k][0], hh = tries[k][1];
        if (ww <= fr.w + EPS && hh <= fr.h + EPS) {
          var lw = fr.w - ww, lh = fr.h - hh;
          var ss = Math.min(lw, lh), ls = Math.max(lw, lh);
          if (!best || ss < best.ss - EPS || (Math.abs(ss - best.ss) < EPS && ls < best.ls - EPS)) {
            best = { x: fr.x, y: fr.y, w: ww, h: hh, rot: tries[k][2], ss: ss, ls: ls, fi: i };
          }
        }
      }
    }
    return best;
  }

  // MaxRects: تقسيم كل المستطيلات الحرة المتقاطعة
  function placeMaxRects(bin, p) {
    var rect = { x: p.x, y: p.y, w: p.w, h: p.h };
    var out = [];
    for (var i = 0; i < bin.free.length; i++) {
      var fr = bin.free[i];
      if (rect.x >= fr.x + fr.w - EPS || rect.x + rect.w <= fr.x + EPS ||
          rect.y >= fr.y + fr.h - EPS || rect.y + rect.h <= fr.y + EPS) { out.push(fr); continue; }
      if (rect.x > fr.x + EPS) out.push({ x: fr.x, y: fr.y, w: rect.x - fr.x, h: fr.h });
      if (rect.x + rect.w < fr.x + fr.w - EPS) out.push({ x: rect.x + rect.w, y: fr.y, w: fr.x + fr.w - (rect.x + rect.w), h: fr.h });
      if (rect.y > fr.y + EPS) out.push({ x: fr.x, y: fr.y, w: fr.w, h: rect.y - fr.y });
      if (rect.y + rect.h < fr.y + fr.h - EPS) out.push({ x: fr.x, y: rect.y + rect.h, w: fr.w, h: fr.y + fr.h - (rect.y + rect.h) });
    }
    // إزالة المستطيلات المحتواة
    var pruned = [];
    for (var a = 0; a < out.length; a++) {
      var contained = false;
      for (var b = 0; b < out.length; b++) {
        if (a === b) continue;
        var A = out[a], B = out[b];
        if (A.x >= B.x - EPS && A.y >= B.y - EPS && A.x + A.w <= B.x + B.w + EPS && A.y + A.h <= B.y + B.h + EPS) {
          if (A.w * A.h < B.w * B.h || (A.w * A.h === B.w * B.h && a > b)) { contained = true; break; }
        }
      }
      if (!contained) pruned.push(out[a]);
    }
    bin.free = pruned;
  }

  // جليوتين: القطعة تفضل قابلة للقطع بمنشار مستقيم
  function placeGuillotine(bin, p, rule) {
    var fr = bin.free[p.fi];
    var wl = fr.w - p.w, hl = fr.h - p.h;
    bin.free.splice(p.fi, 1);
    var a, b;
    var across = (rule === 'shorter') ? (wl < hl) : (wl >= hl);
    if (across) {
      a = { x: fr.x + p.w, y: fr.y, w: wl, h: p.h };
      b = { x: fr.x, y: fr.y + p.h, w: fr.w, h: hl };
    } else {
      a = { x: fr.x + p.w, y: fr.y, w: wl, h: fr.h };
      b = { x: fr.x, y: fr.y + p.h, w: p.w, h: hl };
    }
    if (a.w > EPS && a.h > EPS) bin.free.push(a);
    if (b.w > EPS && b.h > EPS) bin.free.push(b);
  }

  function orders(list) {
    function by(fn) { return list.slice().sort(fn); }
    return [
      by(function (p, q) { return (q.w * q.h) - (p.w * p.h); }),
      by(function (p, q) { return Math.max(q.w, q.h) - Math.max(p.w, p.h) || (q.w * q.h) - (p.w * p.h); }),
      by(function (p, q) { return q.h - p.h || q.w - p.w; }),
      by(function (p, q) { return q.w - p.w || q.h - p.h; }),
      by(function (p, q) { return (q.grainLocked ? 1 : 0) - (p.grainLocked ? 1 : 0) || (q.w * q.h) - (p.w * p.h); })
    ];
  }

  /* ---------- تشغيل استراتيجية واحدة ---------- */

  function runStrategy(parts, mat, opt, order, algo, rule) {
    var sheetW = opt.usableW, sheetH = opt.usableH, kerf = opt.kerf;
    var bins = [];
    // بواقي المخزن أولًا (الأكبر أولًا)
    (opt.offcuts || []).slice().sort(function (a, b) { return b.w * b.h - a.w * a.h; }).forEach(function (o) {
      bins.push(new Bin(o.w, o.h, true, mat.id));
    });
    var failed = [];

    for (var i = 0; i < order.length; i++) {
      var part = order[i];
      var placed = false;
      var allowRot = !part.grainLocked;
      var pw = part.w + kerf, ph = part.h + kerf;
      // جرّب البواقي الأول، بعدين الألواح
      for (var pass = 0; pass < 2 && !placed; pass++) {
        for (var b = 0; b < bins.length && !placed; b++) {
          if (pass === 0 && !bins[b].isOffcut) continue;
          if (pass === 1 && bins[b].isOffcut) continue;
          var f = findBest(bins[b], pw, ph, allowRot);
          if (f) {
            if (algo === 'maxrects') placeMaxRects(bins[b], f); else placeGuillotine(bins[b], f, rule);
            bins[b].items.push({ part: part, x: f.x, y: f.y, w: f.rot ? part.h : part.w, h: f.rot ? part.w : part.h, rot: f.rot });
            placed = true;
          }
        }
      }
      if (!placed) {
        // لوح جديد
        var nb = new Bin(sheetW, sheetH, false, mat.id);
        var f2 = findBest(nb, pw, ph, allowRot);
        if (!f2) { failed.push(part); continue; }
        if (algo === 'maxrects') placeMaxRects(nb, f2); else placeGuillotine(nb, f2, rule);
        nb.items.push({ part: part, x: f2.x, y: f2.y, w: f2.rot ? part.h : part.w, h: f2.rot ? part.w : part.h, rot: f2.rot });
        bins.push(nb);
      }
    }
    return { bins: bins, failed: failed };
  }

  function score(res) {
    var newSheets = 0, partArea = 0, offcutUsed = 0;
    res.bins.forEach(function (b) {
      if (!b.isOffcut) newSheets++;
      b.items.forEach(function (it) {
        partArea += it.w * it.h;
        if (b.isOffcut) offcutUsed += it.w * it.h;
      });
    });
    return { newSheets: newSheets, partArea: partArea, offcutUsed: offcutUsed, bins: res.bins.length, failed: res.failed.length };
  }

  function better(a, b) {
    if (a.newSheets !== b.newSheets) return a.newSheets < b.newSheets;
    if (Math.abs(a.offcutUsed - b.offcutUsed) > 1) return a.offcutUsed > b.offcutUsed;
    return a.bins < b.bins;
  }

  /* ---------- الواجهة ---------- */

  function nest(parts, mats, settings, offcutsByMat) {
    var groups = {};
    parts.forEach(function (p) {
      var m = null;
      for (var i = 0; i < mats.length; i++) if (mats[i].id === p.mat) { m = mats[i]; break; }
      if (!m) m = mats[0];
      var key = m.id;
      if (!groups[key]) groups[key] = { mat: m, parts: [] };
      groups[key].parts.push(p);
    });

    var results = [];
    Object.keys(groups).forEach(function (key) {
      var g = groups[key];
      var m = g.mat;
      // تكرار القطع حسب العدد
      var inst = [];
      var gd = (m.grainDir || 'length');
      g.parts.forEach(function (p) {
        var q = Math.max(1, Math.round(p.qty || 1));
        for (var i = 0; i < q; i++) {
          var one = { code: p.code, nameAr: p.nameAr, nameEn: p.nameEn, w: p.w, h: p.h, mat: p.mat, grainLocked: p.grainLocked, edge: p.edge, edgeId: p.edgeId, unit: p.unit, idx: i + 1, total: q };
          // لو العرق بيجري بالعرض، القطعة المقفولة عرقها بتتلف 90° على اللوح
          if (p.grainLocked && gd === 'width') { var tw = one.w; one.w = one.h; one.h = tw; one.grainRotated = true; }
          inst.push(one);
        }
      });
      g.parts = inst;
      var kerf = num(m.kerf, settings.kerfDefault);
      var trim = num(m.trim, settings.trimDefault);
      var usableW = num(m.sheetW) - 2 * trim, usableH = num(m.sheetH) - 2 * trim;
      var opt = {
        usableW: usableW, usableH: usableH, kerf: kerf,
        offcuts: (offcutsByMat && offcutsByMat[m.id]) || []
      };
      var best = null;
      var ords = orders(g.parts);
      var combos = [];
      ords.forEach(function (o) {
        combos.push({ o: o, algo: 'maxrects', rule: null });
        combos.push({ o: o, algo: 'guillotine', rule: 'longer' });
        combos.push({ o: o, algo: 'guillotine', rule: 'shorter' });
      });
      combos.forEach(function (c) {
        var res = runStrategy(g.parts, m, opt, c.o, c.algo, c.rule);
        var sc = score(res);
        if (sc.failed) return;
        if (!best || better(sc, best.score)) best = { res: res, score: sc, algo: c.algo, rule: c.rule };
      });
      if (!best) {
        // مفيش استراتيجية نجحت: نرجّع أول واحدة مع القطع الفاشلة
        var res2 = runStrategy(g.parts, m, opt, ords[0], 'maxrects', null);
        best = { res: res2, score: score(res2), algo: 'maxrects' };
      }

      // إحصائيات
      var sheetArea = num(m.sheetW) * num(m.sheetH);
      var sheets = best.res.bins.filter(function (b) { return !b.isOffcut; }).length;
      var offcutBins = best.res.bins.filter(function (b) { return b.isOffcut; });
      var usedArea = 0, offcutUsed = 0;
      best.res.bins.forEach(function (b) {
        var a = 0;
        b.items.forEach(function (it) { a += it.w * it.h; });
        if (b.isOffcut) offcutUsed += a; else usedArea += a;
      });
      var sheetTotalArea = sheets * sheetArea;
      var waste = sheetTotalArea > 0 ? (sheetTotalArea - usedArea) / sheetTotalArea * 100 : 0;
      var util = sheetTotalArea > 0 ? usedArea / sheetTotalArea * 100 : 0;

      // بواقي قابلة للاستخدام
      var minOff = num(settings.minOffcut, 300);
      var offcutsOut = [];
      best.res.bins.forEach(function (b, bi) {
        if (b.isOffcut) return;
        b.free.forEach(function (f) {
          if (f.w >= minOff && f.h >= minOff) offcutsOut.push({ sheet: bi + 1, w: Math.round(f.w), h: Math.round(f.h) });
        });
      });

      results.push({
        mat: m, kerf: kerf, trim: trim, usableW: usableW, usableH: usableH,
        bins: best.res.bins.map(function (b) {
          var a = 0;
          b.items.forEach(function (it) { a += it.w * it.h; });
          return {
            w: b.isOffcut ? b.w : num(m.sheetW),
            h: b.isOffcut ? b.h : num(m.sheetH),
            isOffcut: b.isOffcut,
            items: b.items,
            usedArea: a,
            util: (b.w * b.h) > 0 ? a / (b.w * b.h) * 100 : 0
          };
        }),
        sheets: sheets,
        offcutBins: offcutBins.length,
        usedArea: usedArea,
        offcutUsed: offcutUsed,
        sheetArea: sheetArea,
        totalArea: sheetTotalArea,
        waste: waste,
        util: util,
        offcutsOut: offcutsOut,
        failed: best.res.failed,
        strategy: best.algo + (best.rule ? '/' + best.rule : '')
      });
    });

    results.sort(function (a, b) { return b.mat.thickness - a.mat.thickness; });
    return results;
  }

  function num(v, dflt) { var n = parseFloat(v); return isFinite(n) ? n : (dflt || 0); }

  global.KAT_NEST = { nest: nest };
})(typeof window !== 'undefined' ? window : globalThis);
