/* قائمة الأسعار: ملف أسعار بيتخزن على جهازك (localStorage) — مش في الكود.
   لو مفيش ملف مستورد، التطبيق بيفضل شغال بالأسعار الافتراضية اللي في data.js. */
(function (global) {
  'use strict';

  var LS_KEY = 'katining.prices.v1';
  var KIND = 'price-list';

  // الخامات والشرائط الافتراضية اللي بتتبدل أول ما يتستورد ملف أسعار
  var BUILTIN = {
    'mat-mdf18': 1, 'mat-mel18': 1, 'mat-mdf6': 1, 'mat-hdf3': 1,
    'edge-pvc04': 1, 'edge-pvc1': 1, 'edge-pvc2': 1
  };

  var current = null;

  /* ---------- أدوات صغيرة ---------- */

  function num(v) { var x = parseFloat(v); return isFinite(x) ? x : null; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function p2(v) { return (v < 10 ? '0' : '') + v; }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  }

  function dayOf(v) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(str(v));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  function fmtDay(v) {
    var d = dayOf(v);
    return d ? p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear() : str(v);
  }

  function slug(v) { return str(v).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }

  function byId(list, id) {
    for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* ---------- قراءة الملف ---------- */

  function normItem(it, i) {
    if (!it || typeof it !== 'object') return null;
    var kind = str(it.kind).toLowerCase();
    if (['board', 'back', 'edge', 'tape'].indexOf(kind) < 0) {
      var th = num(it.thickness);
      kind = (th !== null && th <= 6) ? 'back' : 'board';
    }
    var price = num(it.price);
    if (price === null || price < 0) return null;
    var unit = str(it.unit).toLowerCase();
    if (['sheet', 'roll', 'm'].indexOf(unit) < 0) {
      unit = (kind === 'edge') ? (num(it.rollLengthM) ? 'roll' : 'm') : (kind === 'tape' ? 'm' : 'sheet');
    }
    var key = str(it.key) || (slug(str(it.code) || str(it.name)) || ('item' + i)) + (num(it.thickness) !== null ? '-' + num(it.thickness) : '');
    return {
      key: key,
      kind: kind,
      code: str(it.code),
      name: str(it.name) || str(it.nameAr) || str(it.code) || ('بند ' + (i + 1)),
      color: str(it.color),
      thickness: num(it.thickness),
      sheetLengthMm: num(it.sheetLengthMm) || num(it.sheetW),
      sheetWidthMm: num(it.sheetWidthMm) || num(it.sheetH),
      width: num(it.width),
      unit: unit,
      price: price,
      rollLengthM: num(it.rollLengthM),
      rollLengthAssumed: it.rollLengthAssumed === true,
      grain: (it.grain === true || it.grain === false) ? it.grain : null,
      note: str(it.note)
    };
  }

  function normalize(o) {
    if (Array.isArray(o)) o = { items: o };
    if (!o || typeof o !== 'object' || !Array.isArray(o.items)) throw new Error('الملف ده مش ملف أسعار كاتينج');
    var items = [];
    o.items.forEach(function (it, i) { var x = normItem(it, i); if (x) items.push(x); });
    if (!items.length) throw new Error('مفيش بنود أسعار صالحة في الملف');
    var q = (o.quote && typeof o.quote === 'object') ? o.quote : {};
    var validTo = str(o.validTo) || str(q.validTo) || str(o.validUntil);
    if (validTo && !dayOf(validTo)) throw new Error('تاريخ الصلاحية مش مفهوم: ' + validTo + ' — المطلوب YYYY-MM-DD');
    return {
      app: 'katining', kind: KIND, version: 1,
      title: str(o.title) || 'قائمة أسعار',
      currency: str(o.currency) || 'EGP',
      supplier: str(o.supplier),
      customer: str(o.customer),
      quote: { ref: str(q.ref), date: str(q.date), validTo: str(q.validTo) || validTo },
      validTo: validTo,
      updatedAt: str(o.updatedAt),
      items: items
    };
  }

  function parse(text) { return normalize(JSON.parse(text)); }

  /* ---------- حالة الصلاحية ---------- */

  function status(list) {
    list = list || current;
    if (!list) return { imported: false, hasDate: false, valid: true, daysLeft: null };
    var d = dayOf(list.validTo);
    if (!d) return { imported: true, hasDate: false, valid: true, daysLeft: null, validTo: '' };
    var today = dayOf(todayISO());
    var days = Math.round((d - today) / 86400000);
    return {
      imported: true, hasDate: true, validTo: list.validTo,
      daysLeft: days, expired: days < 0, expiringSoon: days >= 0 && days <= 7
    };
  }

  /* ---------- تطبيق القائمة على بيانات التطبيق ---------- */

  function apply(list, S) {
    var st = { added: 0, updated: 0, edges: 0, removed: 0 };
    if (!list || !S) return st;
    if (!Array.isArray(S.materials)) S.materials = [];
    if (!Array.isArray(S.edges)) S.edges = [];

    var boards = [], edges = [];
    list.items.forEach(function (it) {
      if (it.kind === 'board' || it.kind === 'back') boards.push(it);
      else if (it.kind === 'edge') edges.push(it);
    });

    // 1) الخامات الافتراضية بتتشال (اللي المستخدم ضافه بنفسه بيفضل)
    var kept = [];
    S.materials.forEach(function (m) { if (BUILTIN[m.id]) st.removed++; else kept.push(m); });
    S.materials = kept;

    // 2) الألواح والظهور
    boards.forEach(function (it) {
      var id = 'mat-' + it.key;
      var m = byId(S.materials, id);
      if (!m && it.code) {
        // مطابقة بكود اللوح + السمك للخامات اللي المستخدم ضافها بنفسه (مش بنود الملف نفسه)
        for (var i = 0; i < S.materials.length; i++) {
          var c = S.materials[i];
          if (c.priceKey) continue;
          if (str(c.code).toUpperCase() === it.code.toUpperCase() && num(c.thickness) === it.thickness) { m = c; break; }
        }
      }
      if (!m) {
        m = {
          id: id, name: it.name, type: it.kind === 'back' ? 'MDF' : 'Melamine', supplier: '',
          code: it.code, color: it.color,
          thickness: it.thickness || (it.kind === 'back' ? 5 : 18),
          sheetW: it.sheetLengthMm || 2440, sheetH: it.sheetWidthMm || 1220,
          price: it.price, grain: it.grain === true, grainDir: 'length', kerf: 4, trim: 5
        };
        S.materials.push(m);
        st.added++;
      } else {
        m.price = it.price;
        if (it.code) m.code = it.code;
        if (it.color) m.color = it.color;
        if (it.thickness) m.thickness = it.thickness;
        if (it.sheetLengthMm) m.sheetW = it.sheetLengthMm;
        if (it.sheetWidthMm) m.sheetH = it.sheetWidthMm;
        if (it.grain !== null) m.grain = it.grain;
        if (!m.name) m.name = it.name;
        st.updated++;
      }
      m.priceKey = it.key;
    });

    // 3) الشرائط
    S.edges = S.edges.filter(function (e) { return !BUILTIN[e.id]; });
    edges.forEach(function (it) {
      var id = 'edge-' + it.key;
      var e = byId(S.edges, id);
      var roll = it.unit === 'roll';
      if (!e) {
        e = {
          id: id, name: it.name, color: it.color || '',
          thickness: it.width ? null : 1, width: it.width || null,
          unit: roll ? 'roll' : 'm', price: it.price,
          rollLen: roll ? (it.rollLengthM || null) : null
        };
        S.edges.push(e);
      } else {
        e.price = it.price;
        if (it.name) e.name = it.name;
        if (it.color) e.color = it.color;
        if (it.width) { e.width = it.width; e.thickness = null; }
        e.unit = roll ? 'roll' : 'm';
        e.rollLen = roll ? (it.rollLengthM || e.rollLen || null) : null;
      }
      e.priceKey = it.key;
      st.edges++;
    });

    // 4) الوحدات والبواقي تتوجه للخامات الجديدة
    var firstBoard = null, firstBack = null, firstEdge = null;
    boards.forEach(function (it) {
      if (!firstBoard && it.kind === 'board' && it.thickness === 18) firstBoard = 'mat-' + it.key;
      if (!firstBack && it.kind === 'back') firstBack = 'mat-' + it.key;
    });
    boards.forEach(function (it) {
      if (!firstBoard && it.kind === 'board') firstBoard = 'mat-' + it.key;
      if (!firstBack && it.kind === 'back') firstBack = 'mat-' + it.key;
    });
    if (S.edges.length) firstEdge = S.edges[0].id;
    var map = { 'mat-mdf18': firstBoard, 'mat-mel18': firstBoard, 'mat-mdf6': firstBack, 'mat-hdf3': firstBack };
    var fallbackMat = firstBoard || (S.materials[0] && S.materials[0].id);

    ((S.project && S.project.units) || []).forEach(function (u) {
      if (map[u.bodyMat]) u.bodyMat = map[u.bodyMat];
      if (map[u.doorMat]) u.doorMat = map[u.doorMat];
      if (map[u.backMat]) u.backMat = map[u.backMat];
      if (!byId(S.materials, u.bodyMat)) u.bodyMat = fallbackMat;
      if (!byId(S.materials, u.doorMat)) u.doorMat = u.bodyMat;
      if (!byId(S.materials, u.backMat)) u.backMat = firstBack || u.bodyMat;
      if (firstEdge && !byId(S.edges, u.edgeBody)) u.edgeBody = firstEdge;
      if (firstEdge && !byId(S.edges, u.edgeDoor)) u.edgeDoor = firstEdge;
    });
    (S.offcuts || []).forEach(function (o) {
      if (map[o.mat]) o.mat = map[o.mat];
      if (!byId(S.materials, o.mat)) o.mat = fallbackMat;
    });

    return st;
  }

  /* ---------- بناء ملف من الحالة الحالية (للتصدير بعد التعديل) ---------- */

  function fromState(S, meta) {
    meta = meta || {};
    var items = [];
    (S.materials || []).forEach(function (m) {
      var key = m.priceKey || (str(m.id).indexOf('mat-') === 0 ? m.id.slice(4) : slug(m.code || m.name));
      items.push({
        key: key,
        kind: (num(m.thickness) !== null && num(m.thickness) <= 6) ? 'back' : 'board',
        code: m.code || '', name: m.name || '', color: m.color || '',
        thickness: num(m.thickness), sheetLengthMm: num(m.sheetW), sheetWidthMm: num(m.sheetH),
        unit: 'sheet', price: num(m.price) || 0, grain: !!m.grain
      });
    });
    (S.edges || []).forEach(function (e) {
      var key = e.priceKey || (str(e.id).indexOf('edge-') === 0 ? e.id.slice(5) : slug(e.name));
      items.push({
        key: key, kind: 'edge', code: e.code || '', name: e.name || '', color: e.color || '',
        width: num(e.width), thickness: num(e.thickness),
        unit: (e.unit === 'roll') ? 'roll' : 'm', price: num(e.price) || 0,
        rollLengthM: (e.unit === 'roll') ? (num(e.rollLen) || null) : null
      });
    });
    return {
      app: 'katining', kind: KIND, version: 1,
      title: meta.title || 'قائمة أسعار',
      currency: meta.currency || 'EGP',
      supplier: meta.supplier || '', customer: meta.customer || '',
      quote: meta.quote || { ref: '', date: '', validTo: meta.validTo || '' },
      validTo: meta.validTo || '',
      updatedAt: new Date().toISOString(),
      items: items
    };
  }

  /* ---------- التخزين ---------- */

  function get() { return current; }

  function save(list) {
    current = list || null;
    try {
      if (current) localStorage.setItem(LS_KEY, JSON.stringify(current));
      else localStorage.removeItem(LS_KEY);
    } catch (e) {}
    return current;
  }

  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) current = normalize(JSON.parse(raw));
    } catch (e) { current = null; }
    return current;
  }

  function clear() { save(null); }

  /* ---------- سعر المتر للشريط ---------- */

  function edgePerM(e) {
    if (!e) return 0;
    var p = num(e.price) || 0;
    if (e.unit !== 'roll') return p;
    var rl = num(e.rollLen);
    return rl ? p / rl : null;   // null = طول اللفة مش معروف
  }

  function edgeDim(e) {
    if (!e) return '';
    if (num(e.width)) return num(e.width) + ' mm';
    if (num(e.thickness)) return num(e.thickness) + ' mm';
    return '';
  }

  global.KAT_PRICES = {
    KIND: KIND, LS_KEY: LS_KEY,
    parse: parse, normalize: normalize,
    apply: apply, fromState: fromState,
    get: get, save: save, load: load, clear: clear,
    status: status, edgePerM: edgePerM, edgeDim: edgeDim,
    fmtDay: fmtDay, todayISO: todayISO, dayOf: dayOf
  };
})(typeof window !== 'undefined' ? window : globalThis);
