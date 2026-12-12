/* واجهة التطبيق */
(function (global) {
  'use strict';

  var D = global.KAT_DATA, E = global.KAT_ENGINE, N = global.KAT_NEST, R = global.KAT_REPORT, L = global.KAT_LABEL, X = global.KAT_EXPORT;
  var LS_KEY = 'katining.v1';

  var I18N = {
    ar: {
      app: 'نظام الكاتينج وتحسين التقطيع', brand: 'Abdelrahman Bakr Furniture',
      units: 'الوحدات', materials: 'الخامات والألواح', results: 'الكاتينج والتقطيع',
      projectName: 'اسم المشروع', clientName: 'اسم العميل',
      addUnit: 'إضافة وحدة', type: 'النوع', name: 'الاسم', code: 'الكود', count: 'عدد الوحدات',
      w: 'العرض', h: 'الارتفاع', d: 'العمق', mm: 'مم',
      bodyMat: 'خامة الجسم', backMat: 'خامة الظهر', doorMat: 'خامة الضلف',
      assembly: 'طريقة التجميع', asmSides: 'الجوانب كاملة', asmTop: 'السقف والقاعدة كاملين',
      backMode: 'تركيب الظهر', backInset: 'جوّه الوحدة', backOverlay: 'مدقوق من ورا',
      doorType: 'نوع الضلف', hinged: 'مفصلية', sliding: 'جرار',
      grain: 'اتجاه العروق', grainLock: 'مقفول', grainFree: 'حر',
      edgeBody: 'شريط حواف الجسم', edgeDoor: 'شريط حواف الضلف',
      doorGap: 'خلوص الضلف', drawerGap: 'خلوص الأدراج',
      comps: 'الأقسام', addComp: 'إضافة قسم', shelves: 'أرفف', drawers: 'أدراج', doors: 'ضلف',
      compWidth: 'عرض القسم', delete: 'حذف', preview: 'الشكل الداخلي',
      partsCount: 'قطعة', errors: 'أخطاء', warnings: 'تنبيهات',
      totalParts: 'إجمالي القطع', totalSheets: 'إجمالي الألواح', usedArea: 'المساحة المستخدمة',
      util: 'نسبة الاستغلال', waste: 'الهالك', boardCost: 'تكلفة الألواح', edgeCost: 'تكلفة الحواف',
      cuttingCost: 'تكلفة التقطيع', totalCost: 'إجمالي الخامات', currency: 'ج.م',
      partsTable: 'قائمة القطع', part: 'القطعة', size: 'المقاس', qty: 'العدد', material: 'الخامة',
      edges: 'الحواف', unit: 'الوحدة', sheet: 'لوح',
      edgeTotals: 'إجمالي أطوال الحواف', meters: 'متر', type2: 'النوع',
      offcuts: 'بواقي قابلة للاستخدام', offcutsHint: 'مساحات فاضية في الألواح ممكن ترجع للمخزن.',
      sheets: 'ألواح', sheetOf: 'لوح', utilization: 'استغلال', remaining: 'المتبقي',
      print: 'طباعة / PDF', csv: 'CSV', excel: 'Excel', labels: 'ملصقات القطع', labelsHint: 'ملصق لكل قطعة فيه باركود وبيانات التصنيع.',
      save: 'بيتحفظ تلقائيًا على جهازك', addMaterial: 'إضافة لوح', addEdge: 'إضافة شريط',
      matName: 'اسم اللوح', matType: 'النوع', supplier: 'المورد', color: 'اللون',
      thickness: 'السمك', sheetW: 'طول اللوح', sheetH: 'عرض اللوح', price: 'سعر اللوح',
      grainFlag: 'عرق', kerf: 'سلاح المنشار', trim: 'تنظيف الحواف',
      edgeName: 'اسم الشريط', edgeThk: 'السمك', edgePrice: 'سعر المتر',
      noResults: 'ضيف وحدة الأول عشان يطلع الكاتينج.',
      strategy: 'الاستراتيجية', failPart: 'قطعة أكبر من اللوح',
      settings: 'إعدادات', plinthH: 'ارتفاع الوزرة', railW: 'عرض العارضة', shelfSetback: 'خصم عمق الرف',
      slideClear: 'خلوص المجرى', drawerBoxH: 'ارتفاع صندوق الدرج', drawerDepthCut: 'خصم عمق الدرج',
      stiffenOver: 'تدعيم الأرفف الأعرض من', minOffcut: 'أقل مقاس للبواقي',
      cuttingCostPerSheet: 'تكلفة تقطيع اللوح', edgeWaste: 'هدر مكنة الشريط %', reset: 'استرجاع الافتراضي',
      unitParts: 'قطع الوحدة', back: 'ظهر', side: 'جانب', top: 'سقف', bottom: 'قاعدة',
      shelf: 'رف', divider: 'فاصل', door: 'ضلفة', dfront: 'وش درج', plinth: 'وزرة', rail: 'عارضة',
      hardware: 'الإكسسوارات والمفصلات', hwName: 'البند', hwUnit: 'الوحدة', hwPrice: 'السعر', hwBasis: 'طريقة الحساب',
      hwVal: 'عدد/مقاس', addHw: 'إضافة بند', hwCost: 'تكلفة الإكسسوار',
      bNoPlinth: 'لكل وحدة من غير وزرة', bHinge: 'مفصلة لكل ضلفة', bLeaf: 'قطعة لكل ضلفة/وش درج', bSlide: 'مجرى لكل درج (بمقاس)', bShelf: 'لكل رف', bComp: 'لكل قسم', bUnit: 'لكل وحدة', bManual: 'عدد ثابت لكل وحدة',
      z: 'تكبير', eAll: 'الأربعة', eFront: 'الأمامي', eFrontSides: 'أمامي + جانبين', eEnds: 'الجانبين', eLongs: 'أمامي وخلفي', eBack: 'الخلفي', eLeft: 'يمين', eRight: 'شمال'
    },
    en: {
      app: 'Cutting list & optimization', brand: 'Abdelrahman Bakr Furniture',
      units: 'Units', materials: 'Materials & boards', results: 'Cutting & nesting',
      projectName: 'Project', clientName: 'Client',
      addUnit: 'Add unit', type: 'Type', name: 'Name', code: 'Code', count: 'Qty',
      w: 'Width', h: 'Height', d: 'Depth', mm: 'mm',
      bodyMat: 'Carcass material', backMat: 'Back material', doorMat: 'Door material',
      assembly: 'Assembly', asmSides: 'Full sides', asmTop: 'Full top & bottom',
      backMode: 'Back fixing', backInset: 'Inset', backOverlay: 'Overlaid',
      doorType: 'Door type', hinged: 'Hinged', sliding: 'Sliding',
      grain: 'Grain', grainLock: 'Locked', grainFree: 'Free',
      edgeBody: 'Carcass edge band', edgeDoor: 'Door edge band',
      doorGap: 'Door clearance', drawerGap: 'Drawer clearance',
      comps: 'Compartments', addComp: 'Add compartment', shelves: 'Shelves', drawers: 'Drawers', doors: 'Doors',
      compWidth: 'Width', delete: 'Delete', preview: 'Derived layout',
      partsCount: 'parts', errors: 'Errors', warnings: 'Warnings',
      totalParts: 'Parts', totalSheets: 'Sheets', usedArea: 'Used area',
      util: 'Utilization', waste: 'Waste', boardCost: 'Board cost', edgeCost: 'Edge cost',
      cuttingCost: 'Cutting cost', totalCost: 'Materials total', currency: 'EGP',
      partsTable: 'Cut list', part: 'Part', size: 'Size', qty: 'Qty', material: 'Material',
      edges: 'Edges', unit: 'Unit', sheet: 'Sheet',
      edgeTotals: 'Edge band totals', meters: 'm', type2: 'Type',
      offcuts: 'Reusable offcuts', offcutsHint: 'Free areas worth keeping in stock.',
      sheets: 'sheets', sheetOf: 'Sheet', utilization: 'utilization', remaining: 'remaining',
      print: 'Print / PDF', csv: 'CSV', excel: 'Excel', labels: 'Part labels', labelsHint: 'One barcode label per part.',
      save: 'Saved automatically on your device', addMaterial: 'Add board', addEdge: 'Add edge band',
      matName: 'Board name', matType: 'Type', supplier: 'Supplier', color: 'Colour',
      thickness: 'Thickness', sheetW: 'Board length', sheetH: 'Board width', price: 'Board price',
      grainFlag: 'Grain', kerf: 'Kerf', trim: 'Edge trim',
      edgeName: 'Edge name', edgeThk: 'Thickness', edgePrice: 'Price / m',
      noResults: 'Add a unit to see the cutting list.',
      strategy: 'Strategy', failPart: 'Part larger than the board',
      settings: 'Settings', plinthH: 'Plinth height', railW: 'Rail width', shelfSetback: 'Shelf setback',
      slideClear: 'Slide clearance', drawerBoxH: 'Drawer box height', drawerDepthCut: 'Drawer depth cut',
      stiffenOver: 'Stiffener over', minOffcut: 'Min offcut size',
      cuttingCostPerSheet: 'Cutting cost / sheet', edgeWaste: 'Edge bander waste %', reset: 'Reset defaults',
      unitParts: 'Unit parts', back: 'Back', side: 'Side', top: 'Top', bottom: 'Bottom',
      shelf: 'Shelf', divider: 'Divider', door: 'Door', dfront: 'Drawer front', plinth: 'Plinth', rail: 'Rail',
      hardware: 'Hardware & accessories', hwName: 'Item', hwUnit: 'Unit', hwPrice: 'Price', hwBasis: 'Quantity rule',
      hwVal: 'Qty / size', addHw: 'Add item', hwCost: 'Hardware cost',
      bNoPlinth: 'Per unit without plinth', bHinge: 'Hinges per door', bLeaf: 'Pieces per door/drawer front', bSlide: 'Per drawer (by size)', bShelf: 'Per shelf', bComp: 'Per compartment', bUnit: 'Per unit', bManual: 'Fixed per unit',
      z: 'Zoom', eAll: 'All 4', eFront: 'Front', eFrontSides: 'Front + ends', eEnds: 'Ends', eLongs: 'Front + back', eBack: 'Back', eLeft: 'Left', eRight: 'Right'
    }
  };

  var S = { lang: 'ar', materials: [], edges: [], settings: {}, project: { name: '', client: '', units: [] } };
  var last = { parts: [], nest: [], edgeTot: [], costs: null, totals: null, errors: [] };
  var view = 'units';

  function t(k) { return (I18N[S.lang] && I18N[S.lang][k]) || k; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function n(v, d) { var x = parseFloat(v); return isFinite(x) ? x : (d || 0); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function fmt(v) { var x = Math.round(v * 10) / 10; return String(x); }
  function edgeLabel(p) {
    if (!p.edge || !p.edgeId) return '—';
    var e = p.edge, f = e.front || 0, b = e.back || 0, l = e.left || 0, r = e.right || 0;
    if (f && b && l && r) return t('eAll');
    if (f && !b && !l && !r) return t('eFront');
    if (!f && !b && l && r) return t('eEnds');
    if (f && !b && l && r) return t('eFrontSides');
    if (f && b && !l && !r) return t('eLongs');
    var out = [];
    if (f) out.push(t('eFront'));
    if (b) out.push(t('eBack'));
    if (l) out.push(t('eLeft'));
    if (r) out.push(t('eRight'));
    return out.join(' + ') || '—';
  }

  function money(v) { return (Math.round(v * 100) / 100).toLocaleString('en-GB', { maximumFractionDigits: 2 }); }

  /* ---------------- التخزين ---------------- */

  function defaults() {
    var u1 = mkUnit('kitchenBase', 'K1');
    var u2 = mkUnit('dressing', 'D1');
    return {
      lang: 'ar',
      materials: JSON.parse(JSON.stringify(D.MATERIALS)),
      edges: JSON.parse(JSON.stringify(D.EDGES)),
      settings: JSON.parse(JSON.stringify(D.SETTINGS)),
      project: { name: 'مشروع 1', client: '', units: [u1, u2] },
      offcuts: [],
      hardware: JSON.parse(JSON.stringify(D.HARDWARE))
    };
  }

  function mkUnit(typeId, code) {
    var tpl = null;
    for (var i = 0; i < D.TYPES.length; i++) if (D.TYPES[i].id === typeId) tpl = D.TYPES[i];
    var d = tpl.def;
    return {
      id: uid('u'), name: tpl.ar, code: code || 'U1', type: typeId, count: 1,
      w: d.w, h: d.h, d: d.d,
      bodyMat: 'mat-mdf18', backMat: 'mat-mdf6', doorMat: 'mat-mdf18',
      assembly: 'sidesFull', backMode: 'inset', doorType: 'hinged',
      grain: 'lock', edgeBody: 'edge-pvc1', edgeDoor: 'edge-pvc2',
      doorGap: 3, drawerGap: 3,
      comps: [{ shelves: d.shelves, drawers: d.drawers || 0, doors: d.doors || 0, width: null }]
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.project && o.materials) {
          S = o;
          if (!S.offcuts) S.offcuts = [];
          if (!S.hardware) S.hardware = JSON.parse(JSON.stringify(D.HARDWARE));
          S.settings = S.settings || {};
          Object.keys(D.SETTINGS).forEach(function (k) { if (S.settings[k] === undefined) S.settings[k] = D.SETTINGS[k]; });
          return;
        }
      }
    } catch (e) {}
    S = defaults();
  }

  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) {}
    }, 300);
  }

  /* ---------------- الحساب ---------------- */

  function allParts() {
    var parts = [];
    last.errors = [];
    last.unitMetrics = [];
    S.project.units.forEach(function (u) {
      var res = E.buildUnitParts(u, { materials: S.materials, settings: S.settings });
      res.errors.forEach(function (er) { last.errors.push({ unit: u, msg: er }); });
      res.warnings.forEach(function (w) { last.errors.push({ unit: u, msg: w, warn: true }); });
      var cnt = Math.max(1, Math.round(u.count || 1));
      last.unitMetrics.push({ metrics: res.metrics, count: cnt });
      res.parts.forEach(function (p) {
        var q = { code: p.code, nameAr: p.nameAr, nameEn: p.nameEn, w: p.w, h: p.h, qty: p.qty * cnt, mat: p.mat, grainLocked: p.grainLocked, edge: p.edge, edgeId: p.edgeId, unit: u.name, unitCode: u.code };
        // دمج المتطابق
        for (var i = 0; i < parts.length; i++) {
          var o = parts[i];
          if (o.w === q.w && o.h === q.h && o.mat === q.mat && o.edgeId === q.edgeId && o.nameAr === q.nameAr && o.grainLocked === q.grainLocked && o.unit === q.unit) { o.qty += q.qty; o.codes.push(q.code); return; }
        }
        q.codes = [q.code];
        parts.push(q);
      });
    });
    return parts;
  }

  function compute() {
    var parts = allParts();
    var offByMat = {};
    (S.offcuts || []).forEach(function (o) {
      if (!o.mat || !(o.w > 0) || !(o.h > 0)) return;
      if (!offByMat[o.mat]) offByMat[o.mat] = [];
      for (var i = 0; i < Math.max(1, Math.round(o.qty || 1)); i++) offByMat[o.mat].push({ w: o.w, h: o.h });
    });
    var nest = N.nest(parts, S.materials, S.settings, offByMat);
    var edgeTot = R.edgeTotals(parts, S.edges, S.settings.edgeWaste);
    var hwTot = R.hardwareTotals(last.unitMetrics || [], S.hardware || []);
    var costs = R.costs(nest, edgeTot, S.settings, hwTot);
    var totals = R.totals(parts);
    last.parts = parts; last.nest = nest; last.edgeTot = edgeTot; last.costs = costs; last.totals = totals; last.hw = hwTot;
    var sheets = nest.reduce(function (s, g) { return s + g.sheets; }, 0);
    var totalArea = nest.reduce(function (s, g) { return s + g.totalArea; }, 0);
    var usedArea = nest.reduce(function (s, g) { return s + g.usedArea; }, 0);
    last.sheets = sheets;
    last.waste = totalArea > 0 ? (totalArea - usedArea) / totalArea * 100 : 0;
    last.util = totalArea > 0 ? usedArea / totalArea * 100 : 0;
  }

  /* ---------------- رسم الوحدة ---------------- */

  function elevSVG(u, res) {
    var lay = res.layout;
    if (!lay) return '';
    var W = lay.W, H = lay.H, tk = lay.t;
    var pad = Math.max(90, Math.max(W, H) * 0.08);
    var fs = Math.max(30, Math.max(W, H) / 26);
    var sw = Math.max(3, Math.max(W, H) / 320);
    var s = [];
    s.push('<svg class="elev" viewBox="' + (-pad) + ' ' + (-pad * 0.7) + ' ' + (W + pad * 2.1) + ' ' + (H + pad * 1.9) + '" xmlns="http://www.w3.org/2000/svg">');
    s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fcfbfb" stroke="#3a2b2d" stroke-width="' + sw + '"/>');
    s.push('<rect x="0" y="0" width="' + tk + '" height="' + H + '" fill="#e6dfe0" stroke="#3a2b2d" stroke-width="' + (sw / 2) + '"/>');
    s.push('<rect x="' + (W - tk) + '" y="0" width="' + tk + '" height="' + H + '" fill="#e6dfe0" stroke="#3a2b2d" stroke-width="' + (sw / 2) + '"/>');
    if (lay.plinthH > 0) {
      s.push('<rect x="0" y="' + (H - lay.plinthH) + '" width="' + W + '" height="' + lay.plinthH + '" fill="#f2eeee" stroke="#3a2b2d" stroke-width="' + (sw / 2) + '" stroke-dasharray="' + (sw * 4) + '"/>');
    }
    if (lay.railW > 0) {
      s.push('<rect x="' + tk + '" y="' + (H - lay.plinthH - tk) + '" width="' + (W - 2 * tk) + '" height="' + tk + '" fill="#e6dfe0" stroke="#3a2b2d" stroke-width="' + (sw / 2) + '"/>');
    } else {
      s.push('<rect x="' + tk + '" y="0" width="' + (W - 2 * tk) + '" height="' + tk + '" fill="#e6dfe0" stroke="#3a2b2d" stroke-width="' + (sw / 2) + '"/>');
      s.push('<rect x="' + tk + '" y="' + (H - tk) + '" width="' + (W - 2 * tk) + '" height="' + tk + '" fill="#e6dfe0" stroke="#3a2b2d" stroke-width="' + (sw / 2) + '"/>');
    }
    var top = tk, bot = H - lay.plinthH - tk;
    lay.comps.forEach(function (c, ci) {
      if (ci > 0) s.push('<rect x="' + (c.x - tk) + '" y="' + tk + '" width="' + tk + '" height="' + (bot - top) + '" fill="#e6dfe0" stroke="#3a2b2d" stroke-width="' + (sw / 2) + '"/>');
      for (var k = 1; k <= c.shelves; k++) {
        var y = top + (bot - top) * k / (c.shelves + 1);
        s.push('<rect x="' + c.x + '" y="' + (y - tk / 2) + '" width="' + c.w + '" height="' + tk + '" fill="#e6dfe0" stroke="#3a2b2d" stroke-width="' + (sw / 2) + '"/>');
      }
      if (c.doors > 0 && c.drawers === 0) {
        for (var d = 1; d < c.doors; d++) {
          var dx = c.x + c.w * d / c.doors;
          s.push('<line x1="' + dx + '" y1="0" x2="' + dx + '" y2="' + (H - lay.plinthH) + '" stroke="#7b1e2b" stroke-width="' + (sw * 1.5) + '" stroke-dasharray="' + (sw * 4) + ' ' + (sw * 3) + '"/>');
        }
      }
      if (c.drawers > 0) {
        for (var q = 1; q < c.drawers; q++) {
          var dy = (H - lay.plinthH) * q / c.drawers;
          s.push('<line x1="' + c.x + '" y1="' + dy + '" x2="' + (c.x + c.w) + '" y2="' + dy + '" stroke="#7b1e2b" stroke-width="' + (sw * 1.2) + '" stroke-dasharray="' + (sw * 3) + ' ' + (sw * 3) + '"/>');
        }
      }
    });
    s.push('<text x="' + (W / 2) + '" y="' + (H + pad * 0.8) + '" font-size="' + fs + '" text-anchor="middle" fill="#3a2b2d">' + fmt(W) + ' mm</text>');
    s.push('<text x="' + (W + pad * 0.3) + '" y="' + (H / 2) + '" font-size="' + fs + '" text-anchor="start" fill="#3a2b2d" transform="rotate(-90 ' + (W + pad * 0.3) + ' ' + (H / 2) + ')">' + fmt(H) + ' mm</text>');
    s.push('</svg>');
    return s.join('');
  }

  /* ---------------- رسم اللوح ---------------- */

  function sheetSVG(g, bin, idx) {
    var W = bin.w, H = bin.h;
    var fs = Math.max(36, Math.min(W, H) / 30);
    var sw = Math.max(2, Math.min(W, H) / 400);
    var items = bin.items.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; });
    var s = [];
    s.push('<svg class="sheetd" viewBox="-20 -20 ' + (W + 40) + ' ' + (H + 40) + '" xmlns="http://www.w3.org/2000/svg">');
    s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fff" stroke="#3a2b2d" stroke-width="' + (sw * 2) + '"/>');
    // بواقي
    (g.offcutsOut || []).forEach(function () {});
    items.forEach(function (it, i) {
      var fill = (i % 2 === 0) ? '#efe8e9' : '#e2d5d7';
      s.push('<rect x="' + it.x + '" y="' + it.y + '" width="' + it.w + '" height="' + it.h + '" fill="' + fill + '" stroke="#3a2b2d" stroke-width="' + sw + '"/>');
      var label = String(i + 1);
      if (it.w > fs * 2.6 && it.h > fs * 1.9) {
        s.push('<text x="' + (it.x + it.w / 2) + '" y="' + (it.y + it.h / 2 - fs * 0.15) + '" font-size="' + (fs * 1.15) + '" text-anchor="middle" fill="#2a1d1f" font-weight="700">' + label + '</text>');
        s.push('<text x="' + (it.x + it.w / 2) + '" y="' + (it.y + it.h / 2 + fs * 1.1) + '" font-size="' + (fs * 0.85) + '" text-anchor="middle" fill="#4a3a3c">' + fmt(it.w) + '×' + fmt(it.h) + '</text>');
        if (it.part.code && it.w > fs * 4.2) {
          s.push('<text x="' + (it.x + it.w / 2) + '" y="' + (it.y + it.h / 2 + fs * 2.1) + '" font-size="' + (fs * 0.75) + '" text-anchor="middle" fill="#6a5558">' + esc(it.part.code) + '</text>');
        }
      } else if (it.w > fs * 1.4 && it.h > fs) {
        s.push('<text x="' + (it.x + it.w / 2) + '" y="' + (it.y + it.h / 2 + fs * 0.35) + '" font-size="' + (fs * 0.9) + '" text-anchor="middle" fill="#2a1d1f">' + label + '</text>');
      }
      if (it.part.grainLocked) {
        var cx = it.x + it.w / 2, cy = it.y + it.h / 2, r = Math.min(it.w, it.h) * 0.16;
        s.push('<line x1="' + cx + '" y1="' + (cy - r) + '" x2="' + cx + '" y2="' + (cy + r) + '" stroke="#8a7376" stroke-width="' + (sw * 1.2) + '"/>');
        s.push('<path d="M' + (cx - r * 0.35) + ' ' + (cy - r * 0.5) + ' L' + cx + ' ' + (cy - r) + ' L' + (cx + r * 0.35) + ' ' + (cy - r * 0.5) + '" fill="none" stroke="#8a7376" stroke-width="' + (sw * 1.2) + '"/>');
      }
    });
    s.push('</svg>');
    return s.join('');
  }

  /* ---------------- عرض الوحدات ---------------- */

  function unitCard(u, i) {
    var res = E.buildUnitParts(u, { materials: S.materials, settings: S.settings });
    var errs = res.errors.map(function (e) { return e[S.lang] || e.ar; });
    var warns = res.warnings.map(function (e) { return e[S.lang] || e.ar; });
    var typeOpts = D.TYPES.map(function (tp) {
      return '<option value="' + tp.id + '"' + (tp.id === u.type ? ' selected' : '') + '>' + esc(tp[S.lang] || tp.ar) + '</option>';
    }).join('');
    function matOpts(sel) {
      return S.materials.map(function (m) {
        return '<option value="' + m.id + '"' + (m.id === sel ? ' selected' : '') + '>' + esc(m.name) + ' — ' + m.thickness + 'mm</option>';
      }).join('');
    }
    function edgeOpts(sel) {
      return S.edges.map(function (e) {
        return '<option value="' + e.id + '"' + (e.id === sel ? ' selected' : '') + '>' + esc(e.name) + '</option>';
      }).join('');
    }
    var comps = u.comps.map(function (c, ci) {
      return '<div class="comp" data-i="' + i + '" data-c="' + ci + '">' +
        '<label>' + t('shelves') + '<input type="number" min="0" step="1" data-f="shelves" value="' + (c.shelves || 0) + '"></label>' +
        '<label>' + t('drawers') + '<input type="number" min="0" step="1" data-f="drawers" value="' + (c.drawers || 0) + '"></label>' +
        '<label>' + t('doors') + '<input type="number" min="0" step="1" data-f="doors" value="' + (c.doors || 0) + '"></label>' +
        '<label>' + t('compWidth') + '<input type="number" min="0" step="1" data-f="width" placeholder="auto" value="' + (c.width || '') + '"></label>' +
        '<button class="mini danger" data-delcomp="' + ci + '">×</button>' +
        '</div>';
    }).join('');

    return '<div class="card unit" data-i="' + i + '">' +
      '<div class="unit-head">' +
        '<input class="u-name" data-f="name" value="' + esc(u.name) + '" placeholder="' + t('name') + '">' +
        '<input class="u-code" data-f="code" value="' + esc(u.code) + '" placeholder="' + t('code') + '">' +
        '<select data-f="type">' + typeOpts + '</select>' +
        '<button class="mini danger" data-delunit="' + i + '">' + t('delete') + '</button>' +
      '</div>' +
      '<div class="grid">' +
        '<label>' + t('w') + ' (mm)<input type="number" step="1" data-f="w" value="' + u.w + '"></label>' +
        '<label>' + t('h') + ' (mm)<input type="number" step="1" data-f="h" value="' + u.h + '"></label>' +
        '<label>' + t('d') + ' (mm)<input type="number" step="1" data-f="d" value="' + u.d + '"></label>' +
        '<label>' + t('count') + '<input type="number" min="1" step="1" data-f="count" value="' + u.count + '"></label>' +
        '<label>' + t('bodyMat') + '<select data-f="bodyMat">' + matOpts(u.bodyMat) + '</select></label>' +
        '<label>' + t('backMat') + '<select data-f="backMat">' + matOpts(u.backMat) + '</select></label>' +
        '<label>' + t('doorMat') + '<select data-f="doorMat">' + matOpts(u.doorMat) + '</select></label>' +
        '<label>' + t('assembly') + '<select data-f="assembly"><option value="sidesFull"' + (u.assembly === 'sidesFull' ? ' selected' : '') + '>' + t('asmSides') + '</option><option value="topBottomFull"' + (u.assembly === 'topBottomFull' ? ' selected' : '') + '>' + t('asmTop') + '</option></select></label>' +
        '<label>' + t('backMode') + '<select data-f="backMode"><option value="inset"' + (u.backMode === 'inset' ? ' selected' : '') + '>' + t('backInset') + '</option><option value="overlay"' + (u.backMode === 'overlay' ? ' selected' : '') + '>' + t('backOverlay') + '</option></select></label>' +
        '<label>' + t('doorType') + '<select data-f="doorType"><option value="hinged"' + (u.doorType === 'hinged' ? ' selected' : '') + '>' + t('hinged') + '</option><option value="sliding"' + (u.doorType === 'sliding' ? ' selected' : '') + '>' + t('sliding') + '</option></select></label>' +
        '<label>' + t('grain') + '<select data-f="grain"><option value="lock"' + (u.grain === 'lock' ? ' selected' : '') + '>' + t('grainLock') + '</option><option value="free"' + (u.grain === 'free' ? ' selected' : '') + '>' + t('grainFree') + '</option></select></label>' +
        '<label>' + t('edgeBody') + '<select data-f="edgeBody">' + edgeOpts(u.edgeBody) + '</select></label>' +
        '<label>' + t('edgeDoor') + '<select data-f="edgeDoor">' + edgeOpts(u.edgeDoor) + '</select></label>' +
        '<label>' + t('doorGap') + '<input type="number" step="0.5" data-f="doorGap" value="' + u.doorGap + '"></label>' +
        '<label>' + t('drawerGap') + '<input type="number" step="0.5" data-f="drawerGap" value="' + u.drawerGap + '"></label>' +
      '</div>' +
      '<div class="comps-head"><strong>' + t('comps') + '</strong><button class="mini" data-addcomp="' + i + '">+ ' + t('addComp') + '</button></div>' +
      '<div class="comps">' + comps + '</div>' +
      (errs.length ? '<div class="u-err">' + errs.map(esc).join('<br>') + '</div>' : '') +
      (warns.length ? '<div class="u-warn">' + warns.map(esc).join('<br>') + '</div>' : '') +
      '<div class="u-preview">' + elevSVG(u, res) + '</div>' +
      '<div class="u-foot">' + res.parts.reduce(function (s, p) { return s + p.qty; }, 0) + ' ' + t('partsCount') + '</div>' +
    '</div>';
  }

  function renderUnits() {
    var h = '<div class="card project">' +
      '<label>' + t('projectName') + '<input id="projName" value="' + esc(S.project.name) + '"></label>' +
      '<label>' + t('clientName') + '<input id="projClient" value="' + esc(S.project.client) + '"></label>' +
      '<div class="addrow"><select id="newType">' + D.TYPES.map(function (tp) { return '<option value="' + tp.id + '">' + esc(tp[S.lang] || tp.ar) + '</option>'; }).join('') + '</select>' +
      '<button class="btn" id="addUnit">+ ' + t('addUnit') + '</button></div>' +
      '</div>';
    h += S.project.units.map(unitCard).join('');
    $('view-units').innerHTML = h;
  }

  /* ---------------- عرض الخامات ---------------- */

  function renderMaterials() {
    var rows = S.materials.map(function (m, i) {
      return '<tr data-i="' + i + '">' +
        '<td><input data-mf="name" value="' + esc(m.name) + '"></td>' +
        '<td><input data-mf="type" value="' + esc(m.type) + '"></td>' +
        '<td><input data-mf="code" value="' + esc(m.code) + '"></td>' +
        '<td><input data-mf="color" value="' + esc(m.color) + '"></td>' +
        '<td><input type="number" data-mf="thickness" value="' + m.thickness + '"></td>' +
        '<td><input type="number" data-mf="sheetW" value="' + m.sheetW + '"></td>' +
        '<td><input type="number" data-mf="sheetH" value="' + m.sheetH + '"></td>' +
        '<td><input type="number" data-mf="price" value="' + m.price + '"></td>' +
        '<td><input type="checkbox" data-mf="grain"' + (m.grain ? ' checked' : '') + '></td>' +
        '<td><input type="number" data-mf="kerf" value="' + m.kerf + '"></td>' +
        '<td><input type="number" data-mf="trim" value="' + m.trim + '"></td>' +
        '<td><button class="mini danger" data-delmat="' + i + '">×</button></td>' +
      '</tr>';
    }).join('');

    var erows = S.edges.map(function (e, i) {
      return '<tr data-i="' + i + '">' +
        '<td><input data-ef="name" value="' + esc(e.name) + '"></td>' +
        '<td><input data-ef="color" value="' + esc(e.color) + '"></td>' +
        '<td><input type="number" step="0.1" data-ef="thickness" value="' + e.thickness + '"></td>' +
        '<td><input type="number" step="0.5" data-ef="price" value="' + e.price + '"></td>' +
        '<td><button class="mini danger" data-deledge="' + i + '">×</button></td>' +
      '</tr>';
    }).join('');

    var st = S.settings;
    var setRow = function (k, label) {
      return '<label>' + t(label) + '<input type="number" step="1" data-sf="' + k + '" value="' + st[k] + '"></label>';
    };

    $('view-materials').innerHTML =
      '<div class="card"><h2>' + t('materials') + '</h2>' +
        '<div class="tablewrap"><table class="mtable"><thead><tr>' +
          ['matName', 'matType', 'code', 'color', 'thickness', 'sheetW', 'sheetH', 'price', 'grainFlag', 'kerf', 'trim', ''].map(function (k) { return '<th>' + t(k) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<button class="btn ghost" id="addMat">+ ' + t('addMaterial') + '</button>' +
      '</div>' +
      '<div class="card"><h2>' + t('edges') + '</h2>' +
        '<div class="tablewrap"><table class="mtable"><thead><tr><th>' + t('edgeName') + '</th><th>' + t('color') + '</th><th>' + t('edgeThk') + '</th><th>' + t('edgePrice') + '</th><th></th></tr></thead><tbody>' + erows + '</tbody></table></div>' +
        '<button class="btn ghost" id="addEdge">+ ' + t('addEdge') + '</button>' +
      '</div>' +
      '<div class="card"><h2>' + t('hardware') + '</h2>' +
        '<div class="tablewrap"><table class="mtable"><thead><tr><th>' + t('hwName') + '</th><th>' + t('hwUnit') + '</th><th>' + t('hwPrice') + '</th><th>' + t('hwBasis') + '</th><th>' + t('hwVal') + '</th><th></th></tr></thead><tbody>' +
        (S.hardware || []).map(function (h, i) {
          var bases = [['hingePerLeaf', 'bHinge'], ['perLeaf', 'bLeaf'], ['perSlide', 'bSlide'], ['perShelf', 'bShelf'], ['perCompartment', 'bComp'], ['perUnit', 'bUnit'], ['perUnitNoPlinth', 'bNoPlinth'], ['manual', 'bManual']];
          return '<tr data-h="' + i + '">' +
            '<td><input data-hf="nameAr" value="' + esc(h.nameAr) + '"></td>' +
            '<td><input data-hf="unitAr" value="' + esc(h.unitAr || '') + '"></td>' +
            '<td><input type="number" step="0.5" data-hf="price" value="' + (h.price || 0) + '"></td>' +
            '<td><select data-hf="basis">' + bases.map(function (b) { return '<option value="' + b[0] + '"' + (h.basis === b[0] ? ' selected' : '') + '>' + t(b[1]) + '</option>'; }).join('') + '</select></td>' +
            '<td><input type="number" step="1" data-hf="val" value="' + (h.basis === 'perSlide' ? (h.size || 0) : (h.factor || 1)) + '"></td>' +
            '<td><button class="mini danger" data-delhw="' + i + '">×</button></td></tr>';
        }).join('') + '</tbody></table></div>' +
        '<button class="btn ghost" id="addHw">+ ' + t('addHw') + '</button></div>' +
      '<div class="card"><h2>' + t('offcuts') + '</h2><p class="hint">' + t('offcutsHint') + '</p>' +
        '<div class="tablewrap"><table class="mtable"><thead><tr><th>' + t('material') + '</th><th>' + t('w') + '</th><th>' + t('h') + '</th><th>' + t('qty') + '</th><th></th></tr></thead><tbody>' +
        (S.offcuts || []).map(function (o, i) {
          return '<tr data-o="' + i + '">' +
            '<td><select data-of="mat">' + S.materials.map(function (m) { return '<option value="' + m.id + '"' + (m.id === o.mat ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('') + '</select></td>' +
            '<td><input type="number" data-of="w" value="' + (o.w || 0) + '"></td>' +
            '<td><input type="number" data-of="h" value="' + (o.h || 0) + '"></td>' +
            '<td><input type="number" data-of="qty" value="' + (o.qty || 1) + '"></td>' +
            '<td><button class="mini danger" data-deloff="' + i + '">×</button></td></tr>';
        }).join('') + '</tbody></table></div>' +
        '<button class="btn ghost" id="addOff">+ ' + t('offcuts') + '</button></div>' +
      '<div class="card"><h2>' + t('settings') + '</h2><div class="grid">' +
        setRow('plinthH', 'plinthH') + setRow('railW', 'railW') + setRow('shelfSetback', 'shelfSetback') +
        setRow('slideClear', 'slideClear') + setRow('drawerBoxH', 'drawerBoxH') + setRow('drawerDepthCut', 'drawerDepthCut') +
        setRow('stiffenOver', 'stiffenOver') + setRow('minOffcut', 'minOffcut') + setRow('cuttingCost', 'cuttingCostPerSheet') + setRow('edgeWaste', 'edgeWaste') +
      '</div><button class="btn ghost" id="resetAll">' + t('reset') + '</button></div>';
  }

  /* ---------------- عرض النتائج ---------------- */

  function renderResults() {
    var h = '';
    if (!last.parts.length) {
      $('view-results').innerHTML = '<div class="card"><p>' + t('noResults') + '</p></div>';
      return;
    }
    var cur = t('currency');
    h += '<div class="card kpis">' +
      '<div><span>' + last.totals.count + '</span>' + t('totalParts') + '</div>' +
      '<div><span>' + last.sheets + '</span>' + t('totalSheets') + '</div>' +
      '<div><span>' + last.util.toFixed(1) + '%</span>' + t('util') + '</div>' +
      '<div><span>' + last.waste.toFixed(1) + '%</span>' + t('waste') + '</div>' +
      '<div><span>' + money(last.costs.total) + '</span>' + t('totalCost') + ' (' + cur + ')</div>' +
      '</div>';

    var failedAll = [];
    last.nest.forEach(function (g) { (g.failed || []).forEach(function (f) { failedAll.push(f); }); });
    if (failedAll.length) {
      h += '<div class="card errs"><strong>' + t('failPart') + '</strong><ul>' + failedAll.map(function (f) {
        return '<li>' + esc(f.code) + ' — ' + esc(S.lang === 'en' ? f.nameEn : f.nameAr) + ' ' + fmt(f.w) + '×' + fmt(f.h) + '</li>';
      }).join('') + '</ul></div>';
    }

    if (last.errors.length) {
      h += '<div class="card errs"><strong>' + t('warnings') + '</strong><ul>' + last.errors.map(function (e) {
        return '<li>' + esc(e.unit.name) + ': ' + esc(e.msg[S.lang] || e.msg.ar) + '</li>';
      }).join('') + '</ul></div>';
    }

    // أطوال الحواف
    if (last.edgeTot.length) {
      h += '<div class="card"><h2>' + t('edgeTotals') + '</h2><table><thead><tr><th>' + t('type2') + '</th><th>' + t('thickness') + '</th><th>' + t('meters') + '</th><th>' + t('edgeCost') + '</th></tr></thead><tbody>' +
        last.edgeTot.map(function (e) {
          return '<tr><td>' + esc(e.name) + '</td><td>' + e.thickness + ' mm</td><td class="num">' + e.meters.toFixed(1) + '</td><td class="num">' + money(e.cost) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }

    if (last.hw && last.hw.length) {
      h += '<div class="card"><h2>' + t('hardware') + '</h2><table><thead><tr><th>' + t('hwName') + '</th><th>' + t('qty') + '</th><th>' + t('hwUnit') + '</th><th>' + t('hwPrice') + '</th><th>' + t('hwCost') + '</th></tr></thead><tbody>' +
        last.hw.map(function (x) {
          return '<tr><td>' + esc(S.lang === 'en' ? (x.nameEn || x.nameAr) : x.nameAr) + '</td><td class="num">' + x.qty + '</td><td>' + esc(S.lang === 'en' ? (x.unitEn || '') : (x.unitAr || '')) + '</td><td class="num">' + money(x.price) + '</td><td class="num">' + money(x.cost) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }

    // لكل خامة
    last.nest.forEach(function (g) {
      h += '<div class="card group"><h2>' + esc(g.mat.name) + ' — ' + g.mat.thickness + ' mm — ' + g.sheets + ' ' + t('sheets') + '</h2>' +
        '<div class="gstats"><span>' + t('util') + ': ' + g.util.toFixed(1) + '%</span><span>' + t('waste') + ': ' + g.waste.toFixed(1) + '%</span>' +
        '<span>' + t('boardCost') + ': ' + money(g.sheets * g.mat.price) + ' ' + cur + '</span>' +
        '<span>' + t('strategy') + ': ' + esc(g.strategy) + '</span></div>';
      g.bins.forEach(function (bin, bi) {
        h += '<div class="sheet">' +
          '<div class="sheet-head"><strong>' + t('sheet') + ' ' + (bi + 1) + '</strong>' +
          '<span>' + fmt(bin.w) + ' × ' + fmt(bin.h) + ' mm</span>' +
          '<span>' + t('utilization') + ': ' + bin.util.toFixed(1) + '%</span>' +
          (bin.isOffcut ? '<span class="tag">' + t('offcuts') + '</span>' : '') +
          '<button class="mini zoombtn" data-zoom="' + esc(g.mat.id) + ':' + bi + '">' + t('z') + '</button>' +
          '</div>' + sheetSVG(g, bin, bi) +
          '<ol class="sheetlist">' + bin.items.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; }).map(function (it) {
            return '<li><span class="no">' + esc(it.part.code) + '</span> ' + esc(S.lang === 'en' ? it.part.nameEn : it.part.nameAr) + ' — ' + fmt(it.w) + '×' + fmt(it.h) + ' mm · ' + esc(it.part.unit) + (it.rot ? ' · ⟳' : '') + '</li>';
          }).join('') + '</ol></div>';
      });
      h += '</div>';
    });

    // بواقي
    var offs = [];
    last.nest.forEach(function (g) { g.offcutsOut.forEach(function (o) { offs.push({ mat: g.mat.name, sheet: o.sheet, w: o.w, h: o.h }); }); });
    if (offs.length) {
      h += '<div class="card"><h2>' + t('offcuts') + '</h2><p class="hint">' + t('offcutsHint') + '</p><table><thead><tr><th>' + t('material') + '</th><th>' + t('sheet') + '</th><th>' + t('size') + '</th></tr></thead><tbody>' +
        offs.map(function (o) { return '<tr><td>' + esc(o.mat) + '</td><td>' + o.sheet + '</td><td class="num">' + o.w + ' × ' + o.h + '</td></tr>'; }).join('') +
        '</tbody></table></div>';
    }

    // قائمة القطع
    h += '<div class="card"><h2>' + t('partsTable') + '</h2><div class="tablewrap"><table><thead><tr><th>' + t('code') + '</th><th>' + t('part') + '</th><th>' + t('unit') + '</th><th>' + t('size') + '</th><th>' + t('qty') + '</th><th>' + t('material') + '</th><th>' + t('edges') + '</th></tr></thead><tbody>' +
      last.parts.map(function (p) {
        var m = E.byId(S.materials, p.mat);
        return '<tr><td>' + esc(p.codes.join(', ')) + '</td><td>' + esc(S.lang === 'en' ? p.nameEn : p.nameAr) + '</td><td>' + esc(p.unit) + '</td><td class="num">' + fmt(p.w) + ' × ' + fmt(p.h) + '</td><td class="num">' + p.qty + '</td><td>' + esc(m.name) + '</td><td>' + edgeLabel(p) + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';

    // التكاليف
    h += '<div class="card costs"><h2>' + t('totalCost') + '</h2><table><tbody>' +
      '<tr><td>' + t('boardCost') + '</td><td class="num">' + money(last.costs.boards) + ' ' + cur + '</td></tr>' +
      '<tr><td>' + t('edgeCost') + '</td><td class="num">' + money(last.costs.edge) + ' ' + cur + '</td></tr>' +
      '<tr><td>' + t('cuttingCost') + '</td><td class="num">' + money(last.costs.cutting) + ' ' + cur + '</td></tr>' +
      '<tr><td>' + t('hwCost') + '</td><td class="num">' + money(last.costs.hardware || 0) + ' ' + cur + '</td></tr>' +
      '<tr class="total"><td>' + t('totalCost') + '</td><td class="num">' + money(last.costs.total) + ' ' + cur + '</td></tr>' +
      '</tbody></table></div>';

    // ملصقات
    h += '<div class="card labels"><h2>' + t('labels') + '</h2><p class="hint">' + t('labelsHint') + '</p><div class="labelgrid">';
    var sheetOf = {};
    last.nest.forEach(function (g) {
      g.bins.forEach(function (bin, bi) { bin.items.forEach(function (it) { sheetOf[it.part.code] = bi + 1; }); });
    });
    last.parts.forEach(function (p) {
      for (var k = 0; k < Math.min(p.qty, 60); k++) {
        h += '<div class="lbl">' +
          '<div class="lbl-top">' + esc(S.project.name || '—') + ' · ' + esc(S.project.client || '—') + '</div>' +
          '<div class="lbl-code">' + esc(p.codes[0]) + '</div>' +
          L.svg(p.codes[0]) +
          '<div class="lbl-main">' + esc(S.lang === 'en' ? p.nameEn : p.nameAr) + ' · ' + esc(p.unit) + '</div>' +
          '<div class="lbl-size">' + fmt(p.w) + ' × ' + fmt(p.h) + ' mm</div>' +
          '<div class="lbl-sub">' + esc(E.byId(S.materials, p.mat).name) + ' · ' + t('sheet') + ' ' + (sheetOf[p.codes[0]] || '-') + ' · ' + (p.edgeId ? esc((S.edges.filter(function (e) { return e.id === p.edgeId; })[0] || {}).name || '') : '') + '</div>' +
        '</div>';
      }
    });
    h += '</div></div>';

    $('view-results').innerHTML = h;
  }

  function refresh() {
    compute();
    renderResults();
  }

  /* ---------------- الأحداث ---------------- */

  function setView(v) {
    view = v;
    Array.prototype.forEach.call(document.querySelectorAll('.tabbtn'), function (b) { b.classList.toggle('on', b.dataset.view === v); });
    ['units', 'materials', 'results'].forEach(function (k) {
      $('view-' + k).hidden = (k !== v);
    });
    try { history.replaceState(null, '', '#' + v); } catch (e) {}
    if (v === 'results') refresh();
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.tabbtn');
      if (b) { setView(b.dataset.view); return; }
      if (e.target.id === 'langBtn') {
        S.lang = S.lang === 'ar' ? 'en' : 'ar';
        document.documentElement.lang = S.lang;
        document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
        $('langBtn').textContent = S.lang === 'ar' ? 'English' : 'العربية';
        save(); renderUnits(); renderMaterials(); refresh(); return;
      }
      if (e.target.id === 'addUnit') {
        var tp = $('newType').value;
        var n2 = S.project.units.length + 1;
        S.project.units.push(mkUnit(tp, 'U' + n2));
        save(); renderUnits(); refresh(); return;
      }
      var du = e.target.closest('[data-delunit]');
      if (du) { S.project.units.splice(parseInt(du.dataset.delunit, 10), 1); save(); renderUnits(); refresh(); return; }
      var ac = e.target.closest('[data-addcomp]');
      if (ac) { var ui = parseInt(ac.dataset.addcomp, 10); S.project.units[ui].comps.push({ shelves: 1, drawers: 0, doors: 0, width: null }); save(); renderUnits(); refresh(); return; }
      var dc = e.target.closest('[data-delcomp]');
      if (dc) {
        var card = dc.closest('.unit');
        var i2 = parseInt(card.dataset.i, 10);
        S.project.units[i2].comps.splice(parseInt(dc.dataset.delcomp, 10), 1);
        if (!S.project.units[i2].comps.length) S.project.units[i2].comps.push({ shelves: 0, drawers: 0, doors: 1, width: null });
        save(); renderUnits(); refresh(); return;
      }
      var dm = e.target.closest('[data-delmat]');
      if (dm) { if (S.materials.length > 1) { S.materials.splice(parseInt(dm.dataset.delmat, 10), 1); save(); renderMaterials(); refresh(); } return; }
      var de = e.target.closest('[data-deledge]');
      if (de) { S.edges.splice(parseInt(de.dataset.deledge, 10), 1); save(); renderMaterials(); refresh(); return; }
      if (e.target.id === 'addMat') {
        S.materials.push({ id: uid('mat'), name: 'لوح جديد', type: 'MDF', supplier: '', code: '', color: '', thickness: 18, sheetW: 2440, sheetH: 1220, price: 0, grain: true, kerf: 4, trim: 5 });
        save(); renderMaterials(); return;
      }
      if (e.target.id === 'addHw') {
        S.hardware = S.hardware || [];
        S.hardware.push({ id: uid('hw'), nameAr: 'بند جديد', nameEn: 'New item', unitAr: 'قطعة', unitEn: 'pc', price: 0, basis: 'perUnit', factor: 1, size: 0 });
        save(); renderMaterials(); refresh(); return;
      }
      var dhw = e.target.closest('[data-delhw]');
      if (dhw) { S.hardware.splice(parseInt(dhw.dataset.delhw, 10), 1); save(); renderMaterials(); refresh(); return; }
      if (e.target.id === 'addOff') {
        S.offcuts = S.offcuts || [];
        S.offcuts.push({ mat: S.materials[0].id, w: 600, h: 400, qty: 1 });
        save(); renderMaterials(); return;
      }
      var dof = e.target.closest('[data-deloff]');
      if (dof) { S.offcuts.splice(parseInt(dof.dataset.deloff, 10), 1); save(); renderMaterials(); refresh(); return; }
      if (e.target.id === 'addEdge') {
        S.edges.push({ id: uid('edge'), name: 'شريط جديد', color: '', thickness: 1, price: 0 });
        save(); renderMaterials(); return;
      }
      if (e.target.id === 'resetAll') {
        if (confirm(S.lang === 'ar' ? 'ترجع كل البيانات للافتراضي؟' : 'Reset everything to defaults?')) {
          S = defaults(); save(); renderUnits(); renderMaterials(); refresh();
        }
        return;
      }
      var zb = e.target.closest('[data-zoom]');
      if (zb) {
        var sh = zb.closest('.sheet');
        var svg = sh ? sh.querySelector('svg.sheetd') : null;
        if (svg) {
          var ov = document.createElement('div');
          ov.className = 'zoomov';
          ov.innerHTML = '<div class="zoominner">' + svg.outerHTML + '</div>';
          ov.addEventListener('click', function () { ov.remove(); });
          document.body.appendChild(ov);
        }
        return;
      }
      if (e.target.id === 'expCsv') { exportCsv(); return; }
      if (e.target.id === 'expXls') { exportXls(); return; }
      if (e.target.id === 'doPrint') { window.print(); return; }
    });

    document.addEventListener('input', function (e) {
      var el = e.target;
      if (el.id === 'projName') { S.project.name = el.value; save(); return; }
      if (el.id === 'projClient') { S.project.client = el.value; save(); return; }
      var card = el.closest('.unit');
      if (card) {
        var i = parseInt(card.dataset.i, 10);
        var u = S.project.units[i];
        var f = el.dataset.f;
        if (f) {
          if (f === 'type') {
            u.type = el.value;
            var tp = null;
            for (var k = 0; k < D.TYPES.length; k++) if (D.TYPES[k].id === u.type) tp = D.TYPES[k];
            if (tp) { u.w = tp.def.w; u.h = tp.def.h; u.d = tp.def.d; u.name = tp[S.lang] || tp.ar; }
            save(); renderUnits(); refresh(); return;
          }
          u[f] = (f === 'name' || f === 'code' || f === 'bodyMat' || f === 'backMat' || f === 'doorMat' || f === 'assembly' || f === 'backMode' || f === 'doorType' || f === 'grain' || f === 'edgeBody' || f === 'edgeDoor') ? el.value : n(el.value);
          save();
          var prev = card.querySelector('.u-preview');
          if (prev) prev.innerHTML = elevSVG(u, E.buildUnitParts(u, { materials: S.materials, settings: S.settings }));
          var foot = card.querySelector('.u-foot');
          if (foot) {
            var r2 = E.buildUnitParts(u, { materials: S.materials, settings: S.settings });
            foot.textContent = r2.parts.reduce(function (s, p) { return s + p.qty; }, 0) + ' ' + t('partsCount');
          }
          clearTimeout(refresh._t);
          refresh._t = setTimeout(refresh, 250);
          return;
        }
        var compEl = el.closest('.comp');
        if (compEl) {
          var ci = parseInt(compEl.dataset.c, 10);
          var cf = el.dataset.f;
          S.project.units[i].comps[ci][cf] = (cf === 'width') ? (el.value === '' ? null : n(el.value)) : n(el.value);
          save();
          clearTimeout(refresh._t);
          refresh._t = setTimeout(refresh, 250);
          return;
        }
      }
      var hrow = el.closest('tr[data-h]');
      if (hrow && el.dataset.hf) {
        var hi = parseInt(hrow.dataset.h, 10);
        var hf = el.dataset.hf;
        var item = S.hardware[hi];
        if (hf === 'val') {
          if (item.basis === 'perSlide') item.size = n(el.value); else item.factor = n(el.value);
        } else if (hf === 'price') {
          item.price = n(el.value);
        } else {
          item[hf] = el.value;
        }
        save(); clearTimeout(refresh._t); refresh._t = setTimeout(refresh, 250); return;
      }
      var orow = el.closest('tr[data-o]');
      if (orow && el.dataset.of) {
        var oi = parseInt(orow.dataset.o, 10);
        var of = el.dataset.of;
        S.offcuts[oi][of] = (of === 'mat') ? el.value : n(el.value);
        save(); clearTimeout(refresh._t); refresh._t = setTimeout(refresh, 250); return;
      }
      var row = el.closest('tr[data-i]');
      if (row && el.dataset.mf) {
        var mi = parseInt(row.dataset.i, 10);
        var mf = el.dataset.mf;
        S.materials[mi][mf] = (mf === 'grain') ? el.checked : (['thickness', 'sheetW', 'sheetH', 'price', 'kerf', 'trim'].indexOf(mf) >= 0 ? n(el.value) : el.value);
        save(); clearTimeout(refresh._t); refresh._t = setTimeout(refresh, 250); return;
      }
      if (row && el.dataset.ef) {
        var ei = parseInt(row.dataset.i, 10);
        var ef = el.dataset.ef;
        S.edges[ei][ef] = (ef === 'thickness' || ef === 'price') ? n(el.value) : el.value;
        save(); clearTimeout(refresh._t); refresh._t = setTimeout(refresh, 250); return;
      }
      if (el.dataset.sf) {
        S.settings[el.dataset.sf] = n(el.value);
        save(); clearTimeout(refresh._t); refresh._t = setTimeout(refresh, 250);
      }
    });
  }

  /* ---------------- التصدير ---------------- */

  function exportCsv() {
    var rows = [['code', 'part_ar', 'part_en', 'unit', 'width_mm', 'height_mm', 'qty', 'material', 'thickness', 'grain_locked', 'edges', 'sheet']];
    var sheetOf = {};
    last.nest.forEach(function (g) { g.bins.forEach(function (bin, bi) { bin.items.forEach(function (it) { sheetOf[it.part.code] = bi + 1; }); }); });
    last.parts.forEach(function (p) {
      var m = E.byId(S.materials, p.mat);
      rows.push([p.codes.join('|'), p.nameAr, p.nameEn, p.unit, p.w, p.h, p.qty, m.name, m.thickness, p.grainLocked ? 1 : 0, (p.edge ? (p.edge.l + p.edge.s) : 0), sheetOf[p.codes[0]] || '']);
    });
    X.download('katining-parts.csv', 'text/csv', X.toCSV(rows));
  }

  function exportXls() {
    var parts = [['code', 'part', 'unit', 'w', 'h', 'qty', 'material', 'thickness', 'edges', 'sheet']];
    var sheetOf = {};
    last.nest.forEach(function (g) { g.bins.forEach(function (bin, bi) { bin.items.forEach(function (it) { sheetOf[it.part.code] = bi + 1; }); }); });
    last.parts.forEach(function (p) {
      var m = E.byId(S.materials, p.mat);
      parts.push([p.codes.join('|'), S.lang === 'en' ? p.nameEn : p.nameAr, p.unit, p.w, p.h, p.qty, m.name, m.thickness, (p.edge ? (p.edge.l + p.edge.s) : 0), sheetOf[p.codes[0]] || '']);
    });
    var sheets = [['material', 'thickness', 'sheets', 'used_mm2', 'util_%', 'waste_%', 'cost']];
    last.nest.forEach(function (g) { sheets.push([g.mat.name, g.mat.thickness, g.sheets, Math.round(g.usedArea), +g.util.toFixed(1), +g.waste.toFixed(1), +(g.sheets * g.mat.price).toFixed(2)]); });
    var edges = [['edge', 'thickness', 'meters', 'cost']];
    last.edgeTot.forEach(function (e) { edges.push([e.name, e.thickness, +e.meters.toFixed(2), +e.cost.toFixed(2)]); });
    var xml = X.toExcel([
      { name: 'Cut list', rows: parts },
      { name: 'Boards', rows: sheets },
      { name: 'Edges', rows: edges }
    ]);
    X.download('katining.xls', 'application/vnd.ms-excel', xml);
  }

  /* ---------------- البداية ---------------- */

  function init() {
    load();
    if (!S.lang) S.lang = 'ar';
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    $('langBtn').textContent = S.lang === 'ar' ? 'English' : 'العربية';
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $('hdrTitle').textContent = t('app');
    bind();
    renderUnits();
    renderMaterials();
    compute();
    renderResults();
    var h = (location.hash || '').replace('#', '');
    setView(h === 'materials' || h === 'results' ? h : 'units');
    var tb = $('toolbar');
    tb.innerHTML = '<button class="mini" id="expCsv">' + t('csv') + '</button>' +
      '<button class="mini" id="expXls">' + t('excel') + '</button>' +
      '<button class="mini" id="doPrint">' + t('print') + '</button>';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
