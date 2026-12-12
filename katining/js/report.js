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

  function costs(nestResults, edgeTot, settings) {
    var boards = 0, sheets = 0;
    nestResults.forEach(function (g) {
      boards += g.sheets * (parseFloat(g.mat.price) || 0);
      sheets += g.sheets;
    });
    var edge = edgeTot.reduce(function (s, e) { return s + e.cost; }, 0);
    var cutting = sheets * (parseFloat(settings.cuttingCost) || 0);
    return { boards: boards, edge: edge, cutting: cutting, total: boards + edge + cutting, sheets: sheets };
  }

  function totals(parts) {
    var count = 0, area = 0;
    parts.forEach(function (p) { count += p.qty; area += p.w * p.h * p.qty; });
    return { count: count, area: area };
  }

  global.KAT_REPORT = { edgeTotals: edgeTotals, costs: costs, totals: totals };
})(typeof window !== 'undefined' ? window : globalThis);
