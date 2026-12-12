/* معاينة ثلاثية الأبعاد — بترسم نفس موديل قائمة القطع (نفس layout ونفس القطع)
   من غير أي مكتبة خارجية: إسقاط منظوري + ترتيب بالأبعد + تظليل بسيط. */
(function (global) {
  'use strict';

  var E = global.KAT_ENGINE;

  /* ---------- ألوان ---------- */
  var C = {
    body: [233, 226, 218],
    door: [244, 239, 233],
    shelf: [219, 208, 194],
    back: [206, 197, 188],
    plinth: [199, 189, 179],
    drawer: [226, 216, 203],
    edge: 'rgba(60,42,45,.55)'
  };

  function shade(c, k) {
    return 'rgb(' + Math.min(255, Math.round(c[0] * k)) + ',' + Math.min(255, Math.round(c[1] * k)) + ',' + Math.min(255, Math.round(c[2] * k)) + ')';
  }

  /* ---------- الموديل ---------- */

  function thickOf(mats, id, dflt) {
    if (mats) for (var i = 0; i < mats.length; i++) if (mats[i].id === id) return Math.max(1, mats[i].thickness || dflt);
    return dflt;
  }

  function boxesFor(u, res, mode, mats) {
    var lay = res && res.layout;
    if (!lay) return { boxes: [], lay: null };
    var t = lay.t, W = lay.W, H = lay.H, D = lay.D, ph = lay.plinthH || 0;
    var parts = res.parts || [];
    function part(nm) {
      for (var i = 0; i < parts.length; i++) if (parts[i].nameAr.indexOf(nm) === 0) return parts[i];
      return null;
    }
    var shelfP = part('رف');
    var sideP = part('جانب درج');
    var backP = part('ظهر');
    var shelfD = shelfP ? shelfP.h : Math.max(50, D - 20);
    var boxH = sideP ? sideP.h : 150;
    var boxD = sideP ? sideP.w : Math.max(150, D - 60);
    var bt = thickOf(mats, u.backMat, 6);                 // سمك الظهر من الخامة
    var dt = thickOf(mats, u.doorMat, 18);                // سمك الضلفة من الخامة

    var bx = [];
    function B(x0, x1, y0, y1, z0, z1, col, extra) {
      var o = { x0: x0, x1: x1, y0: y0, y1: y1, z0: z0, z1: z1, c: col };
      if (extra) for (var k in extra) o[k] = extra[k];
      bx.push(o);
    }

    // الجوانب والسقف والقاعدة والظهر
    B(0, t, 0, H, 0, D, C.body);
    B(W - t, W, 0, H, 0, D, C.body);
    B(t, W - t, H - t, H, 0, D, C.body);
    B(t, W - t, ph, ph + t, 0, D, C.body);
    if (ph > 0) B(0, W, 0, ph, D - 18, D, C.plinth);
    if (bt > 0) B(0, W, 0, H, 0, bt, C.back);

    var bottomY = ph + t, topY = H - t;
    var comps = lay.comps || [];
    comps.forEach(function (c, ci) {
      if (ci > 0) B(c.x - t, c.x, 0, H, 0, D, C.body);
      // الأرفف
      for (var s = 1; s <= c.shelves; s++) {
        var y = bottomY + (topY - bottomY) * s / (c.shelves + 1);
        B(c.x, c.x + c.w, y - t / 2, y + t / 2, bt, bt + shelfD, C.shelf);
      }
      // الأدراج من تحت لفوق
      var fhs = (c.fhs && c.fhs.length) ? c.fhs : null;
      if (c.drawers > 0) {
        var yb = ph;                       // الأوش من قمة الوزرة لسقف الوحدة
        for (var d = 0; d < c.drawers; d++) {
          var fh = fhs ? fhs[d] : (H - ph - (c.drawers + 1) * (c.dgap || 3)) / c.drawers;
          if (!(fh > 0)) continue;
          var y0 = yb, y1 = yb + fh;
          var boxY = Math.max(bottomY, y0 + 10);
          // صندوق الدرج
          B(c.x + 13, c.x + c.w - 13, boxY, boxY + boxH, bt, bt + boxD, C.drawer,
            mode.open ? { dz: boxD * 0.62 } : null);
          // وش الدرج
          B(c.x + 1, c.x + c.w - 1, y0, y1, D, D + dt, C.door,
            mode.open ? { dz: boxD * 0.62 } : (mode.hide ? { hide: true } : null));
          yb = y1 + (c.dgap || 3);
        }
      }
      // الضلف
      if (c.doors > 0 && c.drawers === 0) {
        var n = c.doors, gap = c.gap || 3;
        var dw = (c.w - (n + 1) * gap) / n;
        for (var k = 0; k < n; k++) {
          var x0 = c.x + gap + k * (dw + gap);
          var x1 = x0 + dw;
          var extra = null;
          if (mode.hide) extra = { hide: true };
          else if (mode.open) {
            var hingeRight = (k % 2 === 0);
            extra = { rotY: { ang: hingeRight ? -1.15 : 1.15, px: hingeRight ? x1 : x0, pz: D + dt } };
          }
          B(x0, x1, ph + gap, H - gap, D, D + dt, C.door, extra);
        }
      }
    });

    return { boxes: bx, lay: lay };
  }

  /* ---------- العرض ---------- */

  function View(canvas, opts) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
    this.yaw = -0.62;
    this.pitch = 0.42;
    this.dist = 2.9;
    this.focal = 1;
    this.panX = 0; this.panY = 0;
    this.model = { boxes: [], lay: null };
    this.mode = { open: false, hide: false };
    this.opts = opts || {};
    this.ptr = {};
    this.bind();
  }

  View.prototype.setModel = function (m) {
    this.model = m;
    var lay = m.lay;
    var w = lay ? Math.max(lay.W, lay.H, lay.D) : 1000;
    this.scale = 1 / w;                     // كل حاجة تتحول لوحدة واحدة
    this.center = lay ? { x: lay.W / 2, y: lay.H / 2, z: lay.D / 2 } : { x: 0, y: 0, z: 0 };
    this.draw();
  };

  View.prototype.bind = function () {
    var self = this, cv = this.cv;
    cv.style.touchAction = 'none';
    function pos(e) {
      var r = cv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    cv.addEventListener('pointerdown', function (e) {
      cv.setPointerCapture(e.pointerId);
      self.ptr[e.pointerId] = pos(e);
      self.moved = 0;
      if (Object.keys(self.ptr).length === 2) {
        var ids = Object.keys(self.ptr);
        self.pinch0 = dist(self.ptr[ids[0]], self.ptr[ids[1]]);
        self.dist0 = self.dist;
      }
    });
    cv.addEventListener('pointermove', function (e) {
      if (!self.ptr[e.pointerId]) return;
      var prev = self.ptr[e.pointerId];
      var p = pos(e);
      self.ptr[e.pointerId] = p;
      var ids = Object.keys(self.ptr);
      if (ids.length >= 2) {
        var a = self.ptr[ids[0]], b = self.ptr[ids[1]];
        var d = dist(a, b);
        if (self.pinch0 > 0) {
          self.dist = Math.max(0.9, Math.min(7, self.dist0 * self.pinch0 / Math.max(1, d)));
        }
        self.panX += (p.x - prev.x) * 0.5;
        self.panY += (p.y - prev.y) * 0.5;
      } else {
        var dx = p.x - prev.x, dy = p.y - prev.y;
        self.yaw += dx * 0.011;
        self.pitch = Math.max(-1.35, Math.min(1.35, self.pitch + dy * 0.009));
      }
      self.moved++;
      self.draw();
    });
    function up(e) {
      delete self.ptr[e.pointerId];
      if (Object.keys(self.ptr).length < 2) self.pinch0 = 0;
    }
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('pointerleave', up);
    cv.addEventListener('wheel', function (e) {
      e.preventDefault();
      self.dist = Math.max(0.9, Math.min(7, self.dist * (1 + (e.deltaY > 0 ? 0.12 : -0.12))));
      self.draw();
    }, { passive: false });
    window.addEventListener('resize', function () { self.draw(); });
  };

  function dist(a, b) { var dx = a.x - b.x, dy = a.y - b.y; return Math.sqrt(dx * dx + dy * dy); }

  View.prototype.reset = function () {
    this.yaw = -0.62; this.pitch = 0.42; this.dist = 2.9;
    this.panX = 0; this.panY = 0;
    this.draw();
  };

  View.prototype.draw = function () {
    var cv = this.cv, ctx = this.ctx;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = cv.clientWidth || 600, h = cv.clientHeight || 380;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fbf8f6';
    ctx.fillRect(0, 0, w, h);

    var self = this;
    var f = Math.min(w, h) * 0.95;
    var ox = w / 2 + this.panX, oy = h / 2 + this.panY;
    var cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    var cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    var sc = this.scale || 0.001, ctr = this.center;
    var L = [0.35, 0.62, 0.7];

    function tp(x, y, z) {
      x = (x - ctr.x) * sc; y = (y - ctr.y) * sc; z = (z - ctr.z) * sc;
      var x1 = x * cy - z * sy, z1 = x * sy + z * cy;
      var y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      var zc = z2 + self.dist;
      if (zc < 0.15) zc = 0.15;
      return { x: ox + (x1 / zc) * f, y: oy - (y1 / zc) * f, z: zc, wx: x1, wy: y1, wz: z2 };
    }

    var faces = [];
    (this.model.boxes || []).forEach(function (b) {
      if (b.hide) return;
      var x0 = b.x0, x1 = b.x1, y0 = b.y0, y1 = b.y1, z0 = b.z0, z1 = b.z1;
      if (b.rotY) {
        var a = b.rotY.ang, ca = Math.cos(a), sa = Math.sin(a), px = b.rotY.px, pz = b.rotY.pz;
        function rot(x, z) { var dx = x - px, dz = z - pz; return [px + dx * ca - dz * sa, pz + dx * sa + dz * ca]; }
        var p1 = rot(x0, z0), p2 = rot(x1, z0), p3 = rot(x1, z1), p4 = rot(x0, z1);
        var q = [p1, p2, p3, p4];
        var xs = q.map(function (p) { return p[0]; }), zs = q.map(function (p) { return p[1]; });
        x0 = Math.min.apply(null, xs); x1 = Math.max.apply(null, xs);
        z0 = Math.min.apply(null, zs); z1 = Math.max.apply(null, zs);
      }
      if (b.dz) { z0 += b.dz; z1 += b.dz; }
      var V = [
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]
      ].map(function (p) { return tp(p[0], p[1], p[2]); });
      var quads = [
        [0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]
      ];
      quads.forEach(function (qi) {
        var p = qi.map(function (i) { return V[i]; });
        var area = 0;
        for (var i = 0; i < 4; i++) {
          var a2 = p[i], b2 = p[(i + 1) % 4];
          area += (a2.x * b2.y - b2.x * a2.y);
        }
        if (area <= 0) return;                     // وش متخفي
        var zz = (p[0].z + p[1].z + p[2].z + p[3].z) / 4;
        faces.push({ p: p, z: zz, c: b.c });
      });
    });

    faces.sort(function (a, b) { return b.z - a.z; });

    faces.forEach(function (fa) {
      var p = fa.p;
      // اتجاه الوش للتظليل
      var ux = p[1].wx - p[0].wx, uy = p[1].wy - p[0].wy, uz = p[1].z - p[0].z;
      var vx = p[3].wx - p[0].wx, vy = p[3].wy - p[0].wy, vz = p[3].z - p[0].z;
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      var dot = Math.abs((nx * L[0] + ny * L[1] + nz * L[2]) / nl);
      var k = 0.62 + 0.42 * dot;
      ctx.beginPath();
      ctx.moveTo(p[0].x, p[0].y);
      for (var i = 1; i < 4; i++) ctx.lineTo(p[i].x, p[i].y);
      ctx.closePath();
      ctx.fillStyle = shade(fa.c, k);
      ctx.fill();
      ctx.strokeStyle = C.edge;
      ctx.lineWidth = 0.6;
      ctx.stroke();
    });

    // المقاسات
    var lay = this.model.lay;
    if (lay && this.opts.dims !== false) {
      var a1 = tp(0, 0, lay.D + 40), a2 = tp(lay.W, 0, lay.D + 40);
      var b1 = tp(-40, 0, lay.D), b2 = tp(-40, lay.H, lay.D);
      var c1 = tp(lay.W + 30, 0, 0), c2 = tp(lay.W + 30, 0, lay.D);
      ctx.font = '700 12px system-ui,Tahoma,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#7b1e2b';
      ctx.fillText(Math.round(lay.W) + ' mm', (a1.x + a2.x) / 2, (a1.y + a2.y) / 2 + 16);
      ctx.fillText(Math.round(lay.H) + ' mm', b2.x, (b1.y + b2.y) / 2);
      ctx.fillText(Math.round(lay.D) + ' mm', (c1.x + c2.x) / 2, (c1.y + c2.y) / 2 + 16);
    }

    // زاوية
    if (!(this.model.boxes || []).length) {
      ctx.fillStyle = '#6a5558';
      ctx.textAlign = 'center';
      ctx.font = '600 13px system-ui,Tahoma,sans-serif';
      ctx.fillText('مفيش وحدة تتعرض', w / 2, h / 2);
    }
  };

  global.KAT_3D = {
    boxesFor: boxesFor,
    create: function (canvas, opts) { return new View(canvas, opts); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
