/* التصدير: CSV و Excel وطباعة PDF */
(function (global) {
  'use strict';

  function download(name, mime, content) {
    var blob = new Blob([content], { type: mime + ';charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function toCSV(rows) {
    return '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // SpreadsheetML 2003 — بيفتح في Excel وبيحافظ على العربي
  function toExcel(sheets) {
    var x = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<?mso-application progid="Excel.Sheet"?>\n' +
      '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" ' +
      'xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">' +
      '<Styles><Style ss:ID="h"><Font ss:Bold="1"/><Interior ss:Color="#EFE6E7" ss:Pattern="Solid"/></Style></Styles>';
    sheets.forEach(function (sh) {
      x += '<Worksheet ss:Name="' + esc(sh.name.substring(0, 31)) + '"><Table>';
      sh.rows.forEach(function (row, ri) {
        x += '<Row>';
        row.forEach(function (c) {
          var isNum = (typeof c === 'number');
          x += '<Cell' + (ri === 0 ? ' ss:StyleID="h"' : '') + '><Data ss:Type="' + (isNum ? 'Number' : 'String') + '">' + esc(c) + '</Data></Cell>';
        });
        x += '</Row>';
      });
      x += '</Table></Worksheet>';
    });
    return x + '</Workbook>';
  }

  global.KAT_EXPORT = { download: download, toCSV: toCSV, toExcel: toExcel };
})(typeof window !== 'undefined' ? window : globalThis);
