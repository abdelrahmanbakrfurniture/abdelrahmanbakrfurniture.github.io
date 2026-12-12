/* التقارير: الإجماليات، أطوال الحواف، التكاليف */
(function (global) {
  'use strict';

  function edgeTotals(parts, edges, wastePct) {
    var byId = {};
    parts.forEach(function (p) {
      if (!p.edgeId || !p.edge) return;
      var len = (((p.edge.front || 0) + (p.edge.back || 0)) * p.w + ((p.edge.left || 0) + (p.edge.right || 0)) * p.h) * p.qty;
      if (len <= 0) return;
      byId[p.edgeId] = (byId[p.edgeId] || 0) + len;
    });
    var wf = 1 + (parseFloat(wastePct) || 0) / 100;
    return Object.keys(byId).map(function (id) {
      var e = null;
      for (var i = 0; i < edges.length; i++) if (edges[i].id === id) e = edges[i];
      return {
        id: id,
        name: e ? e.name : id,
        thickness: e ? e.thickness : 0,
        color: e ? e.color : '',
        price: e ? e.price : 0,
        mm: byId[id],
        meters: (byId[id] / 1000) * wf,
        cost: (byId[id] / 1000) * wf * (e ? e.price : 0)
      };
    }).sort(function (a, b) { return b.meters - a.meters; });
  }

  function hingeCount(h) { return h <= 1000 ? 2 : h <= 1600 ? 3 : h <= 2000 ? 4 : 5; }

  function hardwareTotals(units, hardware) {
    var qty = {};
    (hardware || []).forEach(function (h) { qty[h.id] = 0; });
    var slides = (hardware || []).filter(function (h) { return h.basis === 'perSlide'; })
      .slice().sort(function (a, b) { return b.size - a.size; });
    (units || []).forEach(function (u) {
      var m = u.metrics;
      if (!m) return;
      var c = Math.max(1, Math.round(u.count || 1));
      (hardware || []).forEach(function (h) {
        var per = 0;
        switch (h.basis) {
          case 'hingePerLeaf': per = m.doorLeaves.reduce(function (s, hh) { return s + hingeCount(hh); }, 0) * (h.factor || 1); break;
          case 'perLeaf': per = (m.doorLeaves.length + (m.drawerFronts || 0)) * (h.factor || 1); break;
          case 'perShelf': per = m.shelves * (h.factor || 1); break;
          case 'perCompartment': per = m.comps * (h.factor || 1); break;
          case 'perUnit': per = (h.factor || 1); break;
          case 'perUnitNoPlinth': per = (m.plinthH > 0 ? 0 : (h.factor || 1)); break;
          case 'manual': per = (h.factor || 1); break;
          default: per = 0;
        }
        qty[h.id] += per * c;
      });
      (m.drawerDepths || []).forEach(function (d) {
        var pick = null;
        for (var i = 0; i < slides.length; i++) { if (slides[i].size <= d) { pick = slides[i]; break; } }
        if (!pick && slides.length) pick = slides[slides.length - 1];
        if (pick) qty[pick.id] += 1 * c;
      });
    });
    return (hardware || []).map(function (h) {
      var q = Math.round((qty[h.id] || 0) * 100) / 100;
      return {
        id: h.id, nameAr: h.nameAr, nameEn: h.nameEn, unitAr: h.unitAr, unitEn: h.unitEn,
        price: +(h.price || 0), qty: q, cost: q * (h.price || 0)
      };
    }).filter(function (r) { return r.qty > 0; });
  }

  function costs(nestResults, edgeTot, settings, hwTot) {
    var boards = 0, sheets = 0;
    nestResults.forEach(function (g) {
      boards += g.sheets * (parseFloat(g.mat.price) || 0);
      sheets += g.sheets;
    });
    var edge = edgeTot.reduce(function (s, e) { return s + e.cost; }, 0);
    var cutting = sheets * (parseFloat(settings.cuttingCost) || 0);
    var hardware = (hwTot || []).reduce(function (s, h) { return s + h.cost; }, 0);
    return { boards: boards, edge: edge, cutting: cutting, hardware: hardware, total: boards + edge + cutting + hardware, sheets: sheets };
  }

  function totals(parts) {
    var count = 0, area = 0;
    parts.forEach(function (p) { count += p.qty; area += p.w * p.h * p.qty; });
    return { count: count, area: area };
  }

  global.KAT_REPORT = { edgeTotals: edgeTotals, costs: costs, totals: totals, hardwareTotals: hardwareTotals, hingeCount: hingeCount };
})(typeof window !== 'undefined' ? window : globalThis);
