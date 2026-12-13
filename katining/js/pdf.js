/* توليد PDF من غير أي مكتبات خارجية.
   كل صفحة بتترسم على canvas (العربي بيتشكل طبيعي عن طريق المتصفح)
   وبعدين بتتحول صورة JPEG جوه ملف PDF مكتوب بالإيد. بيشتغل أوفلاين وعلى الموبايل. */
(function (global) {
  'use strict';

  var PW = 595.28, PH = 841.89;      // A4 بالنقاط
  var DPI = 144, K = DPI / 72;       // نقطة → بكسل
  var CW = Math.round(PW * K), CH = Math.round(PH * K);
  var FONT = '"Tahoma","Segoe UI","Noto Naskh Arabic","Arial",sans-serif';
  var BURG = '#7b1e2b', INK = '#2a1d1f', MID = '#6a5558', LINE = '#d9cfd1', SOFT = '#f7f2f3';

  /* ---------------- كاتب PDF ---------------- */

  function Wr() { this.p = []; this.n = 0; }
  Wr.prototype.ascii = function (s) {
    var a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 255;
    this.p.push(a); this.n += a.length;
  };
  Wr.prototype.raw = function (u8) { this.p.push(u8); this.n += u8.length; };
  Wr.prototype.out = function () {
    var o = new Uint8Array(this.n), at = 0;
    for (var i = 0; i < this.p.length; i++) { o.set(this.p[i], at); at += this.p[i].length; }
    return o;
  };

  function b64bytes(b64) {
    var bin = atob(b64), a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  }

  function jpegOf(canvas, q) {
    var url = canvas.toDataURL('image/jpeg', q || 0.74);
    return b64bytes(url.substring(url.indexOf(',') + 1));
  }

  function assemble(imgs) {
    var w = new Wr(), offs = [], n = imgs.length;
    w.ascii('%PDF-1.4\n%\u00E2\u00E3\u00CF\u00D3\n');
    function obj(num, body) { offs[num] = w.n; w.ascii(num + ' 0 obj\n' + body + '\nendobj\n'); }
    var kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Count ' + n + ' /Kids [' + kids.join(' ') + '] >>');
    imgs.forEach(function (im, i) {
      var pn = 3 + i * 3, cn = pn + 1, mn = pn + 2;
      obj(pn, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] ' +
        '/Resources << /XObject << /Im0 ' + mn + ' 0 R >> >> /Contents ' + cn + ' 0 R >>');
      var cs = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q\n';
      obj(cn, '<< /Length ' + cs.length + ' >>\nstream\n' + cs + 'endstream');
      offs[mn] = w.n;
      w.ascii(mn + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + im.w + ' /Height ' + im.h +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + im.b.length + ' >>\nstream\n');
      w.raw(im.b);
      w.ascii('\nendstream\nendobj\n');
    });
    var size = n * 3 + 3, xref = w.n;
    var s = 'xref\n0 ' + size + '\n0000000000 65535 f \n';
    for (var k = 1; k < size; k++) s += ('0000000000' + (offs[k] || 0)).slice(-10) + ' 00000 n \n';
    s += 'trailer\n<< /Size ' + size + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    w.ascii(s);
    return w.out();
  }

  /* ---------------- أدوات الرسم ---------------- */

  function setFont(x, size, weight) {
    x.font = (weight ? weight + ' ' : '') + (size * K).toFixed(2) + 'px ' + FONT;
  }
  function txt(x, s, xPt, yPt, size, o) {
    o = o || {};
    setFont(x, size, o.weight);
    x.fillStyle = o.color || INK;
    x.textAlign = o.align || 'right';
    if (o.ltr) {
      try { x.direction = 'ltr'; } catch (e) {}
      x.fillText(String(s == null ? '' : s), xPt * K, yPt * K);
      try { x.direction = 'rtl'; } catch (e) {}
    } else {
      x.fillText(String(s == null ? '' : s), xPt * K, yPt * K);
    }
  }
  function fit(x, s, maxW, size, weight) {
    setFont(x, size, weight);
    s = String(s == null ? '' : s);
    if (x.measureText(s).width / K <= maxW) return s;
    while (s.length > 1 && x.measureText(s + '…').width / K > maxW) s = s.slice(0, -1);
    return s + '…';
  }
  function rect(x, xPt, yPt, wPt, hPt, fill, stroke, lw) {
    if (fill) { x.fillStyle = fill; x.fillRect(xPt * K, yPt * K, wPt * K, hPt * K); }
    if (stroke) {
      x.strokeStyle = stroke; x.lineWidth = (lw || 0.5) * K;
      x.strokeRect(xPt * K, yPt * K, wPt * K, hPt * K);
    }
  }
  function hline(x, yPt, x1, x2, color, lw) {
    x.strokeStyle = color || LINE; x.lineWidth = (lw || 0.5) * K;
    x.beginPath(); x.moveTo(x1 * K, yPt * K); x.lineTo(x2 * K, yPt * K); x.stroke();
  }

  /* ---------------- المُصفح ---------------- */

  function Pager(head, sub, draft) {
    this.head = head || '';
    this.sub = sub || '';
    this.draft = !!draft;
    this.pages = [];   // صور JPEG جاهزة
    this.cur = null;
    this.y = 0;
  }
  Pager.prototype.page = function () {
    if (this.cur) {   // خلص الصفحة اللي فاتت وحوّلها صورة وافرج عن الذاكرة
      this.pages.push({ b: jpegOf(this.cur.canvas), w: CW, h: CH });
      this.cur.canvas.width = this.cur.canvas.height = 0;
    }
    var c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    var x = c.getContext('2d');
    try { x.direction = 'rtl'; } catch (e) {}
    x.fillStyle = '#fff'; x.fillRect(0, 0, CW, CH);
    rect(x, 0, 0, PW, 26, BURG);
    txt(x, this.head, PW - 14, 17.5, 11, { color: '#fff', weight: 'bold' });
    if (this.draft) {
      txt(x, 'مسودة — مش للتصنيع', PW / 2, 17.5, 10, { color: '#ffd9de', weight: 'bold', align: 'center' });
      x.save();
      x.translate((PW / 2) * K, (PH / 2) * K);
      x.rotate(-Math.PI / 5);
      x.globalAlpha = 0.12;
      x.fillStyle = '#7b1e2b';
      x.font = 'bold ' + (44 * K).toFixed(1) + 'px ' + FONT;
      x.textAlign = 'center';
      x.fillText('مسودة — مش للتصنيع', 0, 0);
      x.globalAlpha = 1;
      x.restore();
    } else {
      txt(x, 'Abdelrahman Bakr Furniture', 14, 17.5, 8.5, { color: '#f0d3d8', align: 'left' });
    }
    hline(x, PH - 24, 14, PW - 14, LINE, 0.5);
    txt(x, this.sub, PW - 14, PH - 14, 7.5, { color: MID });
    txt(x, 'صفحة ' + (this.pages.length + 1), 14, PH - 14, 7.5, { color: MID, align: 'left' });
    this.cur = { canvas: c, ctx: x };
    this.y = 38;
    return this.cur.ctx;
  };
  Pager.prototype.need = function (h) { if (this.y + h > PH - 32) this.page(); };
  Pager.prototype.blob = function () {
    if (this.cur) {
      this.pages.push({ b: jpegOf(this.cur.canvas), w: CW, h: CH });
      this.cur.canvas.width = this.cur.canvas.height = 0;
      this.cur = null;
    }
    return new Blob([assemble(this.pages)], { type: 'application/pdf' });
  };

  /* ---------------- جداول ---------------- */

  // cols: [{t, w, a}] — من اليمين للشمال بترتيب المصفوفة
  function table(pg, cols, rows, o) {
    o = o || {};
    var size = o.size || 8.5, rh = o.rh || 13.2;
    var total = 0; cols.forEach(function (c) { total += c.w; });
    var pos = [], acc = 0;
    cols.forEach(function (c) {
      var right = PW - 14 - acc;
      pos.push({ right: right, left: right - c.w, w: c.w, a: c.a || 'right', t: c.t });
      acc += c.w;
    });
    function head() {
      var x = pg.cur.ctx;
      pg.need(rh + 2);
      rect(x, PW - 14 - total, pg.y, total, rh, '#efe6e7');
      pos.forEach(function (c, i) {
        var xp = c.a === 'left' ? c.left + 3 : (c.a === 'center' ? (c.left + c.w / 2) : c.right - 3);
        txt(x, fit(x, c.t, c.w - 5, size, 'bold'), xp, pg.y + rh - 4, size, { weight: 'bold', color: BURG, align: c.a });
      });
      pg.y += rh;
    }
    head();
    rows.forEach(function (row, ri) {
      if (pg.y + rh > PH - 32) { pg.page(); head(); }
      var x = pg.cur.ctx;
      if (ri % 2 === 1) rect(x, PW - 14 - total, pg.y, total, rh, '#fbf8f8');
      row.forEach(function (v, i) {
        var c = pos[i]; if (!c) return;
        var xp = c.a === 'left' ? c.left + 3 : (c.a === 'center' ? (c.left + c.w / 2) : c.right - 3);
        txt(x, fit(x, v, c.w - 5, size), xp, pg.y + rh - 4, size, { align: c.a });
      });
      hline(x, pg.y + rh, PW - 14 - total, PW - 14, '#eee7e8', 0.4);
      pg.y += rh;
    });
    pg.y += 6;
  }

  function section(pg, title) {
    pg.need(26);
    var x = pg.cur.ctx;
    pg.y += 4;
    txt(x, title, PW - 14, pg.y + 9, 12, { weight: 'bold', color: BURG });
    hline(x, pg.y + 13, 14, PW - 14, BURG, 0.9);
    pg.y += 20;
  }

  function num(v) { var n = Math.round(v * 10) / 10; return String(n); }
  function money(v) { return (Math.round(v * 100) / 100).toLocaleString('en-GB', { maximumFractionDigits: 2 }); }

  function today() {
    try { return new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: '2-digit', day: '2-digit' }); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }

  /* ---------------- تقرير الكاتينج ---------------- */

  function report(S, last, t, opts) {
    var cur = (S.settings && S.settings.currency) || 'ج.م';
    var pg = new Pager(t('results') + ' — ' + (S.project.name || ''), '', opts && opts.draft);
    var x = pg.page();

    txt(x, t('results'), PW - 14, 50, 17, { weight: 'bold', color: BURG });
    txt(x, (S.project.name || '—') + (S.project.client ? '  ·  ' + S.project.client : ''), PW - 14, 66, 11.5);
    txt(x, today(), PW - 14, 78, 8.5, { color: MID });

    // مربعات الأرقام
    var bx = [t('totalParts'), t('totalSheets'), t('util'), t('waste')];
    var bv = [last.totals.count, last.sheets, num(last.util) + '%', num(last.waste) + '%'];
    var bw = (PW - 28 - 3 * 8) / 4, by = 88;
    for (var i = 0; i < 4; i++) {
      var left = PW - 14 - bw - i * (bw + 8);
      rect(x, left, by, bw, 42, SOFT, LINE, 0.6);
      txt(x, bx[i], left + bw / 2, by + 13, 8, { color: MID, align: 'center' });
      txt(x, bv[i], left + bw / 2, by + 32, 15, { weight: 'bold', color: BURG, align: 'center' });
    }
    pg.y = by + 56;

    // الرسم التوضيحي — واجهة كل حيطة على صفحة لوحدها
    if (window.ELEV) {
      var walls = ELEV.walls(S);
      if (walls.length) {
        var ENG = window.KAT_ENGINE;
        var resOf = function (u) { return ENG.buildUnitParts(u, { materials: S.materials, settings: S.settings }); };
        var geos = walls.map(function (w) { return ELEV.geom(S, w, resOf); });
        walls.forEach(function (w, wi) {
          var gg = geos[wi];
          pg.page();
          var cx0 = pg.cur.ctx;
          txt(cx0, t('elev'), PW - 14, 50, 16, { weight: 'bold', color: BURG });
          txt(cx0, (S.project.name || '') + (S.project.client ? '  ·  ' + S.project.client : ''), PW - 14, 66, 11);
          txt(cx0, today(), PW - 14, 78, 8.5, { color: MID });
          var wt = (S.lang === 'en' ? 'Wall ' : 'حائط ') + w.wall + ' — ' + (gg.W / 1000).toFixed(2) + (S.lang === 'en' ? ' m' : ' م') +
                   (S.project.ceiling ? ('  (' + (S.lang === 'en' ? 'ceiling ' : 'السقف ') + (num(S.project.ceiling) / 1000).toFixed(2) + (S.lang === 'en' ? ' m)' : ' م)')) : '');
          txt(cx0, wt, PW - 14, 100, 11, { weight: 'bold' });
          // الرسم بيتظبط على مساحة الصفحة في الاتجاهين (عرض وارتفاع) عشان الوحدة الطويلة متطلعش برة الورقة.
          // drawCanvas بيرسم بوحدات الكانفس (مش النقط)، فالمقاسات بتتبعت مضروبة في K وبعدها بترجع للنقط للمفتاح.
          var geo = ELEV.drawCanvas(cx0, S, w, resOf, 16 * K, 112 * K, (PW - 32) * K, (PH - 112 - 96) * K, t, 0);
          var legY = geo ? Math.min(PH - 52, (geo.y + geo.h) / K + 30) : 560;
          var items = [
            { c: '#6d6d6d', ar: 'ضلف', en: 'Doors' },
            { c: '#b06a33', ar: 'أوشاش أدراج', en: 'Drawer fronts' },
            { c: '#e9e1e2', ar: 'جسم وقواطع', en: 'Carcass & dividers' },
            { c: '#3a2b2d', ar: 'وزرة', en: 'Plinth' },
            { c: '#cfe3ec', ar: 'جهاز (حوض/غسالة/فرن/سخان)', en: 'Appliance' }
          ];
          var cx3 = pg.cur.ctx;
          txt(cx3, S.lang === 'en' ? 'Key' : 'المفتاح', PW - 14, legY, 9, { weight: 'bold', color: BURG });
          var lx = PW - 90;
          items.forEach(function (it) {
            var label = S.lang === 'en' ? it.en : it.ar;
            rect(cx3, lx, legY - 7, 13, 10, it.c, INK, 0.6);
            txt(cx3, label, lx - 5, legY, 7.5, { align: 'right' });
            lx -= 20 + label.length * 4.4;
          });
          txt(cx3, (S.lang === 'en' ? 'Drawing for reference - not for production.' : 'الرسم للتوضيح — مش للتصنيع.'), PW - 14, legY + 18, 7.5, { color: MID });
        });
        pg.page();
      }
    }

    section(pg, t('totalCost'));
    table(pg, [{ t: '', w: 400 }, { t: cur, w: 165, a: 'left' }], [
      [t('boardCost'), money(last.costs.boards)],
      [t('edgeCost'), money(last.costs.edge)],
      [t('cuttingCost'), money(last.costs.cutting)],
      [t('hwCost'), money(last.costs.hardware || 0)],
      [t('totalCost'), money(last.costs.total)]
    ], { size: 9.5, rh: 15 });

    if (opts && opts.price && opts.price.validTo) {
      pg.need(16);
      var pl = opts.price;
      var pline = pl.expired
        ? (S.lang === 'en' ? 'Warning: prices expired on ' : 'تحذير: الأسعار منتهية من ') + pl.validTo
        : (S.lang === 'en' ? 'Prices valid to ' : 'الأسعار سارية حتى ') + pl.validTo;
      txt(pg.cur.ctx, pline, PW - 14, pg.y + 2, 8, { color: pl.expired ? '#8e1b28' : MID });
      pg.y += 12;
    }

    section(pg, t('sheets'));
    var rowsB = [];
    last.nest.forEach(function (g) {
      rowsB.push([g.mat.name, g.mat.thickness + ' mm', g.sheets, num(g.util) + '%', num(g.waste) + '%', money(g.sheets * g.mat.price)]);
    });
    table(pg, [
      { t: t('material'), w: 185 }, { t: t('thickness'), w: 62, a: 'center' },
      { t: t('sheets'), w: 62, a: 'center' }, { t: t('util'), w: 76, a: 'center' },
      { t: t('waste'), w: 70, a: 'center' }, { t: t('boardCost'), w: 110, a: 'left' }
    ], rowsB);

    section(pg, t('edgeTotals'));
    var rowsE = last.edgeTot.map(function (e) { return [e.name, e.dim || (num(e.thickness) + ' mm'), num(e.meters) + ' ' + t('meters'), e.perM === null ? '—' : money(e.cost)]; });
    if (!rowsE.length) rowsE.push(['—', '—', '0', '0']);
    table(pg, [
      { t: t('edgeName'), w: 195 }, { t: t('edgeThk'), w: 80, a: 'center' },
      { t: t('meters'), w: 140, a: 'center' }, { t: t('boardCost'), w: 150, a: 'left' }
    ], rowsE);

    section(pg, t('hardware'));
    var rowsH = (last.hw || []).map(function (h) {
      return [S.lang === 'en' ? h.nameEn : h.nameAr, h.qty, S.lang === 'en' ? h.unitEn : h.unitAr, money(h.price), money(h.cost)];
    });
    if (!rowsH.length) rowsH.push(['—', '', '', '', '']);
    table(pg, [
      { t: t('hwName'), w: 185 }, { t: t('qty'), w: 55, a: 'center' },
      { t: t('hwUnit'), w: 70, a: 'center' }, { t: t('hwPrice'), w: 95, a: 'left' },
      { t: t('hwCost'), w: 160, a: 'left' }
    ], rowsH);

    // قائمة القطع
    var sheetOf = {};
    last.nest.forEach(function (g) {
      g.bins.forEach(function (bin, bi) { bin.items.forEach(function (it) { sheetOf[it.part.code] = bi + 1; }); });
    });
    pg.page();
    section(pg, t('partsTable') + ' — ' + last.totals.count + ' ' + t('partsCount'));
    table(pg, [
      { t: t('code'), w: 58 }, { t: t('part'), w: 108 }, { t: t('unit'), w: 66 },
      { t: t('size'), w: 88, a: 'center' }, { t: t('qty'), w: 32, a: 'center' },
      { t: t('material'), w: 88 }, { t: t('edges'), w: 62 }, { t: t('sheet'), w: 40, a: 'center' }
    ], last.parts.map(function (p) {
      var m = null;
      for (var i = 0; i < S.materials.length; i++) if (S.materials[i].id === p.mat) m = S.materials[i];
      return [
        p.codes.join(', '),
        S.lang === 'en' ? p.nameEn : p.nameAr,
        p.unit,
        num(p.w) + ' × ' + num(p.h),
        p.qty,
        m ? m.name : '',
        p.edge ? edgeShort(p.edge, t) : '—',
        sheetOf[p.codes[0]] || ''
      ];
    }), { size: 8, rh: 12.6 });

    // رسومات الألواح
    var sheetNo = 0;
    last.nest.forEach(function (g) {
      g.bins.forEach(function (bin) {
        if (bin.isOffcut) return;
        sheetNo++;
        pg.need(238);
        if (pg.y + 234 > PH - 32) pg.page();
        drawSheet(pg, bin, g, sheetNo, t);
        pg.y += 6;
      });
    });

    return pg.blob();
  }

  function edgeShort(e, t) {
    var f = e.front || 0, b = e.back || 0, l = e.left || 0, r = e.right || 0;
    if (f && b && l && r) return t('eAll');
    if (f && !b && l && r) return t('eFrontSides');
    if (f && b && !l && !r) return t('eLongs');
    if (!f && !b && l && r) return t('eEnds');
    if (f && !b && !l && !r) return t('eFront');
    if (!f && b && !l && !r) return t('eBack');
    return t('eAll');
  }

  function drawSheet(pg, bin, g, no, t) {
    var x = pg.cur.ctx;
    var top = pg.y;
    txt(x, t('sheet') + ' ' + no + ' — ' + g.mat.name + ' ' + g.mat.thickness + 'mm — ' + num(bin.util) + '%', PW - 14, top + 10, 9.5, { weight: 'bold' });
    txt(x, num(bin.w) + ' × ' + num(bin.h) + ' mm', 14, top + 10, 8.5, { color: MID, align: 'left', ltr: true });

    var boxW = 400, boxH = 196, bx = PW - 14 - boxW, by = top + 15;
    var s = Math.min(boxW / bin.w, boxH / bin.h);
    var w = bin.w * s, h = bin.h * s;
    var ox = bx + (boxW - w) / 2, oy = by + (boxH - h) / 2;
    rect(x, ox, oy, w, h, '#fff', INK, 0.9);

    var items = bin.items.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; });
    items.forEach(function (it, i) {
      var ix = ox + it.x * s, iy = oy + it.y * s, iw = it.w * s, ih = it.h * s;
      rect(x, ix, iy, iw, ih, i % 2 ? '#e6dcdd' : '#f2ecec', '#6d5659', 0.35);
      var fs = Math.max(5, Math.min(9, Math.min(iw, ih) / 3.2));
      if (iw > 26 && ih > 14) {
        txt(x, String(i + 1), ix + iw / 2, iy + ih / 2 + fs * 0.35, fs, { align: 'center', weight: 'bold', color: '#2a1d1f' });
        if (iw > 44 && ih > 26) {
          txt(x, num(it.w) + '×' + num(it.h), ix + iw / 2, iy + ih / 2 + fs * 1.7, fs * 0.85, { align: 'center', color: '#4a3a3c' });
          if (iw > 60) txt(x, it.part.code, ix + iw / 2, iy + ih - 2.5, fs * 0.75, { align: 'center', color: '#6a5558' });
        }
      }
    });

    // اتجاه عرق اللوح
    var gd = (g.mat && g.mat.grainDir) || 'length';
    x.save();
    x.globalAlpha = 0.22;
    x.strokeStyle = BURG;
    x.lineWidth = 1.2;
    x.setLineDash([5, 4]);
    x.beginPath();
    if (gd === 'width') { x.moveTo(ox + w / 2, oy); x.lineTo(ox + w / 2, oy + h); }
    else { x.moveTo(ox, oy + h / 2); x.lineTo(ox + w, oy + h / 2); }
    x.stroke();
    x.restore();
    txt(x, t('grainAxis') + ': ' + (gd === 'width' ? t('grainWid') : t('grainLen')), ox, oy + h + 9, 7.5, { color: BURG, align: 'left' });

    // قايمة القطع على شمال الرسمة
    var listX = bx - 10, ly = top + 20, n = items.length;
    txt(x, t('partsTable'), listX, ly, 8, { weight: 'bold', color: BURG });
    ly += 10;
    var maxRows = 19, shown = Math.min(n, maxRows);
    for (var i = 0; i < shown; i++) {
      var it = items[i];
      var line = (i + 1) + '. ' + it.part.code + ' ' + num(it.w) + '×' + num(it.h) + ' (' + it.part.unit + ')';
      txt(x, fit(x, line, 150, 7), listX, ly, 7, { color: '#3a2b2d' });
      ly += 9;
    }
    if (n > shown) txt(x, '+ ' + (n - shown) + '…', listX, ly, 7, { color: MID });
    pg.y = Math.max(by + boxH, ly) + 6;
  }

  /* ---------------- ملصقات القطع ---------------- */

  function labels(S, last, t, L, opts) {
    var pg = new Pager(t('labels') + ' — ' + (S.project.name || ''), '', opts && opts.draft);
    var perRow = 3, rows = 7, gap = 5;
    var lw = (PW - 28 - (perRow - 1) * gap) / perRow;
    var lh = (PH - 38 - 26 - (rows - 1) * gap) / rows;
    var sheetOf = {};
    last.nest.forEach(function (g) {
      g.bins.forEach(function (bin, bi) { bin.items.forEach(function (it) { sheetOf[it.part.code] = bi + 1; }); });
    });
    var items = [];
    last.parts.forEach(function (p) {
      var q = Math.min(p.qty, 60);
      for (var k = 0; k < q; k++) items.push(p);
    });
    var perPage = perRow * rows, i = 0;
    while (i < items.length) {
      var x = pg.page();
      var top = 34;
      for (var r = 0; r < rows && i < items.length; r++) {
        for (var c = 0; c < perRow && i < items.length; c++) {
          var p = items[i++];
          var lx = PW - 14 - lw - c * (lw + gap);
          var lyy = top + r * (lh + gap);
          drawLabel(x, p, lx, lyy, lw, lh, S, sheetOf, t, L);
        }
      }
    }
    return pg.blob();
  }

  function drawLabel(x, p, lx, ly, lw, lh, S, sheetOf, t, L) {
    rect(x, lx, ly, lw, lh, '#fff', '#b9a9ac', 0.6);
    var m = null;
    for (var i = 0; i < S.materials.length; i++) if (S.materials[i].id === p.mat) m = S.materials[i];
    var cx = lx + lw / 2;
    txt(x, (S.project.name || '—') + (S.project.client ? ' · ' + S.project.client : ''), lx + lw - 3, ly + 9, 6, { color: MID });
    txt(x, p.codes[0], cx, ly + 22, 12, { weight: 'bold', color: BURG, align: 'center' });
    // باركود
    var bars = L.bars(p.codes[0]);
    var total = 0; bars.forEach(function (b) { total = Math.max(total, b.x + b.w); });
    var bw = lw - 10, sc = bw / total, bh = 16;
    var byy = ly + 26;
    x.fillStyle = '#000';
    bars.forEach(function (b) {
      x.fillRect((lx + 5 + b.x * sc) * K, byy * K, Math.max(0.6, b.w * sc) * K, bh * K);
    });
    txt(x, (S.lang === 'en' ? p.nameEn : p.nameAr) + ' · ' + p.unit, cx, byy + bh + 8, 6.8, { align: 'center' });
    txt(x, num(p.w) + ' × ' + num(p.h) + ' mm', cx, byy + bh + 19, 9.5, { weight: 'bold', align: 'center', ltr: true });
    txt(x, (m ? m.name : '') + ' · ' + t('sheet') + ' ' + (sheetOf[p.codes[0]] || '-') + (p.edgeId ? ' · ' + edgeName(S, p.edgeId) : ''),
      cx, ly + lh - 3, 6, { color: MID, align: 'center' });
  }

  function edgeName(S, id) {
    for (var i = 0; i < S.edges.length; i++) if (S.edges[i].id === id) return S.edges[i].name;
    return '';
  }

  global.KAT_PDF = { report: report, labels: labels, jpegOf: jpegOf };
})(typeof window !== 'undefined' ? window : globalThis);
