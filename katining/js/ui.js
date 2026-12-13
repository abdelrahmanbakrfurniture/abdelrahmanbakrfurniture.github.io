/* واجهة التطبيق */
(function (global) {
  'use strict';

  var D = global.KAT_DATA, E = global.KAT_ENGINE, N = global.KAT_NEST, R = global.KAT_REPORT, L = global.KAT_LABEL, X = global.KAT_EXPORT, PD = global.KAT_PDF, V3 = global.KAT_3D, P = global.KAT_PRICES;
  var LS_KEY = 'katining.v1';

  var I18N = {
    ar: {
      app: 'نظام الكاتينج وتحسين التقطيع', brand: 'Abdelrahman Bakr Furniture',
      units: 'الوحدات', materials: 'الخامات والألواح', results: 'الكاتينج والتقطيع',
      projectName: 'اسم المشروع', clientName: 'اسم العميل', cm: 'سم',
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
      grainDir: 'اتجاه عرق اللوح', grainLen: 'بالطول', grainWid: 'بالعرض', grainAxis: 'اتجاه العرق',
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
      pdfReport: 'تحميل PDF — التقرير', pdfLabels: 'تحميل PDF — الملصقات',
      saveProject: 'حفظ المشروع في ملف', openProject: 'فتح مشروع من ملف',
      fileReady: 'الملف جاهز', dlShare: 'مشاركة / حفظ', dlSave: 'تحميل', dlOpen: 'فتح الملف',
      fileHint: 'لو الملف مانزلش: اضغط ⋯ فوق ← «Open in Safari» أو «Open in Chrome»، افتح اللينك من هناك وبعدين اضغط تحميل.',
      importTitle: 'فتح مشروع من ملف', importHint: 'اختار ملف المشروع (.json) اللي وصلك، أو الصق نصه هنا.',
      pickFile: 'اختيار ملف', importGo: 'استيراد', pasteHere: 'الصق نص المشروع هنا…',
      imported: 'تم فتح المشروع', preparing: 'بيتجهز الملف…', confirmReplace: 'المشروع الحالي هيتستبدل باللي في الملف. تكمل؟',
      pickOrPaste: 'اختار ملف أو الصق نص المشروع الأول.', close: 'إغلاق',
      drawerSizes: 'مقاسات الأدراج', addDrawer: 'إضافة درج', drHeight: 'الارتفاع (سم)', drDepth: 'العمق (سم)',
      auto2: 'تلقائي', drSpace: 'المساحة', drAutoN: 'تلقائي بـ', drFits: 'مظبوط — المساحة',
      drOver: 'زيادة عن المساحة', drLeft: 'متبقي فاضي', drUnit: 'سم',
      draftUnit: 'مقاس مبدئي (مسودة)', noteUnit: 'سؤال مفتوح على الوحدة…',
      noBottom: 'بدون قاعدة سفلية (راكبة على الوحدة اللي تحتها)',
      noteProject: 'سؤال مفتوح على المشروع', noteProjectPh: 'أي حاجة لسه محتاجة تأكيد منه…',
      draftBadge: 'مسودة — مش للتصنيع', draftOpen: 'مشروع مسودة', draftClear: 'مفيش بنود مفتوحة في البرنامج',
      draftSignoff: 'ده مش اعتماد للورشة — راجع المقاسات وحط علامتك على الرسم قبل التقطيع.',
      draftHint: 'أي بند مفتوح تحت بيخلي كل التصدير مكتوب عليه «مسودة — مش للتصنيع» لحد ما يتحل.',
      goUnit: 'اذهب للوحدة', blockedTitle: 'قطع أكبر من اللوح — مش هتتقطع',
      blockedHint: 'مفيش أي قطعة بتتصغر لوحدها. اختار: لوح أكبر، أو تقسيم معتمد، أو تعديل الوحدة.',
      elev: 'الرسم التوضيحي', wallNo: 'الحيطة', appliance: 'الجهاز في الوحدة', ceiling: 'ارتفاع السقف (سم)',
      printElev: 'طباعة الرسم', elevNone: 'بدون جهاز', baseH: 'الارتفاع عن الأرض (سم)',
      v3d: 'معاينة 3D', run3d: 'الصف كله (بالترتيب)', unit3d: 'وحدة واحدة',
      openDoors: 'فتح الضلف والأدراج', hideDoors: 'إخفاء الضلف', reset3d: 'إعادة ضبط',
      hint3d: 'اسحب بإصبع للتدوير، إصبعين للتقريب والتحريك. المقاسات بالمليمتر.',
      z: 'تكبير', eAll: 'الأربعة', eFront: 'الأمامي', eFrontSides: 'أمامي + جانبين', eEnds: 'الجانبين', eLongs: 'أمامي وخلفي', eBack: 'الخلفي', eLeft: 'يمين', eRight: 'شمال',
      priceList: 'قائمة الأسعار', priceListHint: 'الأسعار اللي تحت افتراضية. استورد ملف أسعار من عندك فيتخزن على جهازك لوحده — السايت نفسه بيفضل بالأسعار الافتراضية لأي حد ما استوردش.',
      priceImport: 'استيراد قائمة أسعار', priceExport: 'تصدير قائمة الأسعار', priceClear: 'مسح القائمة',
      priceValidTo: 'الأسعار سارية حتى', priceExpired: 'الأسعار منتهية من', priceNoDate: 'قائمة الأسعار من غير تاريخ صلاحية',
      priceDays: 'يوم', priceValidDays: 'فاضل', priceImported: 'تم استيراد قائمة الأسعار',
      priceItems: 'بند', priceUnitCol: 'الوحدة', pricePerSheet: 'لوح', pricePerRoll: 'لفة', pricePerM: 'متر',
      priceAssumed: 'طول اللفة مفترض — عدّله لو مختلف', priceImportTitle: 'استيراد قائمة أسعار',
      priceImportHint: 'اختار ملف الأسعار (.json) اللي على جهازك، أو الصق نصه هنا.',
      pricePasteHere: 'الصق نص قائمة الأسعار هنا…', priceConfirmClear: 'تمسح قائمة الأسعار وترجع للأسعار الافتراضية؟',
      priceCleared: 'تم مسح القائمة — رجعنا للأسعار الافتراضية', priceExpiredHint: 'حدّث الأسعار قبل ما تسعّر شغل جديد.',
      priceNoDateHint: 'حط تاريخ في الملف عشان يفتكرك.',
      edgeUnit: 'الوحدة', edgeRollLen: 'طول اللفة (م)', edgePerMeter: 'متر', edgePerRoll: 'لفة',
      priceNeedRoll: 'حدّد طول اللفة عشان تكلفة الشريط تتحسب'
    },
    en: {
      app: 'Cutting list & optimization', brand: 'Abdelrahman Bakr Furniture',
      units: 'Units', materials: 'Materials & boards', results: 'Cutting & nesting',
      projectName: 'Project', clientName: 'Client', cm: 'cm',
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
      grainDir: 'Sheet grain', grainLen: 'Lengthwise', grainWid: 'Crosswise', grainAxis: 'Grain direction',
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
      pdfReport: 'Download PDF — report', pdfLabels: 'Download PDF — labels',
      saveProject: 'Save project to file', openProject: 'Open project from file',
      fileReady: 'File ready', dlShare: 'Share / save', dlSave: 'Download', dlOpen: 'Open file',
      fileHint: 'If nothing downloaded: tap the ... at the top, choose "Open in Safari" or "Open in Chrome", open the link there, then press Download.',
      importTitle: 'Open project from file', importHint: 'Pick the project file (.json) you received, or paste its text here.',
      pickFile: 'Choose file', importGo: 'Import', pasteHere: 'Paste the project text here...',
      imported: 'Project loaded', preparing: 'Preparing the file...', confirmReplace: 'The current project will be replaced. Continue?',
      pickOrPaste: 'Choose a file or paste the project text first.', close: 'Close',
      drawerSizes: 'Drawer sizes', addDrawer: 'Add drawer', drHeight: 'Height (cm)', drDepth: 'Depth (cm)',
      auto2: 'auto', drSpace: 'Space', drAutoN: 'auto at', drFits: 'Fits - space',
      drOver: 'Over the space by', drLeft: 'Left over', drUnit: 'cm',
      draftUnit: 'Provisional size (draft)', noteUnit: 'Open question on this unit...',
      noBottom: 'No bottom panel (sits on the unit below)',
      noteProject: 'Open question on the project', noteProjectPh: 'Anything still waiting for his confirmation...',
      draftBadge: 'DRAFT — not for production', draftOpen: 'Project is a draft', draftClear: 'No open flags in the app',
      draftSignoff: 'This is not a production sign-off - review the dimensions and mark the drawing before cutting.',
      draftHint: 'Any open item below marks every export "DRAFT - not for production" until it is cleared.',
      goUnit: 'Go to unit', blockedTitle: 'Parts bigger than the board - they will not be cut',
      blockedHint: 'No part is ever shrunk automatically. Choose: a bigger board, an approved split, or redesign the unit.',
      elev: 'Elevation', wallNo: 'Wall', appliance: 'Appliance in unit', ceiling: 'Ceiling height (cm)',
      printElev: 'Print elevation', elevNone: 'No appliance', baseH: 'Height above floor (cm)',
      v3d: '3D preview', run3d: 'Whole run (in order)', unit3d: 'Single unit',
      openDoors: 'Open doors & drawers', hideDoors: 'Hide doors', reset3d: 'Reset view',
      hint3d: 'Drag with one finger to rotate, two fingers to zoom and pan. Sizes in mm.',
      z: 'Zoom', eAll: 'All 4', eFront: 'Front', eFrontSides: 'Front + ends', eEnds: 'Ends', eLongs: 'Front + back', eBack: 'Back', eLeft: 'Left', eRight: 'Right',
      priceList: 'Price list', priceListHint: 'The prices below are generic defaults. Import your own price file and it stays on your device - the site keeps working on defaults for anyone who never imports.',
      priceImport: 'Import price list', priceExport: 'Export price list', priceClear: 'Clear list',
      priceValidTo: 'Prices valid to', priceExpired: 'Prices expired on', priceNoDate: 'Price list has no validity date',
      priceDays: 'days', priceValidDays: 'days left', priceImported: 'Price list imported',
      priceItems: 'items', priceUnitCol: 'Unit', pricePerSheet: 'sheet', pricePerRoll: 'roll', pricePerM: 'm',
      priceAssumed: 'roll length assumed - edit if different', priceImportTitle: 'Import price list',
      priceImportHint: 'Pick the price file (.json) on your device, or paste its text here.',
      pricePasteHere: 'Paste the price list text here...', priceConfirmClear: 'Clear the price list and go back to default prices?',
      priceCleared: 'List cleared - back to default prices', priceExpiredHint: 'Refresh prices before costing a new job.',
      priceNoDateHint: 'Add a date in the file so it reminds you.',
      edgeUnit: 'Unit', edgeRollLen: 'Roll length (m)', edgePerMeter: 'm', edgePerRoll: 'roll',
      priceNeedRoll: 'Set the roll length so the edge cost can be worked out'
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
  // المدخلات بالسنتيمتر والداخل كله بالمليمتر
  function mm2cm(v) { var c = (parseFloat(v) || 0) / 10; return Math.round(c * 100) / 100; }
  function cm2mm(v) { return Math.round((parseFloat(v) || 0) * 100) / 10; }
  function setHint(el, mm) {
    var pn = el.parentNode;
    var h = pn ? pn.querySelector('.mmhint') : null;
    if (h) h.textContent = (mm || mm === 0) ? fmt(mm) + ' ' + t('mm') : '';
  }
  function dimField(key, field, mm, extra) {
    return '<label>' + t(key) + ' (' + t('cm') + ')<span class="cw">' +
      '<input type="number" step="0.1" inputmode="decimal" data-f="' + field + '"' + (extra || '') +
      ' value="' + mm2cm(mm) + '"><i class="mmhint">' + fmt(mm) + ' ' + t('mm') + '</i></span></label>';
  }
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
      doorGap: 3, drawerGap: 3, wall: 1, base: typeId === 'kitchenWall' ? 1450 : 0, appliance: '',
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
  function saveNow() {
    clearTimeout(saveTimer);
    try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) {}
  }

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
        if (c.fhs && c.fhs.length) {
          var yb = H - lay.plinthH, acc2 = 0;
          for (var q = 0; q < c.fhs.length - 1; q++) {
            acc2 += (c.fhs[q] || 0) + (c.dgap || 0);
            var dy = yb - acc2;
            s.push('<line x1="' + c.x + '" y1="' + dy + '" x2="' + (c.x + c.w) + '" y2="' + dy + '" stroke="#7b1e2b" stroke-width="' + (sw * 1.2) + '" stroke-dasharray="' + (sw * 3) + ' ' + (sw * 3) + '"/>');
          }
        } else {
          for (var q2 = 1; q2 < c.drawers; q2++) {
            var dy2 = (H - lay.plinthH) * q2 / c.drawers;
            s.push('<line x1="' + c.x + '" y1="' + dy2 + '" x2="' + (c.x + c.w) + '" y2="' + dy2 + '" stroke="#7b1e2b" stroke-width="' + (sw * 1.2) + '" stroke-dasharray="' + (sw * 3) + ' ' + (sw * 3) + '"/>');
          }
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
    // اتجاه عرق اللوح كله: سهم خفيف على محور العرق
    var gd2 = (g.mat && g.mat.grainDir) || 'length';
    var ax1 = gd2 === 'width' ? W / 2 : 0, ay1 = gd2 === 'width' ? 0 : H / 2;
    var ax2 = gd2 === 'width' ? W / 2 : W, ay2 = gd2 === 'width' ? H : H / 2;
    s.push('<line x1="' + ax1 + '" y1="' + ay1 + '" x2="' + ax2 + '" y2="' + ay2 + '" stroke="#7b1e2b" stroke-width="' + (sw * 3) + '" stroke-dasharray="' + (sw * 14) + ' ' + (sw * 12) + '" opacity="0.28"/>');
    s.push('<text x="' + (W / 2) + '" y="' + (H - sw * 10) + '" font-size="' + (fs * 0.95) + '" text-anchor="middle" fill="#7b1e2b" opacity="0.75">' + esc(t('grainAxis') + ': ' + (gd2 === 'width' ? t('grainWid') : t('grainLen'))) + '</text>');
    s.push('</svg>');
    return s.join('');
  }

  /* ---------------- عرض الوحدات ---------------- */

  // بنود المسودة: أي حاجة مبدئية أو مفتوحة أو مانعة
  function draftFlags() {
    var out = [];
    if (S.project.note) out.push({ i: null, code: '—', ar: S.project.note, en: S.project.note });
    S.project.units.forEach(function (u, i) {
      var code = u.code || ('U' + (i + 1));
      if (u.draft) out.push({ i: i, code: code, ar: 'مقاس مبدئي محتاج تأكيد', en: 'Provisional dimension needs confirming' });
      if (u.note) out.push({ i: i, code: code, ar: u.note, en: u.note });
      var res = E.buildUnitParts(u, { materials: S.materials, settings: S.settings });
      res.errors.forEach(function (e) { out.push({ i: i, code: code, ar: e.ar, en: e.en }); });
      res.warnings.forEach(function (w) { if (w.block) out.push({ i: i, code: code, ar: w.ar, en: w.en }); });
    });
    return out;
  }
  function isDraft() { return draftFlags().length > 0; }
  function draftLabel() { return S.lang === 'en' ? 'DRAFT - not for production' : 'مسودة — مش للتصنيع'; }

  function flagsCard() {
    var f = draftFlags();
    if (!f.length) {
      return '<div class="card flags ok"><strong>✓ ' + t('draftClear') + '</strong><p class="hint">' + t('draftSignoff') + '</p></div>';
    }
    return '<div class="card flags">' +
      '<h2>⚠ ' + t('draftOpen') + ' — ' + f.length + '</h2>' +
      '<p class="hint">' + t('draftHint') + '</p><ul class="flaglist">' +
      f.map(function (x) {
        return '<li>' + (x.i != null ? '<button class="mini" data-goto="' + x.i + '">' + esc(x.code) + '</button> ' : '') + esc(S.lang === 'en' ? x.en : x.ar) + '</li>';
      }).join('') + '</ul></div>';
  }

  function updateFlags() {
    var els = document.querySelectorAll('.flags');
    for (var i = 0; i < els.length; i++) els[i].outerHTML = flagsCard();
  }

  // مساحة الأدراج والمتبقي في قسم واحد
  function drawerInfo(u, ci) {
    var c = u.comps[ci] || {};
    var cnt = Math.max(0, Math.round(n(c.drawers)));
    if (!cnt) return { cls: '', txt: '' };
    var res = E.buildUnitParts(u, { materials: S.materials, settings: S.settings });
    var frontH = (res.layout && res.layout.frontH) ? n(res.layout.frontH) : 0;
    var list = c.drawerList || [];
    var gap = n(u.drawerGap);
    var space = frontH - (cnt + 1) * gap;
    var fixed = 0, autos = 0, k, hh;
    for (k = 0; k < cnt; k++) {
      hh = (list[k] && n(list[k].h) > 0) ? n(list[k].h) : 0;
      if (hh) fixed += hh; else autos++;
    }
    var each = autos ? (space - fixed) / autos : 0;
    if (autos && each <= 0) return { cls: 'bad', txt: t('drOver') };
    if (autos) {
      return { cls: '', txt: t('drSpace') + ': ' + mm2cm(space) + ' ' + t('drUnit') + ' · ' + autos + ' ' + t('drAutoN') + ' ' + mm2cm(each) + ' ' + t('drUnit') };
    }
    var diff = Math.round((fixed - space) * 10) / 10;
    if (Math.abs(diff) <= 0.6) return { cls: 'ok', txt: t('drFits') + ' ' + mm2cm(space) + ' ' + t('drUnit') };
    return { cls: diff > 0 ? 'bad' : 'warn', txt: (diff > 0 ? t('drOver') : t('drLeft')) + ' ' + mm2cm(Math.abs(diff)) + ' ' + t('drUnit') };
  }

  function drawerRows(u, c, i, ci) {
    var cnt = Math.max(0, Math.round(n(c.drawers)));
    if (!cnt) return '';
    var list = c.drawerList || [];
    var rows = '';
    for (var r = 0; r < cnt; r++) {
      var h = (list[r] && n(list[r].h) > 0) ? mm2cm(list[r].h) : '';
      var dd = (list[r] && n(list[r].d) > 0) ? mm2cm(list[r].d) : '';
      rows += '<div class="drrow" data-i="' + i + '" data-c="' + ci + '" data-r="' + r + '">' +
        '<span class="drno">' + (r + 1) + '</span>' +
        '<label class="drf">' + t('drHeight') + '<input type="number" step="0.1" inputmode="decimal" data-f="dh" value="' + h + '" placeholder="' + esc(t('auto2')) + '"></label>' +
        '<label class="drf">' + t('drDepth') + '<input type="number" step="0.1" inputmode="decimal" data-f="dd" value="' + dd + '" placeholder="' + esc(t('auto2')) + '"></label>' +
        '<button class="mini danger" data-delrow="' + r + '">×</button>' +
        '</div>';
    }
    var info = drawerInfo(u, ci);
    return '<div class="drlist">' +
      '<div class="drhead"><strong>' + t('drawerSizes') + '</strong><button class="mini" data-addrow="1">+ ' + t('addDrawer') + '</button></div>' +
      rows +
      '<div class="drsum ' + info.cls + '">' + esc(info.txt) + '</div>' +
      '</div>';
  }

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
        '<label>' + t('compWidth') + ' (' + t('cm') + ')<span class="cw">' +
          '<input type="number" min="0" step="0.1" inputmode="decimal" data-f="width" placeholder="auto" value="' + (c.width ? mm2cm(c.width) : '') + '">' +
          '<i class="mmhint">' + (c.width ? fmt(c.width) + ' ' + t('mm') : '') + '</i></span></label>' +
        '<button class="mini danger" data-delcomp="' + ci + '">×</button>' +
        '</div>' + drawerRows(u, c, i, ci);
    }).join('');

    return '<div class="card unit" data-i="' + i + '">' +
      '<div class="unit-head">' +
        '<input class="u-name" data-f="name" value="' + esc(u.name) + '" placeholder="' + t('name') + '">' +
        '<input class="u-code" data-f="code" value="' + esc(u.code) + '" placeholder="' + t('code') + '">' +
        '<select data-f="type">' + typeOpts + '</select>' +
        '<button class="mini danger" data-delunit="' + i + '">' + t('delete') + '</button>' +
      '</div>' +
      '<div class="draftrow">' +
        '<label class="chk"><input type="checkbox" data-f="draft"' + (u.draft ? ' checked' : '') + '> ' + t('draftUnit') + '</label>' +
        '<label class="chk"><input type="checkbox" data-f="noBottom"' + (u.noBottom ? ' checked' : '') + '> ' + t('noBottom') + '</label>' +
        '<input class="u-note" data-f="note" value="' + esc(u.note || '') + '" placeholder="' + esc(t('noteUnit')) + '">' +
      '</div>' +
      '<div class="grid">' +
        dimField('w', 'w', u.w) +
        dimField('h', 'h', u.h) +
        dimField('d', 'd', u.d) +
        '<label>' + t('count') + '<input type="number" min="1" step="1" data-f="count" value="' + u.count + '"></label>' +
        '<label>' + t('wallNo') + '<input type="number" min="1" step="1" data-f="wall" value="' + (u.wall || 1) + '"></label>' +
        '<label>' + t('baseH') + '<input type="number" min="0" step="1" data-f="base" value="' + mm2cm(u.base || 0) + '"></label>' +
        '<label>' + t('appliance') + '<select data-f="appliance">' + (window.ELEV ? ELEV.APPS : []).map(function (ap) { return '<option value="' + ap.id + '"' + ((u.appliance || '') === ap.id ? ' selected' : '') + '>' + esc(ap[S.lang] || ap.ar) + '</option>'; }).join('') + '</select></label>' +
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
      '<div class="u-foot"><span>' + res.parts.reduce(function (s, p) { return s + p.qty; }, 0) + ' ' + t('partsCount') + '</span>' +
        '<button class="mini" data-view3d="' + i + '">3D</button></div>' +
    '</div>';
  }

  function renderUnits() {
    var h = flagsCard() + '<div class="card project">' +
      '<label>' + t('projectName') + '<input id="projName" value="' + esc(S.project.name) + '"></label>' +
      '<label>' + t('clientName') + '<input id="projClient" value="' + esc(S.project.client) + '"></label>' +
      '<label class="projnote">' + t('noteProject') + '<input id="projNote" value="' + esc(S.project.note || '') + '" placeholder="' + esc(t('noteProjectPh')) + '"></label>' +
      '<label>' + t('ceiling') + '<input id="projCeiling" type="number" step="1" value="' + mm2cm(S.project.ceiling || 2550) + '"></label>' +
      '<div class="addrow"><select id="newType">' + D.TYPES.map(function (tp) { return '<option value="' + tp.id + '">' + esc(tp[S.lang] || tp.ar) + '</option>'; }).join('') + '</select>' +
      '<button class="btn" id="addUnit">+ ' + t('addUnit') + '</button></div>' +
      '<div class="addrow io"><button class="btn ghost" id="impJson2">📂 ' + t('openProject') + '</button>' +
      '<button class="btn ghost" id="expJson2">💾 ' + t('saveProject') + '</button></div>' +
      '</div>';
    h += S.project.units.map(unitCard).join('');
    $('view-units').innerHTML = h;
  }

  /* ---------------- قائمة الأسعار ---------------- */

  function priceInfo() {
    var pl = P.get();
    if (!pl) return null;
    var st = P.status(pl);
    return { validTo: st.hasDate ? P.fmtDay(st.validTo) : '', expired: !!st.expired, daysLeft: st.daysLeft, title: pl.title };
  }

  function priceStatusLine() {
    var pl = P.get();
    if (!pl) return '';
    var st = P.status(pl);
    if (!st.hasDate) return '<div class="priceline warn">⚠ ' + t('priceNoDate') + ' — ' + t('priceNoDateHint') + '</div>';
    if (st.expired) return '<div class="priceline bad">⚠ ' + t('priceExpired') + ' ' + P.fmtDay(st.validTo) + ' (' + Math.abs(st.daysLeft) + ' ' + t('priceDays') + ') — ' + t('priceExpiredHint') + '</div>';
    if (st.expiringSoon) return '<div class="priceline warn">⏳ ' + t('priceValidTo') + ' ' + P.fmtDay(st.validTo) + ' — ' + t('priceValidDays') + ' ' + st.daysLeft + ' ' + t('priceDays') + '</div>';
    return '<div class="priceline ok">✓ ' + t('priceValidTo') + ' ' + P.fmtDay(st.validTo) + '</div>';
  }

  function priceUnitLabel(it) {
    if (it.unit === 'roll') return t('pricePerRoll');
    if (it.unit === 'm') return t('pricePerM');
    return t('pricePerSheet');
  }

  function priceCard() {
    var pl = P.get();
    var h = '<div class="card pricecard"><h2>' + t('priceList') + '</h2>';
    if (!pl) {
      return h + '<p class="hint">' + t('priceListHint') + '</p>' +
        '<div class="addrow io">' +
        '<button class="btn" id="priceImp">📥 ' + t('priceImport') + '</button>' +
        '<button class="btn ghost" id="priceExp">💾 ' + t('priceExport') + '</button></div></div>';
    }
    h += priceStatusLine();
    h += '<p class="hint">' + esc(pl.title) + ' · ' + pl.items.length + ' ' + t('priceItems') + '</p>';
    h += '<div class="tablewrap"><table class="mtable ptable"><thead><tr><th>' + t('hwName') + '</th><th>' + t('priceUnitCol') + '</th><th>' + t('hwPrice') + '</th></tr></thead><tbody>';
    pl.items.forEach(function (it) {
      var note = '';
      if (it.unit === 'roll') {
        var pm = it.rollLengthM ? it.price / it.rollLengthM : null;
        note = pm === null ? '<br><span class="pmnote">' + t('priceNeedRoll') + '</span>'
          : '<br><span class="pmnote">' + money(pm) + ' / ' + t('pricePerM') + (it.rollLengthAssumed ? ' · ' + t('priceAssumed') : '') + '</span>';
      } else if (n(it.thickness) && it.unit === 'sheet') {
        note = '<br><span class="pmnote">' + n(it.thickness) + ' mm</span>';
      }
      h += '<tr><td>' + esc(it.name) + '</td><td>' + priceUnitLabel(it) + '</td><td class="num">' + money(it.price) + note + '</td></tr>';
    });
    h += '</tbody></table></div>';
    h += '<div class="addrow io">' +
      '<button class="btn" id="priceImp">📥 ' + t('priceImport') + '</button>' +
      '<button class="btn ghost" id="priceExp">💾 ' + t('priceExport') + '</button>' +
      '<button class="btn ghost" id="priceClear">🗑 ' + t('priceClear') + '</button></div>';
    return h + '</div>';
  }

  function priceBanner() {
    var l = priceStatusLine();
    return l ? '<div class="card pricecard compact">' + l + '</div>' : '';
  }

  function doPriceImport(text, ov) {
    if (!text || !String(text).trim()) { alert(t('pickOrPaste')); return; }
    var list;
    try { list = P.parse(text); }
    catch (e) { alert((S.lang === 'en' ? 'Cannot read this file: ' : 'مش قادر أقرا الملف: ') + e.message); return; }
    P.apply(list, S);
    P.save(list);
    saveNow();
    renderMaterials();
    compute();
    renderResults();
    if (ov && ov.parentNode) ov.remove();
    toast(t('priceImported') + ' — ' + list.items.length + ' ' + t('priceItems'));
  }

  function openPriceImport() {
    var ov = document.createElement('div');
    ov.className = 'fsheet';
    ov.innerHTML = '<div class="fbox">' +
      '<h3>' + esc(t('priceImportTitle')) + '</h3>' +
      '<p class="fhint">' + esc(t('priceImportHint')) + '</p>' +
      '<label class="fbtn primary filelbl">' + esc(t('pickFile')) +
      '<input type="file" id="priceFile" accept=".json,application/json,text/plain" hidden></label>' +
      '<textarea id="priceText" class="ftext" placeholder="' + esc(t('pricePasteHere')) + '"></textarea>' +
      '<button class="fbtn" id="priceGo">' + esc(t('importGo')) + '</button>' +
      '<button class="fbtn ghost" data-f="close">' + esc(t('close')) + '</button>' +
      '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      if (e.target.closest('[data-f="close"]')) { ov.remove(); return; }
      if (e.target.id === 'priceGo') doPriceImport($('priceText').value, ov);
    });
    ov.addEventListener('change', function (e) {
      if (e.target.id !== 'priceFile') return;
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { doPriceImport(String(rd.result), ov); };
      rd.onerror = function () { alert(S.lang === 'en' ? 'Cannot read the file' : 'مش قادر أقرا الملف'); };
      rd.readAsText(f, 'utf-8');
    });
  }

  function exportPrices() {
    var pl = P.get();
    var meta = pl ? { title: pl.title, currency: pl.currency, supplier: pl.supplier, customer: pl.customer, quote: pl.quote, validTo: pl.validTo } : {};
    var list = P.fromState(S, meta);
    if (pl) {
      var have = {};
      list.items.forEach(function (it) { have[it.key] = 1; });
      pl.items.forEach(function (it) {
        if (!have[it.key] && it.kind === 'tape') {
          list.items.push({ key: it.key, kind: it.kind, code: it.code, name: it.name, unit: it.unit, price: it.price, note: it.note });
        }
      });
    }
    showFile(new Blob([JSON.stringify(list, null, 1)], { type: 'application/json' }),
      'katining-prices-' + X.fileStamp() + '.json');
  }

  function clearPrices() {
    if (!confirm(t('priceConfirmClear'))) return;
    P.clear();
    var d = defaults();
    S.materials = d.materials;
    S.edges = d.edges;
    (S.project.units || []).forEach(function (u) {
      if (!E.byId(S.materials, u.bodyMat)) u.bodyMat = 'mat-mdf18';
      if (!E.byId(S.materials, u.doorMat)) u.doorMat = u.bodyMat;
      if (!E.byId(S.materials, u.backMat)) u.backMat = 'mat-mdf6';
      if (!E.byId(S.edges, u.edgeBody)) u.edgeBody = 'edge-pvc1';
      if (!E.byId(S.edges, u.edgeDoor)) u.edgeDoor = 'edge-pvc2';
    });
    (S.offcuts || []).forEach(function (o) { if (!E.byId(S.materials, o.mat)) o.mat = 'mat-mdf18'; });
    saveNow();
    renderMaterials();
    compute();
    renderResults();
    toast(t('priceCleared'));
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
        '<td><input type="number" step="0.1" data-mf="sheetW" value="' + mm2cm(m.sheetW) + '"></td>' +
        '<td><input type="number" step="0.1" data-mf="sheetH" value="' + mm2cm(m.sheetH) + '"></td>' +
        '<td><input type="number" data-mf="price" value="' + m.price + '"></td>' +
        '<td><input type="checkbox" data-mf="grain"' + (m.grain ? ' checked' : '') + '></td>' +
        '<td><select data-mf="grainDir"><option value="length"' + ((m.grainDir || 'length') === 'length' ? ' selected' : '') + '>' + t('grainLen') + '</option><option value="width"' + (m.grainDir === 'width' ? ' selected' : '') + '>' + t('grainWid') + '</option></select></td>' +
        '<td><input type="number" data-mf="kerf" value="' + m.kerf + '"></td>' +
        '<td><input type="number" data-mf="trim" value="' + m.trim + '"></td>' +
        '<td><button class="mini danger" data-delmat="' + i + '">×</button></td>' +
      '</tr>';
    }).join('');

    var erows = S.edges.map(function (e, i) {
      var roll = e.unit === 'roll';
      var pm = P.edgePerM(e);
      return '<tr data-i="' + i + '">' +
        '<td><input data-ef="name" value="' + esc(e.name) + '"></td>' +
        '<td><input data-ef="color" value="' + esc(e.color) + '"></td>' +
        '<td><input type="number" step="0.1" data-ef="thickness" value="' + (e.thickness == null ? '' : e.thickness) + '"' + (e.width ? ' placeholder="' + e.width + ' mm"' : '') + '></td>' +
        '<td><select data-ef="unit"><option value="m"' + (!roll ? ' selected' : '') + '>' + t('edgePerMeter') + '</option><option value="roll"' + (roll ? ' selected' : '') + '>' + t('edgePerRoll') + '</option></select></td>' +
        '<td><input type="number" step="1" data-ef="rollLen" value="' + (roll && e.rollLen ? e.rollLen : '') + '"' + (roll ? '' : ' disabled') + '></td>' +
        '<td><input type="number" step="0.5" data-ef="price" value="' + e.price + '">' +
          (roll ? '<i class="pmnote">' + (pm === null ? t('priceNeedRoll') : money(pm) + ' / ' + t('pricePerM')) + '</i>' : '') + '</td>' +
        '<td><button class="mini danger" data-deledge="' + i + '">×</button></td>' +
      '</tr>';
    }).join('');

    var st = S.settings;
    var dimKeys = ['plinthH', 'railW', 'shelfSetback', 'slideClear', 'drawerBoxH', 'drawerDepthCut', 'stiffenOver', 'minOffcut'];
    var setRow = function (k, label) {
      var u2 = dimKeys.indexOf(k) >= 0 ? ' (' + t('mm') + ')' : (k === 'edgeWaste' ? ' (%)' : '');
      return '<label>' + t(label) + u2 + '<input type="number" step="1" data-sf="' + k + '" value="' + st[k] + '"></label>';
    };

    $('view-materials').innerHTML = priceCard() +
      '<div class="card"><h2>' + t('materials') + '</h2>' +
        '<div class="tablewrap"><table class="mtable"><thead><tr>' +
          ['matName', 'matType', 'code', 'color', 'thickness', 'sheetW', 'sheetH', 'price', 'grainFlag', 'grainDir', 'kerf', 'trim', ''].map(function (k) {
            var u2 = (k === 'sheetW' || k === 'sheetH') ? ' (' + t('cm') + ')' : (k === 'thickness' || k === 'kerf' || k === 'trim') ? ' (mm)' : '';
            return '<th>' + t(k) + u2 + '</th>';
          }).join('') +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<button class="btn ghost" id="addMat">+ ' + t('addMaterial') + '</button>' +
      '</div>' +
      '<div class="card"><h2>' + t('edges') + '</h2>' +
        '<div class="tablewrap"><table class="mtable"><thead><tr><th>' + t('edgeName') + '</th><th>' + t('color') + '</th><th>' + t('edgeThk') + '</th><th>' + t('edgeUnit') + '</th><th>' + t('edgeRollLen') + '</th><th>' + t('edgePrice') + '</th><th></th></tr></thead><tbody>' + erows + '</tbody></table></div>' +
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
    var h = priceBanner();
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

    h = flagsCard() + h;
    var failedAll = [];
    last.nest.forEach(function (g) { (g.failed || []).forEach(function (f) { failedAll.push(f); }); });
    if (failedAll.length) {
      h += '<div class="card errs"><strong>' + t('blockedTitle') + '</strong><p class="hint">' + t('blockedHint') + '</p><ul>' + failedAll.map(function (f) {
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
          var m2 = e.meters.toFixed(1) + (e.rolls !== null && e.rolls !== undefined ? ' <i class="pmnote">(≈ ' + (Math.round(e.rolls * 100) / 100) + ' ' + t('pricePerRoll') + ')</i>' : '');
          var c2 = e.perM === null ? '<span class="pmnote">' + t('priceNeedRoll') + '</span>' : money(e.cost);
          return '<tr><td>' + esc(e.name) + '</td><td>' + esc(e.dim || (e.thickness + ' mm')) + '</td><td class="num">' + m2 + '</td><td class="num">' + c2 + '</td></tr>';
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

  /* ---------------- الرسم التوضيحي ---------------- */

  function renderElev() {
    var el = $('view-elev');
    if (!el || !window.ELEV) return;
    var L = S.lang === 'en';
    var resOf = function (u) { return E.buildUnitParts(u, { materials: S.materials, settings: S.settings }); };
    var walls = ELEV.walls(S);
    var d = new Date();
    var date = d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
    var h = '<div class="card elevcard">' +
      '<div class="ehead">' +
        '<div class="elogo">AB</div>' +
        '<div class="etitle"><strong>' + esc(S.project.name || t('projectName')) + '</strong><span>' + esc(S.project.client || '') + '</span></div>' +
        '<div class="edate">' + (L ? 'Date: ' : 'التاريخ: ') + date + '</div>' +
      '</div>' +
      (isDraft() ? '<div class="draftline">⚠ ' + t('draftBadge') + '</div>' : '') +
      (walls.length ? (function () {
        var maxW = 0;
        walls.forEach(function (w) { var gg = ELEV.geom(S, w, resOf); if (gg.W > maxW) maxW = gg.W; });
        return walls.map(function (w) { return '<div class="ewall">' + ELEV.svg(S, w, resOf, maxW) + '</div>'; }).join('');
      })() : '<p class="hint">' + (L ? 'Add units first.' : 'ضيف وحدات الأول.') + '</p>') +
      ELEV.legendHTML(S) +
      '<p class="hint signoff">' + t('draftSignoff') + '</p>' +
      '<div class="addrow no-print" style="margin-top:10px"><button class="btn ghost" id="printElev">🖨 ' + t('printElev') + '</button></div>' +
      '</div>';
    el.innerHTML = h;
  }

  /* ---------------- الأحداث ---------------- */

  function setView(v) {
    view = v;
    Array.prototype.forEach.call(document.querySelectorAll('.tabbtn'), function (b) { b.classList.toggle('on', b.dataset.view === v); });
    ['units', 'materials', 'results', 'elev', '3d'].forEach(function (k) {
      var el2 = $('view-' + k);
      if (el2) el2.hidden = (k !== v);
    });
    try { history.replaceState(null, '', '#' + v); } catch (e) {}
    if (v === 'results') refresh();
    if (v === 'elev') renderElev();
    if (v === '3d') render3d();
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
      var ar2 = e.target.closest('[data-addrow]');
      if (ar2) {
        var rc = ar2.closest('.drlist').previousElementSibling;
        var ai = parseInt(rc.dataset.i, 10), aci = parseInt(rc.dataset.c, 10);
        var comp2 = S.project.units[ai].comps[aci];
        comp2.drawerList = comp2.drawerList || [];
        while (comp2.drawerList.length < n(comp2.drawers)) comp2.drawerList.push({ h: null, d: null });
        comp2.drawerList.push({ h: null, d: null });
        comp2.drawers = comp2.drawerList.length;
        save(); renderUnits(); refresh(); return;
      }
      var dr2 = e.target.closest('[data-delrow]');
      if (dr2) {
        var row = dr2.closest('.drrow');
        var di2 = parseInt(row.dataset.i, 10), dci = parseInt(row.dataset.c, 10), dri = parseInt(row.dataset.r, 10);
        var comp3 = S.project.units[di2].comps[dci];
        comp3.drawerList = comp3.drawerList || [];
        comp3.drawerList.splice(dri, 1);
        comp3.drawers = comp3.drawerList.length;
        if (!comp3.drawers) { comp3.drawerList = []; comp3.drawers = 0; }
        save(); renderUnits(); refresh(); return;
      }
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
      if (e.target.id === 'priceImp') { openPriceImport(); return; }
      if (e.target.id === 'priceExp') { exportPrices(); return; }
      if (e.target.id === 'priceClear') { clearPrices(); return; }
      if (e.target.id === 'resetAll') {
        if (confirm(S.lang === 'ar' ? 'ترجع كل البيانات للافتراضي؟' : 'Reset everything to defaults?')) {
          if (P) P.clear();
          S = defaults(); save(); renderUnits(); renderMaterials(); refresh();
        }
        return;
      }
      var gt = e.target.closest('[data-goto]');
      if (gt) {
        setView('units');
        var card = document.querySelector('.unit[data-i="' + gt.dataset.goto + '"]');
        if (card) card.scrollIntoView({ block: 'start' });
        return;
      }
      var v3b = e.target.closest('[data-view3d]');
      if (v3b) { v3sel = v3b.dataset.view3d; setView('3d'); return; }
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
      if (e.target.id === 'expPdf') { exportPdf(); return; }
      if (e.target.id === 'expLabels') { exportLabels(); return; }
      if (e.target.id === 'expJson' || e.target.id === 'expJson2') { exportJson(); return; }
      if (e.target.id === 'impJson' || e.target.id === 'impJson2') { openImport(); return; }
      if (e.target.id === 'doPrint') { exportPdf(); return; }
      if (e.target.id === 'printElev') { window.print(); return; }
    });

    document.addEventListener('change', function (e) {
      var el = e.target;
      if (!el || !el.dataset) return;
      if (el.dataset.f === 'draft') {
        var cu = el.closest('.unit');
        if (!cu) return;
        var ui2 = parseInt(cu.dataset.i, 10);
        S.project.units[ui2].draft = !!el.checked;
        save(); renderUnits(); refresh(); return;
      }
      if (el.dataset.f === 'noBottom') {
        var cuN = el.closest('.unit');
        if (!cuN) return;
        S.project.units[parseInt(cuN.dataset.i, 10)].noBottom = !!el.checked;
        save(); renderUnits(); refresh(); return;
      }
      // أي حقل جوه الوحدة: بعد ما يخلص، أعد رسم الكارت والبنود عشان التحذيرات والمسودة تتحدّث
      if (el.closest('.unit') && el.dataset.f && el.dataset.f !== 'drawers' && el.dataset.f !== 'draft' && el.dataset.f !== 'note') {
        renderUnits(); refresh(); return;
      }
      if (el.dataset.ef === 'unit') {
        var erow2 = el.closest('tr[data-i]');
        if (!erow2) return;
        var ei4 = parseInt(erow2.dataset.i, 10);
        S.edges[ei4].unit = el.value === 'roll' ? 'roll' : 'm';
        if (S.edges[ei4].unit === 'm') S.edges[ei4].rollLen = null;
        save(); renderMaterials(); refresh(); return;
      }
      if (el.dataset.f !== 'drawers') return;
      var cEl = el.closest('.comp');
      if (!cEl) return;
      var ci2 = parseInt(cEl.dataset.i, 10), cc2 = parseInt(cEl.dataset.c, 10);
      var comp4 = S.project.units[ci2].comps[cc2];
      var want = Math.max(0, Math.round(n(el.value)));
      comp4.drawers = want;
      comp4.drawerList = comp4.drawerList || [];
      while (comp4.drawerList.length < want) comp4.drawerList.push({ h: null, d: null });
      comp4.drawerList.length = want;
      save(); renderUnits(); refresh();
    });

    document.addEventListener('input', function (e) {
      var el = e.target;
      if (el.id === 'projName') { S.project.name = el.value; save(); return; }
      if (el.id === 'projClient') { S.project.client = el.value; save(); return; }
      if (el.id === 'projNote') { S.project.note = el.value; save(); updateFlags(); return; }
      if (el.id === 'projCeiling') { S.project.ceiling = cm2mm(el.value); save(); if (view === 'elev') renderElev(); return; }
      var card = el.closest('.unit');
      if (card) {
        var i = parseInt(card.dataset.i, 10);
        var u = S.project.units[i];
        // صفوف الأدراج
        var drow = el.closest('.drrow');
        if (drow) {
          var rI = parseInt(drow.dataset.i, 10), rC = parseInt(drow.dataset.c, 10), rR = parseInt(drow.dataset.r, 10);
          var cmp = S.project.units[rI].comps[rC];
          cmp.drawerList = cmp.drawerList || [];
          var needN = Math.max(Math.round(n(cmp.drawers)), rR + 1);
          while (cmp.drawerList.length < needN) cmp.drawerList.push({ h: null, d: null });
          var vv = el.value === '' ? null : cm2mm(el.value);
          if (el.dataset.f === 'dh') cmp.drawerList[rR].h = vv; else cmp.drawerList[rR].d = vv;
          save();
          var box2 = drow.closest('.drlist');
          var inf2 = drawerInfo(S.project.units[rI], rC);
          var sum2 = box2 ? box2.querySelector('.drsum') : null;
          if (sum2) { sum2.className = 'drsum ' + inf2.cls; sum2.textContent = inf2.txt; }
          clearTimeout(refresh._t);
          refresh._t = setTimeout(refresh, 350);
          return;
        }
        // حقول القسم (أرفف/أدراج/ضلف/عرض)
        var compEl = el.closest('.comp');
        if (compEl) {
          var ci = parseInt(compEl.dataset.c, 10);
          var cf = el.dataset.f;
          if (cf === 'width') {
            var wmm = el.value === '' ? null : cm2mm(el.value);
            S.project.units[i].comps[ci][cf] = wmm;
            setHint(el, wmm);
          } else {
            S.project.units[i].comps[ci][cf] = n(el.value);
          }
          save();
          clearTimeout(refresh._t);
          refresh._t = setTimeout(refresh, 250);
          return;
        }
        // حقول الوحدة
        var f = el.dataset.f;
        if (f) {
          if (f === 'type') {
            u.type = el.value;
            var tp = null;
            for (var k = 0; k < D.TYPES.length; k++) if (D.TYPES[k].id === u.type) tp = D.TYPES[k];
            if (tp) { u.w = tp.def.w; u.h = tp.def.h; u.d = tp.def.d; u.name = tp[S.lang] || tp.ar; }
            save(); renderUnits(); refresh(); return;
          }
          if (f === 'draft') { u.draft = !!el.checked; save(); renderUnits(); refresh(); return; }
          if (f === 'noBottom') { u.noBottom = !!el.checked; save(); return; }
          if (f === 'note') { u.note = el.value; save(); return; }
          if (f === 'w' || f === 'h' || f === 'd') {
            u[f] = cm2mm(el.value);
            setHint(el, u[f]);
          } else if (f === 'base') {
            u.base = cm2mm(el.value);
          } else {
            u[f] = (f === 'name' || f === 'code' || f === 'bodyMat' || f === 'backMat' || f === 'doorMat' || f === 'assembly' || f === 'backMode' || f === 'doorType' || f === 'grain' || f === 'edgeBody' || f === 'edgeDoor' || f === 'appliance') ? el.value : n(el.value);
          }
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
        if (mf === 'sheetW' || mf === 'sheetH') S.materials[mi][mf] = cm2mm(el.value);
        else S.materials[mi][mf] = (mf === 'grain') ? el.checked : (['thickness', 'price', 'kerf', 'trim'].indexOf(mf) >= 0 ? n(el.value) : el.value);
        save(); clearTimeout(refresh._t); refresh._t = setTimeout(refresh, 250); return;
      }
      if (row && el.dataset.ef) {
        var ei = parseInt(row.dataset.i, 10);
        var ef = el.dataset.ef;
        if (ef === 'rollLen') S.edges[ei][ef] = el.value === '' ? null : n(el.value);
        else if (ef === 'thickness') S.edges[ei][ef] = el.value === '' ? null : n(el.value);
        else if (ef === 'price') S.edges[ei][ef] = n(el.value);
        else S.edges[ei][ef] = el.value;
        save(); clearTimeout(refresh._t); refresh._t = setTimeout(refresh, 250); return;
      }
      if (el.dataset.sf) {
        S.settings[el.dataset.sf] = n(el.value);
        save(); clearTimeout(refresh._t); refresh._t = setTimeout(refresh, 250);
      }
    });
  }

  /* ---------------- التصدير ---------------- */

  function kb(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }

  function inApp() { return /Telegram|FBAN|FBAV|Instagram|Line\/|Twitter/i.test(navigator.userAgent || ''); }

  function toast(msg) {
    var d = document.createElement('div');
    d.className = 'toast';
    d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add('out'); }, 2600);
    setTimeout(function () { if (d.parentNode) d.remove(); }, 3400);
  }

  function busy(msg, fn) {
    var ov = document.createElement('div');
    ov.className = 'fsheet';
    ov.innerHTML = '<div class="fbox"><h3>' + esc(msg) + '</h3><div class="spin"></div></div>';
    document.body.appendChild(ov);
    setTimeout(function () {
      try { fn(); }
      catch (er) { alert((S.lang === 'en' ? 'Something went wrong: ' : 'حصل خطأ: ') + er.message); }
      finally { if (ov.parentNode) ov.remove(); }
    }, 90);
  }

  // يعرض الملف بأي طريقة متاحة على الجهاز: مشاركة / تحميل / فتح
  function showFile(blob, name) {
    var url = URL.createObjectURL(blob);
    var file = null;
    try { file = new File([blob], name, { type: blob.type || 'application/octet-stream' }); } catch (e) {}
    var canShare = false;
    try { canShare = !!(file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })); } catch (e) {}
    var ov = document.createElement('div');
    ov.className = 'fsheet';
    ov.innerHTML = '<div class="fbox">' +
      '<h3>' + esc(t('fileReady')) + '</h3>' +
      '<p class="fname">' + esc(name) + ' · ' + kb(blob.size) + '</p>' +
      (isDraft() ? '<p class="draftline">⚠ ' + esc(draftLabel()) + '</p>' : '') +
      (canShare ? '<button class="fbtn primary" data-f="share">' + esc(t('dlShare')) + '</button>' : '') +
      '<button class="fbtn" data-f="save">' + esc(t('dlSave')) + '</button>' +
      '<button class="fbtn" data-f="open">' + esc(t('dlOpen')) + '</button>' +
      (inApp() ? '<p class="fhint">' + esc(t('fileHint')) + '</p>' : '') +
      '<button class="fbtn ghost" data-f="close">' + esc(t('close')) + '</button>' +
      '</div>';
    document.body.appendChild(ov);
    function close() {
      if (ov.parentNode) ov.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    }
    ov.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]');
      if (!b) { if (e.target === ov) close(); return; }
      var k = b.dataset.f;
      if (k === 'close') { close(); return; }
      if (k === 'share' && file) { navigator.share({ files: [file], title: name }).catch(function () {}); return; }
      if (k === 'save') { X.download(name, blob.type || '', blob); return; }
      if (k === 'open') {
        var w = window.open(url, '_blank');
        if (!w) X.download(name, blob.type || '', blob);
        return;
      }
    });
    if (!canShare) { try { X.download(name, blob.type || '', blob); } catch (e) {} }
  }

  function sheetOfMap() {
    var m = {};
    last.nest.forEach(function (g) {
      g.bins.forEach(function (bin, bi) { bin.items.forEach(function (it) { m[it.part.code] = bi + 1; }); });
    });
    return m;
  }

  function exportCsv() {
    if (!last.parts.length) { alert(t('noResults')); return; }
    var rows = isDraft() ? [[draftLabel()]] : [];
    rows.push(['code', 'part_ar', 'part_en', 'unit', 'width_mm', 'height_mm', 'qty', 'material', 'thickness', 'edges', 'sheet']);
    var sh = sheetOfMap();
    last.parts.forEach(function (p) {
      var m = E.byId(S.materials, p.mat);
      rows.push([p.codes.join('|'), p.nameAr, p.nameEn, p.unit, p.w, p.h, p.qty, m.name, m.thickness, edgeLabel(p), sh[p.codes[0]] || '']);
    });
    showFile(new Blob([X.toCSV(rows)], { type: 'text/csv' }), 'katining-parts-' + X.fileStamp() + '.csv');
  }

  function exportXls() {
    if (!last.parts.length) { alert(t('noResults')); return; }
    var sh = sheetOfMap();
    var parts = [['code', 'part', 'unit', 'w_mm', 'h_mm', 'qty', 'material', 'thickness', 'edges', 'sheet']];
    last.parts.forEach(function (p) {
      var m = E.byId(S.materials, p.mat);
      parts.push([p.codes.join('|'), S.lang === 'en' ? p.nameEn : p.nameAr, p.unit, p.w, p.h, p.qty, m.name, m.thickness, edgeLabel(p), sh[p.codes[0]] || '']);
    });
    var boards = [['material', 'thickness', 'sheets', 'util_%', 'waste_%', 'cost']];
    last.nest.forEach(function (g) {
      boards.push([g.mat.name, g.mat.thickness, g.sheets, +g.util.toFixed(1), +g.waste.toFixed(1), +(g.sheets * g.mat.price).toFixed(2)]);
    });
    var edges = [['edge', 'thickness', 'meters', 'cost']];
    last.edgeTot.forEach(function (e) { edges.push([e.name, e.thickness, +e.meters.toFixed(2), +e.cost.toFixed(2)]); });
    var hw = [['item', 'qty', 'unit', 'price', 'cost']];
    (last.hw || []).forEach(function (h) {
      hw.push([S.lang === 'en' ? h.nameEn : h.nameAr, h.qty, S.lang === 'en' ? h.unitEn : h.unitAr, h.price, +h.cost.toFixed(2)]);
    });
    var costs = [['item', 'value'],
      [t('boardCost'), +last.costs.boards.toFixed(2)],
      [t('edgeCost'), +last.costs.edge.toFixed(2)],
      [t('cuttingCost'), +last.costs.cutting.toFixed(2)],
      [t('hwCost'), +(last.costs.hardware || 0).toFixed(2)],
      [t('totalCost'), +last.costs.total.toFixed(2)]];
    if (isDraft()) {
      var dl = [[draftLabel()]];
      parts = dl.concat(parts); boards = dl.concat(boards); edges = dl.concat(edges); hw = dl.concat(hw); costs = dl.concat(costs);
    }
    var blob = X.toXlsx([
      { name: 'Cut list', rows: parts },
      { name: 'Boards', rows: boards },
      { name: 'Edges', rows: edges },
      { name: 'Hardware', rows: hw },
      { name: 'Costs', rows: costs }
    ]);
    showFile(blob, 'katining-' + X.safeName(S.project.name) + '-' + X.fileStamp() + '.xlsx');
  }

  function exportPdf() {
    if (!last.parts.length) { alert(t('noResults')); return; }
    busy(t('preparing'), function () {
      showFile(PD.report(S, last, t, { draft: isDraft(), price: priceInfo() }), 'katining-report-' + X.safeName(S.project.name) + '-' + X.fileStamp() + '.pdf');
    });
  }

  function exportLabels() {
    if (!last.parts.length) { alert(t('noResults')); return; }
    busy(t('preparing'), function () {
      showFile(PD.labels(S, last, t, L, { draft: isDraft() }), 'katining-labels-' + X.safeName(S.project.name) + '-' + X.fileStamp() + '.pdf');
    });
  }

  function exportJson() {
    var flags = draftFlags().map(function (x) { return x.code + ': ' + (S.lang === 'en' ? x.en : x.ar); });
    showFile(X.projectFile(S, { draft: isDraft(), draftFlags: flags }),
      'katining-' + X.safeName(S.project.name) + '-' + X.fileStamp() + '.json');
  }

  /* ---------------- استيراد مشروع ---------------- */

  function doImport(text, ov) {
    if (!text || !String(text).trim()) { alert(t('pickOrPaste')); return; }
    var data;
    try { data = X.parseProject(text); }
    catch (e) { alert((S.lang === 'en' ? 'Cannot read this file: ' : 'مش قادر أقرا الملف: ') + e.message); return; }
    if (S.project.units.length && !confirm(t('confirmReplace'))) return;
    var base = defaults();
    S = {
      lang: data.lang || S.lang || 'ar',
      materials: (data.materials && data.materials.length) ? data.materials : base.materials,
      edges: (data.edges && data.edges.length) ? data.edges : base.edges,
      settings: Object.assign({}, base.settings, data.settings || {}),
      hardware: (data.hardware && data.hardware.length) ? data.hardware : base.hardware,
      offcuts: data.offcuts || [],
      project: { name: data.project.name || 'مشروع', client: data.project.client || '', units: [] }
    };
    data.project.units.forEach(function (u) {
      var tpl = null;
      for (var i = 0; i < D.TYPES.length; i++) if (D.TYPES[i].id === u.type) tpl = D.TYPES[i];
      var d = (tpl || D.TYPES[0]).def;
      var nu = Object.assign({
        id: uid('u'), name: tpl ? tpl.ar : 'وحدة', code: 'U', type: tpl ? tpl.id : 'custom', count: 1,
        w: d.w, h: d.h, d: d.d,
        bodyMat: 'mat-mdf18', backMat: 'mat-mdf6', doorMat: 'mat-mdf18',
        assembly: 'sidesFull', backMode: 'inset', doorType: 'hinged', grain: 'lock',
        edgeBody: 'edge-pvc1', edgeDoor: 'edge-pvc2', doorGap: 3, drawerGap: 3, comps: []
      }, u);
      if (!nu.id) nu.id = uid('u');
      if (!Array.isArray(nu.comps) || !nu.comps.length) nu.comps = [{ shelves: 0, drawers: 0, doors: 1, width: null }];
      S.project.units.push(nu);
    });
    var plNow = P ? P.get() : null;
    if (plNow) P.apply(plNow, S);
    saveNow();
    renderUnits();
    renderMaterials();
    compute();
    renderResults();
    setView('units');
    if (ov && ov.parentNode) ov.remove();
    toast(t('imported') + ': ' + (S.project.name || '') + ' — ' + S.project.units.length + ' ' + t('units'));
  }

  function openImport() {
    var ov = document.createElement('div');
    ov.className = 'fsheet';
    ov.innerHTML = '<div class="fbox">' +
      '<h3>' + esc(t('importTitle')) + '</h3>' +
      '<p class="fhint">' + esc(t('importHint')) + '</p>' +
      '<label class="fbtn primary filelbl">' + esc(t('pickFile')) +
      '<input type="file" id="impFile" accept=".json,application/json,text/plain" hidden></label>' +
      '<textarea id="impText" class="ftext" placeholder="' + esc(t('pasteHere')) + '"></textarea>' +
      '<button class="fbtn" id="impGo">' + esc(t('importGo')) + '</button>' +
      '<button class="fbtn ghost" data-f="close">' + esc(t('close')) + '</button>' +
      '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      if (e.target.closest('[data-f="close"]')) { ov.remove(); return; }
      if (e.target.id === 'impGo') doImport($('impText').value, ov);
    });
    ov.addEventListener('change', function (e) {
      if (e.target.id !== 'impFile') return;
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { doImport(String(rd.result), ov); };
      rd.onerror = function () { alert(S.lang === 'en' ? 'Cannot read the file' : 'مش قادر أقرا الملف'); };
      rd.readAsText(f, 'utf-8');
    });
  }

  /* ---------------- معاينة 3D ---------------- */

  var v3 = null, v3sel = 'run', v3mode = { open: false, hide: false };

  function u3IsBase(lay) { return (lay.plinthH || 0) > 0 || lay.H > 1200; }

  function unit3dModel(u) {
    var res = E.buildUnitParts(u, { materials: S.materials, settings: S.settings });
    var m = V3.boxesFor(u, res, v3mode, S.materials);
    return { boxes: m.boxes, lay: m.lay };
  }

  function run3dModel() {
    var all = [], xFloor = 0, xWall = 0, maxTop = 0, maxD = 0;
    var models = S.project.units.map(unit3dModel);
    models.forEach(function (m) {
      if (!m.lay) return;
      if (u3IsBase(m.lay)) maxTop = Math.max(maxTop, m.lay.H);
      maxD = Math.max(maxD, m.lay.D);
    });
    models.forEach(function (m) {
      if (!m.lay) return;
      var isBase = u3IsBase(m.lay);
      var x = isBase ? xFloor : xWall;
      var yb = isBase ? 0 : Math.max(0, maxTop - m.lay.H);
      m.boxes.forEach(function (b) { b.x0 += x; b.x1 += x; b.y0 += yb; b.y1 += yb; });
      all = all.concat(m.boxes);
      if (isBase) xFloor = x + m.lay.W + 2; else xWall = x + m.lay.W + 2;
    });
    var totalW = Math.max(xFloor, xWall) - 2;
    return { boxes: all, lay: { W: Math.max(1, totalW), H: Math.max(1, maxTop || 700), D: Math.max(1, maxD || 600) } };
  }

  function render3d() {
    if (!$('v3cv')) {
      var h = '<div class="card v3card">' +
        '<div class="v3bar"><select id="v3sel"></select></div>' +
        '<div id="v3draft"></div>' +
        '<div class="v3bar">' +
          '<button class="mini" id="v3open">' + t('openDoors') + '</button>' +
          '<button class="mini" id="v3hide">' + t('hideDoors') + '</button>' +
          '<button class="mini" id="v3reset">' + t('reset3d') + '</button>' +
        '</div>' +
        '<canvas id="v3cv" class="v3cv"></canvas>' +
        '<p class="hint">' + t('hint3d') + '</p>' +
        '</div>';
      $('view-3d').innerHTML = h;
      v3 = V3.create($('v3cv'), {});
    }
    var db = $('v3draft');
    if (db) db.innerHTML = isDraft() ? '<div class="v3draft">⚠ ' + esc(draftLabel()) + '</div>' : '';
    var sel = $('v3sel');
    if (sel) {
      sel.innerHTML = S.project.units.map(function (u, i) {
        return '<option value="' + i + '">' + esc(u.code + ' · ' + u.name + ' · ' + mm2cm(u.w) + '×' + mm2cm(u.h) + '×' + mm2cm(u.d) + ' ' + t('cm')) + '</option>';
      }).join('') + '<option value="run">' + t('run3d') + '</option>';
      if (v3sel !== 'run' && !S.project.units[parseInt(v3sel, 10)]) v3sel = 'run';
      sel.value = v3sel;
      sel.onchange = function () { v3sel = sel.value; render3d(); };
    }
    var b1 = $('v3open'), b2 = $('v3hide'), b3 = $('v3reset');
    if (b1) { b1.className = 'mini' + (v3mode.open ? ' on' : ''); b1.onclick = function () { v3mode.open = !v3mode.open; v3mode.hide = false; render3d(); }; }
    if (b2) { b2.className = 'mini' + (v3mode.hide ? ' on' : ''); b2.onclick = function () { v3mode.hide = !v3mode.hide; v3mode.open = false; render3d(); }; }
    if (b3) b3.onclick = function () { if (v3) v3.reset(); };
    var model = (v3sel === 'run') ? run3dModel() : unit3dModel(S.project.units[parseInt(v3sel, 10)]);
    if (v3) { v3.cv = $('v3cv'); v3.ctx = v3.cv.getContext('2d'); v3.setModel(model); }
  }

  /* ---------------- البداية ---------------- */

  function init() {
    if (P) P.load();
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
    setView(h === 'materials' || h === 'results' || h === '3d' ? h : 'units');
    var tb = $('toolbar');
    tb.innerHTML =
      '<button class="mini primary" id="expPdf">' + t('pdfReport') + '</button>' +
      '<button class="mini" id="expLabels">' + t('pdfLabels') + '</button>' +
      '<button class="mini" id="expXls">' + t('excel') + '</button>' +
      '<button class="mini" id="expCsv">' + t('csv') + '</button>' +
      '<button class="mini" id="expJson">' + t('saveProject') + '</button>' +
      '<button class="mini" id="impJson">' + t('openProject') + '</button>';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
