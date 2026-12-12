/* البيانات الافتراضية: أنواع الوحدات، الخامات، شرائط الحواف */
(function (global) {
  'use strict';

  // أنواع الوحدات (المقاسات بالمليمتر)
  var TYPES = [
    { id: 'kitchenBase', ar: 'مطبخ سفلي', en: 'Base kitchen unit', plinth: true, rails: true, def: { w: 600, h: 720, d: 560, shelves: 1, doors: 1, drawers: 0, divs: 0 } },
    { id: 'kitchenWall', ar: 'مطبخ علوي', en: 'Wall kitchen unit', plinth: false, rails: false, def: { w: 600, h: 700, d: 350, shelves: 1, doors: 1, drawers: 0, divs: 0 } },
    { id: 'kitchenTall', ar: 'وحدة مطبخ طويلة', en: 'Tall kitchen unit', plinth: true, rails: true, def: { w: 600, h: 2100, d: 560, shelves: 4, doors: 2, drawers: 0, divs: 0 } },
    { id: 'dressing', ar: 'دريسنج روم', en: 'Dressing room', plinth: false, rails: false, def: { w: 1200, h: 2400, d: 600, shelves: 4, doors: 2, drawers: 0, divs: 0 } },
    { id: 'wardrobe', ar: 'دولاب غرف النوم', en: 'Bedroom wardrobe', plinth: true, rails: false, def: { w: 1600, h: 2400, d: 600, shelves: 3, doors: 2, drawers: 0, divs: 1 } },
    { id: 'bathroom', ar: 'وحدة حمام', en: 'Bathroom unit', plinth: false, rails: false, def: { w: 600, h: 700, d: 450, shelves: 1, doors: 1, drawers: 0, divs: 0 } },
    { id: 'tv', ar: 'وحدة شاشة', en: 'TV unit', plinth: true, rails: false, def: { w: 1600, h: 450, d: 400, shelves: 1, doors: 0, drawers: 0, divs: 1 } },
    { id: 'library', ar: 'مكتبة', en: 'Library', plinth: true, rails: false, def: { w: 900, h: 2000, d: 350, shelves: 5, doors: 0, drawers: 0, divs: 0 } },
    { id: 'shoe', ar: 'جزامة', en: 'Shoe rack', plinth: true, rails: false, def: { w: 900, h: 1000, d: 350, shelves: 4, doors: 0, drawers: 0, divs: 0 } },
    { id: 'custom', ar: 'وحدة مخصصة', en: 'Custom unit', plinth: false, rails: false, def: { w: 800, h: 800, d: 400, shelves: 2, doors: 1, drawers: 0, divs: 0 } }
  ];

  // خامات افتراضية (قابلة للتعديل من المكتبة)
  var MATERIALS = [
    { id: 'mat-mdf18', name: 'MDF أبيض 18', type: 'MDF', supplier: '', code: 'MDF-W18', color: 'أبيض', thickness: 18, sheetW: 2440, sheetH: 1220, price: 1450, grain: false, kerf: 4, trim: 5 },
    { id: 'mat-mel18', name: 'Melamine بيج 18', type: 'Melamine', supplier: '', code: 'MEL-B18', color: 'بيج', thickness: 18, sheetW: 2440, sheetH: 1220, price: 1600, grain: true, kerf: 4, trim: 5 },
    { id: 'mat-mdf6', name: 'MDF ظهر 6', type: 'MDF', supplier: '', code: 'MDF-W6', color: 'أبيض', thickness: 6, sheetW: 2440, sheetH: 1220, price: 480, grain: false, kerf: 4, trim: 5 },
    { id: 'mat-hdf3', name: 'HDF ظهر 3', type: 'HDF', supplier: '', code: 'HDF-W3', color: 'أبيض', thickness: 3, sheetW: 2440, sheetH: 1220, price: 300, grain: false, kerf: 3, trim: 5 }
  ];

  var EDGES = [
    { id: 'edge-pvc04', name: 'PVC 0.4 مم', thickness: 0.4, color: 'أبيض', price: 2.5 },
    { id: 'edge-pvc1', name: 'PVC 1 مم', thickness: 1, color: 'أبيض', price: 4 },
    { id: 'edge-pvc2', name: 'PVC 2 مم', thickness: 2, color: 'أبيض', price: 7 }
  ];

  var SETTINGS = {
    lang: 'ar',
    currency: 'ج.م',
    kerfDefault: 4,
    trimDefault: 5,
    plinthH: 100,
    railW: 100,
    shelfSetback: 10,
    doorGap: 3,
    drawerGap: 3,
    slideClear: 13,
    drawerBoxH: 150,
    drawerDepthCut: 60,
    stiffenOver: 0,
    minOffcut: 300,
    cuttingCost: 0,
    edgeWaste: 0,
    projectName: '',
    clientName: ''
  };

  global.KAT_DATA = { TYPES: TYPES, MATERIALS: MATERIALS, EDGES: EDGES, SETTINGS: SETTINGS };
})(typeof window !== 'undefined' ? window : globalThis);
