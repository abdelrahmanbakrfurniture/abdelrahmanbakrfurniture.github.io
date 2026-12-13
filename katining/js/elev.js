/* الرسم التوضيحي — واجهة كل حيطة على حدة، من نفس موديل قايمة القطع */
(function (global) {
  'use strict';

  var ELEV = {};

  var INK = '#2a1d1f', BURG = '#7b1e2b', BODY = '#e9e1e2', DOOR = '#6d6d6d',
      DRAWER = '#b06a33', PLINTH = '#3a2b2d', APP = '#cfe3ec', SOFT = '#f7f2f3';

  var APPS = [
    { id: '', ar: 'بدون', en: 'None' },
    { id: 'sink', ar: 'حوض', en: 'Sink' },
    { id: 'cooktop', ar: 'بوتاجاز', en: 'Cooktop' },
    { id: 'hood', ar: 'شفاط', en: 'Hood' },
    { id: 'oven', ar: 'فرن', en: 'Oven' },
    { id: 'micro', ar: 'ميكروويف', en: 'Microwave' },
    { id: 'fridge', ar: 'تلاجة', en: 'Fridge' },
    { id: 'washer', ar: 'غسالة', en: 'Washing machine' },
    { id: 'dishwasher', ar: 'غسالة أطباق', en: 'Dishwasher' },
    { id: 'dryer', ar: 'مجفف', en: 'Dryer' },
    { id: 'heater', ar: 'سخان', en: 'Water heater' }
  ];
  ELEV.APPS = APPS;
  ELEV.appLabel = function (id, lang) {
    for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return APPS[i][lang || 'ar'] || APPS[i].ar;
    return '';
  };

  function n(v) { var x = parseFloat(v); return isFinite(x) ? x : 0; }

  /* ---------- تجميع الوحدات على الحوائط ---------- */

  ELEV.walls = function (S) {
    var map = {}, order = [];
    S.project.units.forEach(function (u) {
      var w = parseInt(u.wall, 10) || 1;
      if (!map[w]) { map[w] = { wall: w, units: [], total: 0 }; order.push(w); }
      map[w].units.push(u);
      map[w].total += n(u.w) * Math.max(1, n(u.count) || 1);
    });
    order.sort(function (a, b) { return a - b; });
    return order.map(function (w) { return map[w]; });
  };

  /* ---------- هندسة الحيطة (كل الأرقام بالمليمتر) ---------- */

  ELEV.geom = function (S, wall, resOf) {
    var ops = [], OY = 0;
    function rect(x, y, w, h, fill, stroke, dash, sw) {
      if (w <= 0 || h <= 0) return;
      ops.push({ k: 'r', x: x, y: y + OY, w: w, h: h, fill: fill || '#fff', stroke: stroke || null, dash: dash || null, sw: sw || 1 });
    }
    function line(x1, y1, x2, y2, stroke, sw, dash) {
      ops.push({ k: 'l', x1: x1, y1: y1 + OY, x2: x2, y2: y2 + OY, stroke: stroke || INK, sw: sw || 1, dash: dash || null });
    }
    function text(x, y, t, size, color, align, bold) {
      ops.push({ k: 't', x: x, y: y + OY, t: String(t), size: size || 60, color: color || INK, align: align || 'center', bold: !!bold });
    }

    // ارتفاع الحيطة = أعلى نقطة (قاعدة + ارتفاع)
    var wallH = 0;
    wall.units.forEach(function (u) { wallH = Math.max(wallH, n(u.base) + n(u.h)); });

    // الوحدات بتتقسم مستويين: على الأرض، ومعلّقة — كل مستوى بيترتب لوحده من الشمال
    var lv = { f: [], u: [] };
    wall.units.forEach(function (u) { (n(u.base) >= 50 ? lv.u : lv.f).push(u); });

    var floorChain = [], upperChain = [], compChain = [];
    var xc = { f: 0, u: 0 }, totalW = 0;

    ['f', 'u'].forEach(function (level) {
      lv[level].forEach(function (u) {
        var cnt = Math.max(1, n(u.count) || 1);
        var res = resOf(u), lay = res && res.layout;
        var UW = n(u.w), UH = n(u.h);
        for (var c = 0; c < cnt; c++) {
          var ox = xc[level] + c * UW;
          OY = wallH - (n(u.base) + n(u.h));
          var ch = (level === 'f') ? floorChain : upperChain;
          ch.push({ x: ox, w: UW, label: (UW / 1000).toFixed(2) });

          if (!lay) {
            rect(ox, 0, UW, UH, '#fff', INK, [40, 30], 3);
            text(ox + UW / 2, UH / 2, u.code || '', Math.max(50, UW / 12), BURG, 'center', true);
            continue;
          }

          var W = lay.W, H = lay.H, t = lay.t, P = lay.plinthH || 0;
          var top = t, bot = H - P - t;
          rect(ox, 0, W, H, '#fff', INK, null, 3);
          rect(ox, 0, t, H, BODY, INK, null, 1.5);
          rect(ox + W - t, 0, t, H, BODY, INK, null, 1.5);
          if (P > 0) rect(ox, H - P, W, P, PLINTH, INK, null, 1.5);
          if (lay.railW > 0) {
            rect(ox + t, H - P - t, W - 2 * t, t, BODY, INK, null, 1.5);
          } else {
            rect(ox + t, 0, W - 2 * t, t, BODY, INK, null, 1.5);
            rect(ox + t, H - t, W - 2 * t, t, BODY, INK, null, 1.5);
          }

          (lay.comps || []).forEach(function (cmp, ci) {
            var cx = ox + cmp.x, cw = cmp.w;
            if (ci > 0) rect(cx - t, top, t, bot - top, BODY, INK, null, 1.5);
            for (var k = 1; k <= cmp.shelves; k++) {
              var sy = top + (bot - top) * k / (cmp.shelves + 1);
              rect(cx, sy - t / 2, cw, t, BODY, INK, null, 1.5);
            }
            if (cmp.doors > 0 && cmp.drawers === 0) {
              rect(cx + 2, top + 2, cw - 4, bot - top - 4, DOOR, INK, null, 2);
              for (var d = 1; d < cmp.doors; d++) {
                var dx = cx + cw * d / cmp.doors;
                line(dx, top, dx, bot, INK, 2, [10, 8]);
              }
              var hx = cmp.doors === 1 ? cx + cw - 46 : cx + cw / 2 - 30;
              rect(hx, top + (bot - top) / 2 - 6, 24, 74, '#f2ecec', INK, null, 1);
            }
            if (cmp.drawers > 0) {
              var fhs = cmp.fhs || [], dn = fhs.length || cmp.drawers, yb = bot, dg = cmp.dgap || 0;
              for (var q = 0; q < dn; q++) {
                var fh = fhs.length ? n(fhs[q]) : (bot - top) / dn;
                if (fh > 0) rect(cx + 2, yb - fh, cw - 4, Math.max(4, fh - dg - 2), DRAWER, INK, null, 2);
                yb -= fh + dg;
              }
            }
            compChain.push({ x: cx, w: cw, label: (cw / 1000).toFixed(2) });
          });

          var app = u.appliance || '';
          if (app) {
            var aw = W * 0.62, ax = ox + (W - aw) / 2;
            var lbl = ELEV.appLabel(app, S.lang === 'en' ? 'en' : 'ar');
            if (app === 'fridge') {
              rect(ox + 6, 6, W - 12, H - 12, APP, INK, null, 2);
              text(ox + W / 2, H * 0.45, lbl, Math.max(45, W / 11), INK, 'center', true);
            } else if (app === 'washer' || app === 'dishwasher' || app === 'dryer') {
              // جهاز أرضي جوه التجويف: بياخد الجزء السفلي من الوحدة (بحد أقصى ٩٠ سم)
              var appH = Math.min(H, 900);
              rect(ox + 8, 6, W - 16, appH - 12, APP, INK, null, 2);
              rect(ox + W * 0.14, 6 + appH * 0.14, W * 0.72, appH * 0.5, '#fff', INK, null, 1.5);
              text(ox + W / 2, appH * 0.75, lbl, Math.max(40, W / 13), INK, 'center', true);
            } else if (app === 'heater') {
              // سخان: بيتعلّق في الجزء العلوي من التجويف
              var heatH = Math.min(H * 0.5, 800);
              rect(ax, H * 0.06, aw, heatH, APP, INK, null, 2);
              text(ox + W / 2, H * 0.06 + heatH / 2 + 18, lbl, Math.max(40, W / 13), INK, 'center', true);
            } else if (app === 'hood') {
              rect(ax, H * 0.06, aw, H * 0.16, APP, INK, null, 2);
              text(ox + W / 2, H * 0.06 + H * 0.16 / 2 + 18, lbl, Math.max(40, W / 13), INK, 'center', true);
            } else if (app === 'sink' || app === 'cooktop') {
              rect(ax, H * 0.40, aw, H * 0.13, APP, INK, null, 2);
              text(ox + W / 2, H * 0.40 - 22, lbl, Math.max(40, W / 13), INK, 'center', true);
            } else {
              rect(ax, H * 0.42, aw, H * 0.30, APP, INK, null, 2);
              text(ox + W / 2, H * 0.42 + H * 0.15 + 16, lbl, Math.max(40, W / 13), INK, 'center', true);
            }
          }

          if (u.code) text(ox + W / 2, H - P - 26, u.code, Math.max(38, W / 14), BURG, 'center', true);
        }
        xc[level] += UW * cnt;
        totalW = Math.max(totalW, xc[level]);
      });
    });

    var fs = Math.max(48, Math.min(110, totalW / 95));
    var chainY = wallH + fs * 2.2, topY = -fs * 2.4;

    // السلسلة التحتانية: عرض كل وحدة على الأرض
    if (floorChain.length) {
      line(0, chainY, totalW, chainY, INK, 2);
      floorChain.forEach(function (sg) {
        line(sg.x, chainY - fs * 0.35, sg.x, chainY + fs * 0.35, INK, 2);
        text(sg.x + sg.w / 2, chainY - fs * 0.45, sg.label, fs, INK, 'center', false);
      });
      line(totalW, chainY - fs * 0.35, totalW, chainY + fs * 0.35, INK, 2);
    }
    // السلسلة الفوقانية: عرض كل وحدة معلّقة (أو الأقسام لو مفيش معلّق)
    var topChain = upperChain.length ? upperChain : compChain;
    if (topChain.length) {
      line(0, topY, totalW, topY, INK, 2);
      topChain.forEach(function (sg) {
        line(sg.x, topY - fs * 0.35, sg.x, topY + fs * 0.35, INK, 2);
        if (sg.w > fs * 1.6) text(sg.x + sg.w / 2, topY + fs * 1.15, sg.label, fs, BURG, 'center', false);
      });
      line(totalW, topY - fs * 0.35, totalW, topY + fs * 0.35, INK, 2);
    }

    return { ops: ops, W: totalW, H: wallH, fs: fs, topY: topY, chainY: chainY };
  };

  /* ---------- الرسم على الشاشة (SVG) ---------- */

  ELEV.svg = function (S, wall, resOf, maxW) {
    var g = ELEV.geom(S, wall, resOf);
    if (!g.W) return '<p class="hint">' + (S.lang === 'en' ? 'No units on this wall.' : 'مفيش وحدات على الحيطة دي.') + '</p>';
    var padL = Math.max(120, g.fs * 2), padR = Math.max(120, g.fs * 2);
    var padT = Math.max(180, g.fs * 3.2), padB = Math.max(150, g.fs * 3.2);
    var spanW = Math.max(g.W, maxW || 0);
    var vx = -padL, vy = g.topY - padT, vw = spanW + padL + padR, vh = (g.chainY + padB) - vy;
    var s = [];
    s.push('<svg class="elev" viewBox="' + vx + ' ' + vy + ' ' + vw + ' ' + vh + '" xmlns="http://www.w3.org/2000/svg">');
    s.push('<rect x="' + vx + '" y="' + vy + '" width="' + vw + '" height="' + vh + '" fill="#fff"/>');
    var sw = Math.max(1.2, g.W / 2600);
    g.ops.forEach(function (o) {
      if (o.k === 'r') {
        s.push('<rect x="' + o.x.toFixed(1) + '" y="' + o.y.toFixed(1) + '" width="' + o.w.toFixed(1) + '" height="' + o.h.toFixed(1) + '" fill="' + o.fill + '"' + (o.stroke ? ' stroke="' + o.stroke + '" stroke-width="' + (sw * o.sw).toFixed(2) + '"' : '') + (o.dash ? ' stroke-dasharray="' + o.dash.join(' ') + '"' : '') + '/>');
      } else if (o.k === 'l') {
        s.push('<line x1="' + o.x1.toFixed(1) + '" y1="' + o.y1.toFixed(1) + '" x2="' + o.x2.toFixed(1) + '" y2="' + o.y2.toFixed(1) + '" stroke="' + o.stroke + '" stroke-width="' + (sw * o.sw).toFixed(2) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash.join(' ') + '"' : '') + '/>');
      } else {
        s.push('<text x="' + o.x.toFixed(1) + '" y="' + o.y.toFixed(1) + '" font-size="' + o.size.toFixed(1) + '" fill="' + o.color + '" text-anchor="' + (o.align === 'left' ? 'start' : o.align === 'right' ? 'end' : 'middle') + '"' + (o.bold ? ' font-weight="700"' : '') + '>' + esc(o.t) + '</text>');
      }
    });
    // عنوان الحيطة
    var total = (g.W / 1000).toFixed(2);
    var title = (S.lang === 'en' ? 'Wall ' : 'حائط ') + wall.wall + ' — ' + total + (S.lang === 'en' ? ' m' : ' م');
    var ceil = S.project.ceiling ? ('  (' + (S.lang === 'en' ? 'ceiling ' : 'السقف ') + (n(S.project.ceiling) / 1000).toFixed(2) + (S.lang === 'en' ? ' m)' : ' م)')) : '';
    s.push('<text x="' + (g.W / 2) + '" y="' + (g.topY - padT * 0.55) + '" font-size="' + (g.fs * 1.25) + '" font-weight="700" fill="' + INK + '" text-anchor="middle">' + esc(title + ceil) + '</text>');
    s.push('</svg>');
    return s.join('');
  };

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  /* ---------- الرسم على كانفس (للـ PDF) ---------- */

  ELEV.drawCanvas = function (x, S, wall, resOf, x0, y0, maxW, maxH, T, forcedSc) {
    var g = ELEV.geom(S, wall, resOf);
    if (!g.W) return null;
    var vh = (g.chainY - g.topY) * 1.12;
    var sc = forcedSc || Math.min(maxW / g.W, maxH / vh);
    var ox = x0 + (forcedSc ? 0 : (maxW - g.W * sc) / 2);
    var oy = (forcedSc ? y0 : y0 + (maxH - vh * sc) / 2) - g.topY * sc;
    function X(v) { return ox + v * sc; }
    function Y(v) { return oy + v * sc; }
    g.ops.forEach(function (o) {
      if (o.k === 'r') {
        x.fillStyle = o.fill;
        x.fillRect(X(o.x), Y(o.y), o.w * sc, o.h * sc);
        if (o.stroke) {
          x.strokeStyle = o.stroke;
          x.lineWidth = Math.max(0.4, o.sw * sc * 1.4);
          if (o.dash) x.setLineDash(o.dash.map(function (v) { return v * sc; })); else x.setLineDash([]);
          x.strokeRect(X(o.x), Y(o.y), o.w * sc, o.h * sc);
        }
      } else if (o.k === 'l') {
        x.strokeStyle = o.stroke;
        x.lineWidth = Math.max(0.4, o.sw * sc * 1.4);
        x.setLineDash(o.dash ? o.dash.map(function (v) { return v * sc; }) : []);
        x.beginPath(); x.moveTo(X(o.x1), Y(o.y1)); x.lineTo(X(o.x2), Y(o.y2)); x.stroke();
      } else {
        var px = Math.max(5, o.size * sc);
        x.fillStyle = o.color;
        x.font = (o.bold ? 'bold ' : '') + px.toFixed(1) + 'px sans-serif';
        x.textAlign = o.align === 'left' ? 'left' : o.align === 'right' ? 'right' : 'center';
        x.setLineDash([]);
        x.fillText(o.t, X(o.x), Y(o.y));
      }
    });
    x.setLineDash([]);
    return { x: ox, y: oy, w: g.W * sc, h: vh * sc };
  };

  /* ---------- الكارت: العنوان والمفتاح ---------- */

  ELEV.legendHTML = function (S) {
    var items = [
      { c: DOOR, ar: 'ضلف', en: 'Doors' },
      { c: DRAWER, ar: 'أوشاش أدراج', en: 'Drawer fronts' },
      { c: BODY, ar: 'جسم وقواطع', en: 'Carcass & dividers' },
      { c: PLINTH, ar: 'وزرة', en: 'Plinth' },
      { c: APP, ar: 'جهاز (حوض/غسالة/فرن/سخان)', en: 'Appliance' }
    ];
    var L = S.lang === 'en';
    return '<div class="elegend"><strong>' + (L ? 'Key' : 'المفتاح') + '</strong><ul>' +
      items.map(function (it) {
        return '<li><span class="sw" style="background:' + it.c + '"></span>' + esc(L ? it.en : it.ar) + '</li>';
      }).join('') + '</ul></div>';
  };

  global.ELEV = ELEV;
})(window);
