/* ==========================================================================
   AeroNav Study System — Remade Interactive Simulators & Animation Engine
   9 Exact, Animated, Collision-Free Aviation Labs (HiDPI Canvas + SVG)
   ========================================================================== */

(function () {
  'use strict';

  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;

  function fontSerif(sizePx, bold = false) {
    return `${bold ? 'bold ' : ''}${sizePx}px "Times New Roman", "Noto Serif SC", "SimSun", serif`;
  }

  function renderMath(el) {
    if (window.renderMathInElement && el) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    }
  }
  window.renderMath = renderMath;

  function mod360(a) {
    let r = a % 360;
    if (r < 0) r += 360;
    return r;
  }

  function wrap180(a) {
    let r = mod360(a);
    if (r > 180) r -= 360;
    return r;
  }

  function fmtAngle(a) {
    const v = Math.round(mod360(a)) % 360;
    return String(v).padStart(3, '0') + '°';
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function setupCanvas(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawGridBg(ctx, w, h, step = 28) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#061124');
    grad.addColorStop(1, '#091A34');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.075)';
    ctx.lineWidth = 1;
    for (let x = step; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
  }

  /**
   * Collision-free, bounds-clamped pill badge for canvas labels.
   * Ensures every fillText call stays strictly inside [0, w] x [0, h].
   */
  function drawBadge(ctx, text, x, y, opts = {}) {
    const {
      color = '#F8FAFC',
      bg = 'rgba(6, 14, 28, 0.88)',
      border = 'rgba(148, 163, 184, 0.35)',
      fontSize = 12,
      bold = true,
      align = 'center',
      padX = 7,
      padY = 4,
      w = 520,
      h = 340,
      margin = 6
    } = opts;

    ctx.save();
    ctx.font = fontSerif(fontSize, bold);
    const tw = ctx.measureText(text).width;
    const bw = Math.min(w - margin * 2, tw + padX * 2);
    const bh = fontSize + padY * 2;

    let bx = align === 'left' ? x : (align === 'right' ? x - bw : x - bw / 2);
    let by = y - bh / 2;
    bx = clamp(bx, margin, Math.max(margin, w - bw - margin));
    by = clamp(by, margin, Math.max(margin, h - bh - margin));

    const r = 5;
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(bx + r, by);
    ctx.lineTo(bx + bw - r, by);
    ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + r);
    ctx.lineTo(bx + bw, by + bh - r);
    ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh);
    ctx.lineTo(bx + r, by + bh);
    ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - r);
    ctx.lineTo(bx, by + r);
    ctx.quadraticCurveTo(bx, by, bx + r, by);
    ctx.closePath();
    ctx.fill();

    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + padX, by + bh / 2 + 0.5);
    ctx.restore();
  }

  /**
   * Draws bare text safely clamped inside canvas bounds.
   */
  function drawTextClamped(ctx, text, x, y, w, h, color = '#94A3B8', fontSize = 11, bold = false, align = 'left') {
    ctx.save();
    ctx.font = fontSerif(fontSize, bold);
    const tw = ctx.measureText(text).width;
    const pad = 5;
    let tx = align === 'center' ? x - tw / 2 : (align === 'right' ? x - tw : x);
    tx = clamp(tx, pad, Math.max(pad, w - tw - pad));
    const ty = clamp(y, fontSize + 3, h - 5);
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, tx, ty);
    ctx.restore();
    return { x: tx, y: ty - fontSize, w: tw, h: fontSize + 3 };
  }

  /**
   * Tracks occupied bounding boxes on a canvas and places labels without overlap.
   */
  function createLabelPlacer(w, h, initialRects = []) {
    const rects = initialRects.map(r => ({ ...r }));

    function rectOverlap(a, b, pad = 3) {
      const ix = Math.max(0, Math.min(a.x + a.w + pad, b.x + b.w + pad) - Math.max(a.x - pad, b.x - pad));
      const iy = Math.max(0, Math.min(a.y + a.h + pad, b.y + b.h + pad) - Math.max(a.y - pad, b.y - pad));
      return ix * iy;
    }

    function scoreRect(candidate, pad = 3) {
      let overlap = 0;
      for (const r of rects) {
        overlap += rectOverlap(candidate, r, pad);
      }
      return overlap;
    }

    return {
      rects,
      reserve(x, y, rw, rh) {
        rects.push({ x, y, w: rw, h: rh });
      },
      badge(ctx, text, x, y, opts = {}) {
        const fontSize = opts.fontSize || 12;
        const bold = opts.bold !== undefined ? opts.bold : true;
        const padX = opts.padX !== undefined ? opts.padX : 7;
        const padY = opts.padY !== undefined ? opts.padY : 4;
        const align = opts.align || 'center';
        const margin = opts.margin !== undefined ? opts.margin : 6;
        const leader = Boolean(opts.leader);

        ctx.save();
        ctx.font = fontSerif(fontSize, bold);
        const tw = ctx.measureText(text).width;
        ctx.restore();

        const bw = Math.min(w - margin * 2, tw + padX * 2);
        const bh = fontSize + padY * 2;
        const offsets = opts.offsets || [
          [0, 0], [0, -22], [0, 22], [28, 0], [-28, 0],
          [0, -38], [0, 38], [44, -18], [-44, -18], [44, 18], [-44, 18],
          [60, 0], [-60, 0], [0, -56], [0, 56], [70, -34], [-70, -34], [70, 34], [-70, 34]
        ];

        let best = null;
        let bestCost = Infinity;
        for (let i = 0; i < offsets.length; i++) {
          const [ox, oy] = offsets[i];
          let bx = align === 'left' ? x + ox : (align === 'right' ? x + ox - bw : x + ox - bw / 2);
          let by = y + oy - bh / 2;
          bx = clamp(bx, margin, Math.max(margin, w - bw - margin));
          by = clamp(by, margin, Math.max(margin, h - bh - margin));
          const cand = { x: bx, y: by, w: bw, h: bh };
          const ov = scoreRect(cand, 3);
          const distPenalty = Math.hypot(ox, oy) * 0.15;
          const cost = ov * 1000 + distPenalty;
          if (ov === 0) {
            best = cand;
            break;
          }
          if (cost < bestCost) {
            bestCost = cost;
            best = cand;
          }
        }

        const cxFinal = best.x + bw / 2;
        const cyFinal = best.y + bh / 2;
        if (leader && Math.hypot(cxFinal - x, cyFinal - y) > 16) {
          ctx.save();
          ctx.strokeStyle = opts.border || 'rgba(148, 163, 184, 0.45)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(clamp(x, best.x, best.x + bw), clamp(y, best.y, best.y + bh));
          ctx.stroke();
          ctx.restore();
        }

        drawBadge(ctx, text, best.x, cyFinal, { ...opts, align: 'left', w, h, margin });
        rects.push(best);
        return best;
      },
      text(ctx, text, x, y, color = '#94A3B8', fontSize = 11, bold = false, align = 'left') {
        const box = drawTextClamped(ctx, text, x, y, w, h, color, fontSize, bold, align);
        rects.push(box);
        return box;
      }
    };
  }

  /**
   * Cours 4 Slide 9 normalized vector with 1 (Vp), 2 (Vs), or 3 (Vw) chevrons.
   */
  function drawVector(ctx, x1, y1, x2, y2, color, width = 2.5, chevrons = 1, dashed = false) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const angle = Math.atan2(dy, dx);
    const headLen = Math.min(10, Math.max(6, len * 0.28));

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    if (dashed) ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    const count = clamp(chevrons, 1, 3);
    const step = Math.min(6.5, len / (count + 1.4));
    for (let i = 0; i < count; i++) {
      const tipX = x2 - i * step * Math.cos(angle);
      const tipY = y2 - i * step * Math.sin(angle);
      if (i === 0) {
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX - headLen * Math.cos(angle - 0.44), tipY - headLen * Math.sin(angle - 0.44));
        ctx.lineTo(tipX - headLen * Math.cos(angle + 0.44), tipY - headLen * Math.sin(angle + 0.44));
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.lineWidth = Math.max(1.8, width * 0.85);
        ctx.beginPath();
        ctx.moveTo(tipX - headLen * 0.85 * Math.cos(angle - 0.48), tipY - headLen * 0.85 * Math.sin(angle - 0.48));
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(tipX - headLen * 0.85 * Math.cos(angle + 0.48), tipY - headLen * 0.85 * Math.sin(angle + 0.48));
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /**
   * Draws an angular arc/sector between two aviation headings (000° = North/Up, clockwise).
   */
  function drawAngleArc(ctx, cx, cy, r, startNavDeg, endNavDeg, color, ccw = false, fillAlpha = 0.14) {
    const a1 = (startNavDeg - 90) * DEG;
    const a2 = (endNavDeg - 90) * DEG;
    ctx.save();
    if (fillAlpha > 0) {
      ctx.fillStyle = color;
      ctx.globalAlpha = fillAlpha;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a1, a2, ccw);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a1, a2, ccw);
    ctx.stroke();
    ctx.restore();
  }

  function drawAircraft(ctx, x, y, headingDeg, scale = 1, fill = '#FBBF24', stroke = '#071326') {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(headingDeg * DEG);
    ctx.scale(scale, scale);
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -17);
    ctx.lineTo(3.2, -5.5);
    ctx.lineTo(15.5, 2.5);
    ctx.lineTo(15.5, 5.5);
    ctx.lineTo(3.2, 3.2);
    ctx.lineTo(2.5, 11.5);
    ctx.lineTo(7.5, 14.5);
    ctx.lineTo(7.5, 16.5);
    ctx.lineTo(0, 14.5);
    ctx.lineTo(-7.5, 16.5);
    ctx.lineTo(-7.5, 14.5);
    ctx.lineTo(-2.5, 11.5);
    ctx.lineTo(-3.2, 3.2);
    ctx.lineTo(-15.5, 5.5);
    ctx.lineTo(-15.5, 2.5);
    ctx.lineTo(-3.2, -5.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  /* ========================================================================
     Shared Visibility-Aware Animation Scheduler & Pointer Drag Helper
     ======================================================================== */
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animRegistry = new Map();
  let rafId = null;
  let lastTs = null;

  function ensureAnimLoop() {
    if (rafId !== null || typeof window.requestAnimationFrame !== 'function') return;
    let anyActive = false;
    animRegistry.forEach(entry => {
      if (entry.visible && !entry.paused) anyActive = true;
    });
    if (!anyActive) return;

    const tick = ts => {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      let stillActive = false;
      animRegistry.forEach(entry => {
        if (entry.visible && !entry.paused) {
          entry.time += dt;
          entry.draw(entry.time);
          stillActive = true;
        }
      });
      if (stillActive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastTs = null;
      }
    };
    rafId = window.requestAnimationFrame(tick);
  }

  function registerLabAnimation(key, targetEl, drawFn) {
    const entry = {
      el: targetEl,
      draw: drawFn,
      time: 0,
      visible: true,
      paused: Boolean(prefersReduced)
    };
    animRegistry.set(key, entry);

    const toggleBtn = document.querySelector(`[data-anim-toggle="${key}"]`);
    function syncBtn() {
      if (!toggleBtn) return;
      const isCompact = !toggleBtn.textContent.includes('Animation') && !toggleBtn.textContent.includes('Play');
      toggleBtn.classList.toggle('paused', entry.paused);
      toggleBtn.textContent = entry.paused
        ? (isCompact ? '▶' : '▶ Play')
        : (isCompact ? '⏸' : '⏸ Animation');
    }
    if (toggleBtn) {
      syncBtn();
      toggleBtn.addEventListener('click', () => {
        entry.paused = !entry.paused;
        syncBtn();
        if (!entry.paused) ensureAnimLoop();
      });
    }

    if (typeof window.IntersectionObserver === 'function' && targetEl) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          entry.visible = en.isIntersecting;
          if (entry.visible && !entry.paused) ensureAnimLoop();
        });
      }, { threshold: 0.05 });
      io.observe(targetEl);
    }

    drawFn(0);
    if (!entry.paused) ensureAnimLoop();
    return entry;
  }

  function attachCanvasDrag(canvas, logicalW, logicalH, handlers) {
    if (!canvas) return;
    let dragging = false;
    function getLocal(e) {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * logicalW;
      const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * logicalH;
      return { x: clamp(x, 0, logicalW), y: clamp(y, 0, logicalH) };
    }
    canvas.addEventListener('pointerdown', e => {
      dragging = true;
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      const pt = getLocal(e);
      if (handlers.onDown) handlers.onDown(pt, e);
      if (handlers.onDrag) handlers.onDrag(pt, e);
    });
    canvas.addEventListener('pointermove', e => {
      if (!dragging) return;
      const pt = getLocal(e);
      if (handlers.onDrag) handlers.onDrag(pt, e);
    });
    const end = e => {
      if (!dragging) return;
      dragging = false;
      if (handlers.onUp) handlers.onUp(getLocal(e), e);
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
  }

  /* ========================================================================
     LAB 1 · Units Converter & Interactive Airspace Classes A–G
     ======================================================================== */
  function initLab1() {
    const nmIn = document.getElementById('u-nm');
    const ktIn = document.getElementById('u-kt');
    const ftIn = document.getElementById('u-ft');

    function updateUnits() {
      const nm = Math.max(0, parseFloat(nmIn.value) || 0);
      const kt = Math.max(1, parseFloat(ktIn.value) || 1);
      const ft = Math.max(0, parseFloat(ftIn.value) || 0);
      document.getElementById('u-nm-out').textContent = `${(nm * 1.852).toFixed(1)} km · ${Math.round(nm * 6076.1).toLocaleString()} ft`;
      document.getElementById('u-kt-out').textContent = `${(kt * 1.852).toFixed(1)} km/h · ${(kt / 60).toFixed(2)} NM/min`;
      document.getElementById('u-ft-out').textContent = `${Math.round(ft * 0.3048).toLocaleString()} m · FL ${String(Math.round(ft / 100)).padStart(3, '0')}`;
      const mins = (nm / kt) * 60;
      const h = Math.floor(mins / 60);
      const m = Math.round(mins % 60);
      document.getElementById('u-time-out').textContent = `${h} h ${String(m).padStart(2, '0')} min (${mins.toFixed(1)} min)`;
    }
    [nmIn, ktIn, ftIn].forEach(el => el && el.addEventListener('input', updateUnits));
    updateUnits();

    const btns = document.querySelectorAll('.seg-btn[data-airspace]');
    const svgZones = document.querySelectorAll('#svg-airspace .airspace-pill[data-airspace]');

    function selectAirspace(cls) {
      const info = window.AERONAV_DATA.airspaceClasses[cls];
      if (!info) return;
      btns.forEach(b => b.classList.toggle('active', b.dataset.airspace === cls));
      svgZones.forEach(z => z.classList.toggle('active-zone', z.dataset.airspace === cls));
      const box = document.getElementById('airspace-detail');
      box.style.borderLeftColor = info.color;
      box.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
          <span class="tag" style="background:${info.color};color:#fff;">${info.name}</span>
          <strong style="font-size:0.92rem;">${info.limits}</strong>
        </div>
        <div class="zh zh-sub" style="margin-bottom:6px;">${info.limitsZh}</div>
        <div style="font-size:0.89rem;">${info.rules}</div>
        <div class="zh zh-pane">${info.rulesZh}</div>
      `;
      renderMath(box);
    }

    document.querySelectorAll('[data-airspace]').forEach(el => {
      el.addEventListener('click', () => selectAirspace(el.dataset.airspace));
    });
    selectAirspace('A');
  }

  /* ========================================================================
     LAB 2 · Earth Geometry (3D Globe Race) & UTC 3-Step Timeline Canvas
     ======================================================================== */
  function initLab2() {
    const canvas = document.getElementById('canvas-earth');
    if (!canvas) return;
    const latEl = document.getElementById('earth-lat');
    const dlonEl = document.getElementById('earth-dlon');

    let yawDeg = 0;
    let tiltDeg = 22;
    let unfoldVal = 0;       // 0 = 3D Globe, 1 = 2D Mercator Projection
    let targetUnfold = 0;
    let lastUnfoldAnimT = null;
    const unfoldBtn = document.getElementById('earth-unfold-btn');
    const earthHint = document.getElementById('earth-hint');

    function project3D(latD, lonD, yawD, tiltD, cx, cy, R) {
      const la = latD * DEG;
      const lo = (lonD - yawD) * DEG;
      const t = tiltD * DEG;
      const x3 = Math.cos(la) * Math.sin(lo);
      const y3 = Math.sin(la);
      const z3 = Math.cos(la) * Math.cos(lo);
      const yr = y3 * Math.cos(t) - z3 * Math.sin(t);
      const zr = y3 * Math.sin(t) + z3 * Math.cos(t);
      return { x: cx + x3 * R, y: cy - yr * R, z: zr };
    }

    const MERC_MAX_LAT = 78;
    const MERC_MAX_Y = Math.log(Math.tan(Math.PI / 4 + (MERC_MAX_LAT * DEG) / 2));

    function projectMercator2D(latD, lonD, mapX, mapY, mapW, mapH) {
      const clampedLat = clamp(latD, -MERC_MAX_LAT, MERC_MAX_LAT);
      const mercY = Math.log(Math.tan(Math.PI / 4 + (clampedLat * DEG) / 2));
      const x = mapX + ((clamp(lonD, -180, 180) + 180) / 360) * mapW;
      const y = mapY + mapH / 2 - (mercY / MERC_MAX_Y) * (mapH / 2);
      return { x, y, z: 1 };
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function drawSphereCurve(ctx, points, color, width, dashedBack = true, flatAlpha = 0) {
      if (points.length < 2) return;
      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1], p1 = points[i];
        if (Math.abs(p1.x - p0.x) > 220) continue;
        const front = flatAlpha > 0.65 || (p0.z >= 0 && p1.z >= 0);
        if (!front && !dashedBack) continue;
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = front ? width : Math.max(1, width * 0.5);
        ctx.globalAlpha = front ? 1 : (0.16 + 0.84 * flatAlpha);
        if (!front) ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
        ctx.restore();
      }
    }

    function renderEarth(animTime = 0) {
      // Advance smooth 3D <-> 2D Mercator unfold morph
      if (lastUnfoldAnimT === null) lastUnfoldAnimT = animTime;
      const dt = Math.max(0, Math.min(0.1, animTime - lastUnfoldAnimT));
      lastUnfoldAnimT = animTime;
      if (Math.abs(unfoldVal - targetUnfold) > 0.001) {
        const step = dt > 0 ? dt / 0.62 : 0.08;
        if (unfoldVal < targetUnfold) unfoldVal = Math.min(targetUnfold, unfoldVal + step);
        else unfoldVal = Math.max(targetUnfold, unfoldVal - step);
      } else {
        unfoldVal = targetUnfold;
      }
      const u = easeInOutCubic(unfoldVal);

      const phi = parseFloat(latEl.value);
      const dlon = parseFloat(dlonEl.value);
      document.getElementById('earth-lat-val').textContent = `${phi % 1 === 0 ? phi : phi.toFixed(1)}° N`;
      document.getElementById('earth-dlon-val').textContent = `${dlon % 1 === 0 ? dlon : dlon.toFixed(1)}°`;

      const loxo = dlon * 60 * Math.cos(phi * DEG);
      const sinHalf = Math.sin((dlon * DEG) / 2) * Math.cos(phi * DEG);
      const centralAngle = 2 * Math.asin(clamp(sinHalf, -1, 1)) * RAD;
      const ortho = centralAngle * 60;
      const gain = Math.max(0, loxo - ortho);
      const cosPhi = Math.cos(phi * DEG);

      document.getElementById('earth-loxo').textContent = `${Math.round(loxo).toLocaleString()} NM`;
      document.getElementById('earth-ortho').textContent = `${Math.round(ortho).toLocaleString()} NM`;
      document.getElementById('earth-gain').textContent = `${Math.round(gain).toLocaleString()} NM`;
      document.getElementById('earth-factor').textContent = `1′ lon = ${cosPhi.toFixed(3)} NM`;

      const { ctx, w, h } = setupCanvas(canvas, 520, 340);
      drawGridBg(ctx, w, h, 28);

      const cx = w / 2, cy = h / 2 + 12, R = 122;
      const mapX = 50, mapY = 66, mapW = 450, mapH = 232;
      const yawEff = yawDeg * (1 - u);
      const tiltEff = tiltDeg * (1 - u);

      function projectBlended(latD, lonD) {
        const p3 = project3D(latD, lonD, yawEff, tiltEff, cx, cy, R);
        if (u <= 0.001) return p3;
        const p2 = projectMercator2D(latD, lonD, mapX, mapY, mapW, mapH);
        return {
          x: p3.x + (p2.x - p3.x) * u,
          y: p3.y + (p2.y - p3.y) * u,
          z: p3.z * (1 - u) + u
        };
      }

      // 3D Polar axis & Sphere shading (fades out as globe unfolds)
      const poleN = project3D(90, 0, yawEff, tiltEff, cx, cy, R);
      const poleS = project3D(-90, 0, yawEff, tiltEff, cx, cy, R);
      if (u < 0.99) {
        ctx.save();
        ctx.globalAlpha = 1 - u;
        ctx.strokeStyle = 'rgba(226, 184, 87, 0.35)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(poleN.x, poleN.y - 16);
        ctx.lineTo(poleS.x, poleS.y + 12);
        ctx.stroke();
        ctx.setLineDash([]);

        const grad = ctx.createRadialGradient(cx - 38, cy - 38, 18, cx, cy, R);
        grad.addColorStop(0, '#1D4E89');
        grad.addColorStop(0.7, '#0D264B');
        grad.addColorStop(1, '#061226');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();
      }

      // 2D Mercator frame (fades in as globe unfolds)
      if (u > 0.01) {
        ctx.save();
        ctx.globalAlpha = u;
        const mGrad = ctx.createLinearGradient(mapX, mapY, mapX, mapY + mapH);
        mGrad.addColorStop(0, '#0B2244');
        mGrad.addColorStop(0.5, '#102F5C');
        mGrad.addColorStop(1, '#0B2244');
        ctx.fillStyle = mGrad;
        ctx.fillRect(mapX, mapY, mapW, mapH);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(mapX, mapY, mapW, mapH);
        ctx.restore();
      }

      // Graticule parallels (-60 to 60 step 30)
      for (let lat = -60; lat <= 60; lat += 30) {
        const pts = [];
        for (let lon = -180; lon <= 180; lon += 6) {
          pts.push(projectBlended(lat, lon));
        }
        drawSphereCurve(ctx, pts, lat === 0 ? 'rgba(56, 189, 248, 0.72)' : 'rgba(148, 163, 184, 0.34)', lat === 0 ? 1.6 : 1, true, u);
      }

      // Graticule meridians (every 30 deg)
      for (let lon = -180; lon <= 180; lon += 30) {
        if (lon === -180 && u < 0.1) continue;
        const pts = [];
        const maxLat = u > 0.01 ? MERC_MAX_LAT : 90;
        for (let lat = -maxLat; lat <= maxLat; lat += 6) {
          pts.push(projectBlended(lat, lon));
        }
        if (maxLat % 6 !== 0) pts.push(projectBlended(maxLat, lon));
        drawSphereCurve(ctx, pts, lon === 0 ? 'rgba(96, 165, 250, 0.58)' : 'rgba(148, 163, 184, 0.28)', lon === 0 ? 1.5 : 1, true, u);
      }

      // 2D Mercator axis tick labels (latitude on left, longitude along bottom)
      if (u > 0.55) {
        ctx.save();
        ctx.globalAlpha = clamp((u - 0.55) / 0.45, 0, 1);
        [60, 30, 0, -30, -60].forEach(lat => {
          const p = projectMercator2D(lat, -180, mapX, mapY, mapW, mapH);
          const lbl = lat === 0 ? '0°' : (lat > 0 ? `${lat}°N` : `${-lat}°S`);
          drawTextClamped(ctx, lbl, mapX - 6, p.y + 3.5, w, h, lat === 0 ? '#38BDF8' : '#94A3B8', 9.5, lat === 0, 'right');
        });
        [-180, -120, -60, 0, 60, 120, 180].forEach(lon => {
          const p = projectMercator2D(0, lon, mapX, mapY, mapW, mapH);
          const lbl = lon === 0 ? '0°' : (lon > 0 ? `${lon}°E` : `${-lon}°W`);
          drawTextClamped(ctx, lbl, p.x, mapY + mapH + 12, w, h, lon === 0 ? '#60A5FA' : '#94A3B8', 9.0, lon === 0, 'center');
        });
        ctx.restore();
      }

      // Active parallel Rhumb Line & Great Circle (full dlon up to 180 deg)
      const span = dlon;
      const loxoPts = [];
      for (let i = 0; i <= 48; i++) {
        const lo = -span / 2 + (span * i) / 48;
        loxoPts.push(projectBlended(phi, lo));
      }
      drawSphereCurve(ctx, loxoPts, '#F59E0B', 3.0, true, u);

      // Exact 3D slerp between A(phi, -span/2) and B(phi, +span/2), projected via blended 3D/Mercator
      const laR = phi * DEG;
      const p1 = { x: Math.cos(laR) * Math.sin(-span / 2 * DEG), y: Math.sin(laR), z: Math.cos(laR) * Math.cos(-span / 2 * DEG) };
      const p2 = { x: Math.cos(laR) * Math.sin(span / 2 * DEG), y: Math.sin(laR), z: Math.cos(laR) * Math.cos(span / 2 * DEG) };
      const dot = clamp(p1.x * p2.x + p1.y * p2.y + p1.z * p2.z, -1, 1);
      const omega = Math.acos(dot);
      const orthoPts = [];
      const isAntipodal = phi === 0 && span >= 179.9;
      let vertexLat = phi;
      for (let i = 0; i <= 48; i++) {
        const t = i / 48;
        if (isAntipodal) {
          orthoPts.push(projectBlended(0, -span / 2 + span * t));
          continue;
        }
        let x3, y3, z3;
        if (omega < 1e-4) {
          x3 = p1.x; y3 = p1.y; z3 = p1.z;
        } else {
          const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
          const s2 = Math.sin(t * omega) / Math.sin(omega);
          x3 = s1 * p1.x + s2 * p2.x;
          y3 = s1 * p1.y + s2 * p2.y;
          z3 = s1 * p1.z + s2 * p2.z;
        }
        const latGC = Math.asin(clamp(y3, -1, 1)) * RAD;
        const lonGC = Math.atan2(x3, z3) * RAD;
        if (latGC > vertexLat) vertexLat = latGC;
        orthoPts.push(projectBlended(latGC, lonGC));
      }
      drawSphereCurve(ctx, orthoPts, '#34D399', 3.0, true, u);

      // Animated race along GC vs RL at equal ground speed
      const racePhase = (animTime % 5.5) / 5.5;
      const distDone = racePhase * Math.max(1, loxo);
      const fOrtho = clamp(distDone / Math.max(1, ortho), 0, 1);
      const fLoxo = clamp(distDone / Math.max(1, loxo), 0, 1);

      function sampleCurve(pts, frac) {
        const idx = clamp(frac * (pts.length - 1), 0, pts.length - 1);
        const i0 = Math.floor(idx), i1 = Math.min(pts.length - 1, i0 + 1);
        const f = idx - i0;
        const x = pts[i0].x + (pts[i1].x - pts[i0].x) * f;
        const y = pts[i0].y + (pts[i1].y - pts[i0].y) * f;
        const z = pts[i0].z + (pts[i1].z - pts[i0].z) * f;
        const hdg = Math.atan2(pts[i1].y - pts[i0].y, pts[i1].x - pts[i0].x) * RAD + 90;
        return { x, y, z, hdg };
      }

      const acO = sampleCurve(orthoPts, fOrtho);
      const acL = sampleCurve(loxoPts, fLoxo);
      if (acL.z >= -0.05) drawAircraft(ctx, acL.x, acL.y, acL.hdg, 0.72, '#F59E0B');
      if (acO.z >= -0.05) drawAircraft(ctx, acO.x, acO.y, acO.hdg, 0.78, '#34D399');

      // Endpoints A & B directly on parallel
      const ptA = loxoPts[0];
      const ptB = loxoPts[loxoPts.length - 1];
      [[ptA, 'A'], [ptB, 'B']].forEach(([p, lbl], idx) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(p.x, p.y, 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#071326'; ctx.lineWidth = 1.5; ctx.stroke();
        drawBadge(ctx, lbl, p.x + (idx === 0 ? -18 : 18), p.y + 4, {
          w, h, fontSize: 11, padX: 5, padY: 2, border: 'rgba(255,255,255,0.45)'
        });
      });

      // North Pole label placed cleanly above polar axis tip in 3D mode (poles are at infinity on Mercator)
      if (u < 0.45 && poleN.z >= -0.2) {
        ctx.save();
        ctx.globalAlpha = 1 - u / 0.45;
        drawTextClamped(ctx, 'NP (90°N)', poleN.x, poleN.y - 20, w, h, '#E2B857', 11, true, 'center');
        ctx.restore();
      }

      // Top readable badges
      drawBadge(ctx, `Great Circle (GC) : ${Math.round(ortho)} NM`, 12, 20, {
        w, h, align: 'left', color: '#34D399', border: 'rgba(52, 211, 153, 0.5)', fontSize: 11.5
      });
      drawBadge(ctx, `Rhumb Line (${phi.toFixed(0)}°N) : ${Math.round(loxo)} NM`, 12, 46, {
        w, h, align: 'left', color: '#FBBF24', border: 'rgba(245, 158, 11, 0.5)', fontSize: 11.5
      });

      if (fOrtho >= 0.99 && gain > 2) {
        drawBadge(ctx, `✓ GC Arrived (−${Math.round(gain)} NM)`, w - 12, 20, {
          w, h, align: 'right', color: '#34D399', border: 'rgba(52, 211, 153, 0.65)', fontSize: 11
        });
      } else if (u > 0.55) {
        const modeTxt = phi > 0.5 && span > 5
          ? `Mercator 2D · GC Vertex ${vertexLat.toFixed(1)}°N`
          : `Mercator 2D · Straight Line = Rhumb`;
        drawBadge(ctx, modeTxt, w - 12, 20, {
          w, h, align: 'right', color: '#7DD3FC', border: 'rgba(56, 189, 248, 0.55)', fontSize: 11
        });
      }

      const footerTxt = u > 0.55
        ? `Mercator 2D : Rhumb = straight (090°) · GC curves poleward · scale ∝ sec(φ)`
        : `WGS-84 : a = 6 378 137 m · f = 1/298.257 · 1 NM = 1′ meridian`;
      drawTextClamped(ctx, footerTxt, 12, h - 8, w, h, '#94A3B8', 10.5, false, 'left');
    }

    // Smoothly animate unfold transition even when race animation is paused
    let unfoldRaf = null;
    function stepUnfoldIfPaused() {
      const entry = animRegistry.get('lab2a');
      if (entry && entry.visible && !entry.paused) {
        unfoldRaf = null;
        return;
      }
      if (Math.abs(unfoldVal - targetUnfold) <= 0.001) {
        unfoldVal = targetUnfold;
        renderEarth(entry ? entry.time : 0);
        unfoldRaf = null;
        return;
      }
      const step = 0.05;
      unfoldVal = unfoldVal < targetUnfold
        ? Math.min(targetUnfold, unfoldVal + step)
        : Math.max(targetUnfold, unfoldVal - step);
      renderEarth(entry ? entry.time : 0);
      if (typeof window.requestAnimationFrame === 'function') {
        unfoldRaf = window.requestAnimationFrame(stepUnfoldIfPaused);
      }
    }

    function setUnfoldMode(is2D) {
      targetUnfold = is2D ? 1 : 0;
      if (prefersReduced) unfoldVal = targetUnfold;
      if (unfoldBtn) {
        unfoldBtn.textContent = is2D ? '🌐 Fold 3D Globe · 收起球体' : '🗺 Unfold 2D Map · 二维展开';
        unfoldBtn.classList.toggle('active', is2D);
      }
      if (earthHint) {
        earthHint.textContent = is2D
          ? '2D Mercator Projection · Rhumb Line = straight · Great Circle bends poleward · 墨卡托二维展开图'
          : 'Drag on the 3D globe to rotate view · 拖拽旋转地球（可点击上方一键二维展开）';
      }
      const entry = animRegistry.get('lab2a');
      if (!entry || entry.paused || !entry.visible) {
        if (typeof window.requestAnimationFrame === 'function') {
          if (unfoldRaf) window.cancelAnimationFrame(unfoldRaf);
          unfoldRaf = window.requestAnimationFrame(stepUnfoldIfPaused);
        } else {
          unfoldVal = targetUnfold;
          renderEarth(entry ? entry.time : 0);
        }
      }
    }

    if (unfoldBtn) {
      unfoldBtn.addEventListener('click', () => setUnfoldMode(targetUnfold === 0));
    }

    let earthLastPt = null;
    attachCanvasDrag(canvas, 520, 340, {
      onDown: (pt) => { earthLastPt = pt; },
      onDrag: (pt) => {
        if (targetUnfold === 1) return;
        if (!earthLastPt) { earthLastPt = pt; return; }
        yawDeg = clamp(yawDeg - (pt.x - earthLastPt.x) * 0.45, -75, 75);
        tiltDeg = clamp(tiltDeg + (pt.y - earthLastPt.y) * 0.35, 5, 60);
        earthLastPt = pt;
        renderEarth(animRegistry.get('lab2a')?.time || 0);
      },
      onUp: () => { earthLastPt = null; }
    });

    latEl.addEventListener('input', () => renderEarth(animRegistry.get('lab2a')?.time || 0));
    dlonEl.addEventListener('input', () => renderEarth(animRegistry.get('lab2a')?.time || 0));
    document.querySelectorAll('[data-earth-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [lat, dlon] = btn.dataset.earthPreset.split(',').map(Number);
        latEl.value = lat;
        dlonEl.value = dlon;
        yawDeg = 0;
        tiltDeg = 22;
        renderEarth(animRegistry.get('lab2a')?.time || 0);
      });
    });

    registerLabAnimation('lab2a', canvas, renderEarth);

    // UTC 3-Step Calculator & Timeline Canvas
    const utcCanvas = document.getElementById('canvas-utc');
    const depH = document.getElementById('utc-dep-h');
    const depM = document.getElementById('utc-dep-m');
    const tzDep = document.getElementById('utc-tz-dep');
    const eetH = document.getElementById('utc-eet-h');
    const eetM = document.getElementById('utc-eet-m');
    const tzArr = document.getElementById('utc-tz-arr');

    function getUtcState() {
      const dh = clamp(parseInt(depH.value, 10) || 0, 0, 23);
      const dm = clamp(parseInt(depM.value, 10) || 0, 0, 59);
      const z1 = clamp(parseInt(tzDep.value, 10) || 0, -12, 14);
      const eh = clamp(parseInt(eetH.value, 10) || 0, 0, 24);
      const em = clamp(parseInt(eetM.value, 10) || 0, 0, 59);
      const z2 = clamp(parseInt(tzArr.value, 10) || 0, -12, 14);

      function fmtMin(total) {
        let day = 0, t = total;
        while (t < 0) { t += 1440; day--; }
        while (t >= 1440) { t -= 1440; day++; }
        const hh = String(Math.floor(t / 60)).padStart(2, '0');
        const mm = String(t % 60).padStart(2, '0');
        const dayStr = day === 0 ? '' : (day > 0 ? ` (Day+${day})` : ` (Day${day})`);
        return { text: `${hh}:${mm}${dayStr}`, day, hhmm: `${hh}:${mm}` };
      }

      const depLocMin = dh * 60 + dm;
      const depUtcMin = depLocMin - z1 * 60;
      const eetMin = eh * 60 + em;
      const arrUtcMin = depUtcMin + eetMin;
      const arrLocMin = arrUtcMin + z2 * 60;

      return {
        dh, dm, z1, eh, em, z2, eetMin,
        depLoc: fmtMin(depLocMin),
        depUtc: fmtMin(depUtcMin),
        arrUtc: fmtMin(arrUtcMin),
        arrLoc: fmtMin(arrLocMin)
      };
    }

    function renderUTC(animTime = 0) {
      const st = getUtcState();
      document.getElementById('utc-step1').textContent = st.depUtc.text + ' UTC';
      document.getElementById('utc-step2').textContent = st.arrUtc.text + ' UTC';
      document.getElementById('utc-step3').textContent = st.arrLoc.text + ' loc.';

      if (!utcCanvas) return;
      const { ctx, w, h } = setupCanvas(utcCanvas, 760, 175);
      drawGridBg(ctx, w, h, 32);

      // Top longitude / time zone bar (-12 to +14)
      const padL = 44, padR = 44;
      const xOfTz = tz => padL + ((clamp(tz, -12, 14) + 12) / 26) * (w - padL - padR);
      const axisY = 36;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(padL, axisY); ctx.lineTo(w - padR, axisY); ctx.stroke();

      for (let z = -12; z <= 12; z += 3) {
        const zx = xOfTz(z);
        ctx.strokeStyle = z === 0 ? '#38BDF8' : 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = z === 0 ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(zx, axisY - 6); ctx.lineTo(zx, axisY + 6); ctx.stroke();
        drawTextClamped(ctx, z === 0 ? '0° UTC' : `${z > 0 ? '+' : ''}${z}h`, zx, axisY - 12, w, h, z === 0 ? '#38BDF8' : '#94A3B8', 10.5, z === 0, 'center');
      }

      // Departure & Arrival markers on zone bar (stagger vertically if close)
      const xDep = xOfTz(st.z1), xArr = xOfTz(st.z2);
      const yDepBadge = 58;
      const yArrBadge = Math.abs(xArr - xDep) < 168 ? 84 : 58;
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(xDep, axisY + 5); ctx.lineTo(xDep, yDepBadge - 8); ctx.stroke();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
      ctx.beginPath(); ctx.moveTo(xArr, axisY + 5); ctx.lineTo(xArr, yArrBadge - 8); ctx.stroke();
      ctx.fillStyle = '#FBBF24'; ctx.beginPath(); ctx.arc(xDep, axisY, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#34D399'; ctx.beginPath(); ctx.arc(xArr, axisY, 5, 0, Math.PI * 2); ctx.fill();
      drawBadge(ctx, `Dep UTC${st.z1 >= 0 ? '+' : ''}${st.z1} (${st.z1 * 15}°)`, xDep, yDepBadge, {
        w, h, color: '#FDE68A', border: 'rgba(251, 191, 36, 0.5)', fontSize: 10.5, padX: 6, padY: 2
      });
      drawBadge(ctx, `Arr UTC${st.z2 >= 0 ? '+' : ''}${st.z2} (${st.z2 * 15}°)`, xArr, yArrBadge, {
        w, h, color: '#6EE7B7', border: 'rgba(52, 211, 153, 0.5)', fontSize: 10.5, padX: 6, padY: 2
      });

      // Bottom 3-step pipeline
      const pipeY = 142;
      const b1X = 100, b2X = 290, b3X = 505, b4X = 668;
      const txtB2 = `① ${st.depUtc.text} UTC`;
      const txtB3 = `② ${st.arrUtc.text} UTC`;
      ctx.save();
      ctx.font = fontSerif(11.5, true);
      const b2Half = ctx.measureText(txtB2).width / 2 + 12;
      const b3Half = ctx.measureText(txtB3).width / 2 + 12;
      ctx.restore();

      ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(b1X, pipeY); ctx.lineTo(b4X, pipeY); ctx.stroke();

      // Animated aircraft flying cleanly between ① edge and ② edge
      const trackStart = b2X + b2Half;
      const trackEnd = b3X - b3Half;
      const prog = (animTime % 4.0) / 4.0;
      const acX = trackStart + prog * Math.max(12, trackEnd - trackStart);
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(trackStart, pipeY); ctx.lineTo(acX, pipeY); ctx.stroke();
      drawAircraft(ctx, acX, pipeY, 90, 0.70, '#38BDF8');

      drawBadge(ctx, `Dep Loc ${st.depLoc.hhmm}`, b1X, pipeY, { w, h, color: '#FDE68A', border: 'rgba(251,191,36,0.55)', fontSize: 11.5 });
      drawBadge(ctx, txtB2, b2X, pipeY, { w, h, color: '#93C5FD', border: 'rgba(56,189,248,0.55)', fontSize: 11.5 });
      drawBadge(ctx, `+${st.eh}h${String(st.em).padStart(2, '0')} EET`, (b2X + b3X) / 2, pipeY - 24, { w, h, color: '#E2E8F0', border: 'rgba(148,163,184,0.35)', fontSize: 10.5 });
      drawBadge(ctx, txtB3, b3X, pipeY, { w, h, color: '#60A5FA', border: 'rgba(96,165,250,0.6)', fontSize: 11.5 });
      drawBadge(ctx, `③ ${st.arrLoc.text} Loc`, b4X, pipeY, {
        w, h, color: st.arrLoc.day !== 0 ? '#FDE68A' : '#34D399',
        border: st.arrLoc.day !== 0 ? 'rgba(251,191,36,0.75)' : 'rgba(52,211,153,0.65)', fontSize: 11.5
      });
    }

    [depH, depM, tzDep, eetH, eetM, tzArr].forEach(el => el && el.addEventListener('input', () => renderUTC(animRegistry.get('lab2b')?.time || 0)));
    document.querySelectorAll('[data-utc-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [h, m, z1, eh, em, z2] = btn.dataset.utcPreset.split(',').map(Number);
        depH.value = h; depM.value = m; tzDep.value = z1;
        eetH.value = eh; eetM.value = em; tzArr.value = z2;
        renderUTC(animRegistry.get('lab2b')?.time || 0);
      });
    });
    registerLabAnimation('lab2b', utcCanvas, renderUTC);
  }

  /* ========================================================================
     LAB 3 · Three Norths & Carte → Cockpit Concentric Arcs Diagram
     ======================================================================== */
  function initLab3() {
    const canvas = document.getElementById('canvas-norths');
    if (!canvas) return;
    const rvEl = document.getElementById('n-rv');
    const dmEl = document.getElementById('n-dm');
    const xEl = document.getElementById('n-x');
    const dEl = document.getElementById('n-d');

    function renderNorths(animTime = 0) {
      const rv = parseFloat(rvEl.value);
      const dm = parseFloat(dmEl.value);
      const x = parseFloat(xEl.value);
      const d = parseFloat(dEl.value);

      const rm = mod360(rv - dm);
      const cm = mod360(rm - x);
      const cc = mod360(cm - d);
      const cv = mod360(rv - x);

      document.getElementById('n-rv-val').textContent = fmtAngle(rv);
      document.getElementById('n-dm-val').textContent = dm === 0 ? '0°' : (dm > 0 ? `+${dm}° E` : `${dm}° W`);
      document.getElementById('n-x-val').textContent = x === 0 ? '0°' : (x > 0 ? `+${x}° (right)` : `${x}° (left)`);
      document.getElementById('n-d-val').textContent = d === 0 ? '0°' : (d > 0 ? `+${d}° E` : `${d}° W`);

      document.getElementById('out-rm').textContent = fmtAngle(rm);
      document.getElementById('out-cm').textContent = fmtAngle(cm);
      document.getElementById('out-cc').textContent = fmtAngle(cc);
      document.getElementById('out-cv').textContent = fmtAngle(cv);

      const alertEl = document.getElementById('n-sign-alert');
      const stepOp = v => v === 0 ? '± 0°' : (v > 0 ? `− ${v}°` : `+ ${Math.abs(v)}°`);
      const notes = [];
      if (dm < 0) notes.push(`West Var (${dm}°) → MT = ${rv}° − (${dm}°) = ${Math.round(rm)}° ('minus a negative = plus!')`);
      if (x < 0) notes.push(`Left Drift (${x}°) → MH = ${Math.round(rm)}° − (${x}°) = ${Math.round(cm)}°`);
      if (!notes.length) notes.push(`Direct chain: ${rv}° ${stepOp(dm)} = ${Math.round(rm)}° ${stepOp(x)} = ${Math.round(cm)}° ${stepOp(d)} = ${Math.round(cc)}°`);
      alertEl.textContent = notes.join('  |  ');

      const { ctx, w, h } = setupCanvas(canvas, 520, 360);
      drawGridBg(ctx, w, h, 28);
      const placer = createLabelPlacer(w, h);

      // Top Pipeline Bar (clear signed operations)
      placer.badge(ctx, `TT ${fmtAngle(rv)}  ${stepOp(dm)} ⇒ MT ${fmtAngle(rm)}  ${stepOp(x)} ⇒ MH ${fmtAngle(cm)}  ${stepOp(d)} ⇒ CH ${fmtAngle(cc)}`, w / 2, 18, {
        color: '#FDE68A', border: 'rgba(226, 184, 87, 0.45)', fontSize: 11, bold: true
      });

      const cx = 260, cy = 198, R = 96;
      placer.reserve(cx - 22, cy - 22, 44, 44);
      const legBox = placer.text(ctx, '━ TN (True)   ━ MN (Mag)   ┄ CN (Comp)   ━▶▶ Track   ┄▶ Hdg (Nose)', w / 2, h - 8, '#94A3B8', 10.5, false, 'center');
      placer.reserve(legBox.x, legBox.y - 4, legBox.w, legBox.h + 6);

      // Compass rose ticks & degree numbers
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

      for (let a = 0; a < 360; a += 10) {
        const rad = (a - 90) * DEG;
        const inner = a % 30 === 0 ? R - 8 : R - 4;
        ctx.strokeStyle = a % 30 === 0 ? 'rgba(203, 213, 225, 0.65)' : 'rgba(148, 163, 184, 0.25)';
        ctx.beginPath();
        ctx.moveTo(cx + inner * Math.cos(rad), cy + inner * Math.sin(rad));
        ctx.lineTo(cx + R * Math.cos(rad), cy + R * Math.sin(rad));
        ctx.stroke();
        if (a % 90 === 0 && a !== 0) {
          const lbl = a === 90 ? '090° E' : (a === 180 ? '180° S' : '270° W');
          const align = a === 90 ? 'left' : (a === 270 ? 'right' : 'center');
          const ox = a === 90 ? cx + R + 7 : (a === 270 ? cx - R - 7 : cx);
          const oy = a === 180 ? cy + R + 14 : cy + 4;
          placer.text(ctx, lbl, ox, oy, '#64748B', 10.5, true, align);
        }
      }

      // Three Norths
      const nmAngle = dm;
      const ncAngle = dm + d;

      // Shaded Dm arc (TN 0 -> MN)
      if (Math.abs(dm) > 0.5) {
        drawAngleArc(ctx, cx, cy, 48, 0, nmAngle, '#F59E0B', dm < 0, 0.16);
      }
      // Shaded d arc (MN -> CN)
      if (Math.abs(d) > 0.5) {
        drawAngleArc(ctx, cx, cy, 34, nmAngle, ncAngle, '#A78BFA', d < 0, 0.18);
      }

      // TN (True North)
      drawVector(ctx, cx, cy, cx, cy - R - 10, '#38BDF8', 2.4, 1);
      placer.badge(ctx, 'TN 000°', cx, cy - R - 26, { color: '#38BDF8', border: 'rgba(56,189,248,0.5)', fontSize: 10.5 });

      // MN (Magnetic North)
      const nmRad = (nmAngle - 90) * DEG;
      const nmTipX = cx + R * Math.cos(nmRad), nmTipY = cy + R * Math.sin(nmRad);
      drawVector(ctx, cx, cy, nmTipX, nmTipY, '#F59E0B', 2.2, 1);
      const nmPushX = dm >= 0 ? Math.max(24, 52 - Math.abs(dm)) : -Math.max(24, 52 - Math.abs(dm));
      placer.badge(ctx, `MN (Var ${dm >= 0 ? '+' : ''}${dm}°)`, cx + (R + 24) * Math.cos(nmRad) + nmPushX, cy + (R + 24) * Math.sin(nmRad), {
        color: '#FBBF24', border: 'rgba(245,158,11,0.5)', fontSize: 10.5, padX: 5, padY: 3, leader: true
      });

      // CN (Compass North)
      const ncRad = (ncAngle - 90) * DEG;
      const ncTipX = cx + (R - 14) * Math.cos(ncRad), ncTipY = cy + (R - 14) * Math.sin(ncRad);
      drawVector(ctx, cx, cy, ncTipX, ncTipY, '#A78BFA', 1.8, 1, true);
      if (Math.abs(d) >= 1) {
        const ncLblRad = ncRad + (d >= 0 ? 0.14 : -0.14);
        placer.text(ctx, 'CN', cx + (R - 8) * Math.cos(ncLblRad), cy + (R - 8) * Math.sin(ncLblRad), '#C4B5FD', 10.5, true, 'center');
      }

      // Shaded Drift X sector (TH -> TT)
      if (Math.abs(x) > 0.5) {
        drawAngleArc(ctx, cx, cy, 62, cv, rv, '#FB7185', x < 0, 0.18);
      }

      // True Track (emerald 2 chevrons) + animated ground track dots
      const rvRad = (rv - 90) * DEG;
      const rTipX = cx + R * Math.cos(rvRad), rTipY = cy + R * Math.sin(rvRad);
      drawVector(ctx, cx, cy, rTipX, rTipY, '#34D399', 2.8, 2);
      const pulseFrac = (animTime * 0.55) % 1;
      for (let k = 0; k < 3; k++) {
        const f = (pulseFrac + k / 3) % 1;
        ctx.fillStyle = '#6EE7B7';
        ctx.globalAlpha = 1 - f * 0.6;
        ctx.beginPath();
        ctx.arc(cx + f * (R - 16) * Math.cos(rvRad), cy + f * (R - 16) * Math.sin(rvRad), 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // True Heading (rose/gold 1 chevron)
      const cvRad = (cv - 90) * DEG;
      const cTipX = cx + (R - 14) * Math.cos(cvRad), cTipY = cy + (R - 14) * Math.sin(cvRad);
      drawVector(ctx, cx, cy, cTipX, cTipY, '#FB7185', 2.2, 1, true);

      // Animated crosswind cue cleanly outside the TH/TT sector
      if (Math.abs(x) >= 1) {
        const perpRad = rvRad + (x > 0 ? -Math.PI / 2 : Math.PI / 2);
        const wOff = ((animTime * 24) % 20);
        const wStartX = cx + 62 * Math.cos(rvRad) + (38 - wOff) * Math.cos(perpRad);
        const wStartY = cy + 62 * Math.sin(rvRad) + (38 - wOff) * Math.sin(perpRad);
        const wEndX = wStartX - 22 * Math.cos(perpRad);
        const wEndY = wStartY - 22 * Math.sin(perpRad);
        drawVector(ctx, wStartX, wStartY, wEndX, wEndY, '#F59E0B', 2, 3);
      }

      drawAircraft(ctx, cx, cy, cv, 0.96, '#FBBF24');

      // Labels for Track & Heading placed cleanly OUTSIDE compass ring with angular separation
      const rLblX = cx + (R + 28) * Math.cos(rvRad);
      const rLblY = cy + (R + 28) * Math.sin(rvRad);
      placer.badge(ctx, `Track TT ${fmtAngle(rv)}`, rLblX, rLblY, {
        color: '#34D399', border: 'rgba(52,211,153,0.55)', fontSize: 10.5, leader: true
      });
      if (Math.abs(x) >= 2) {
        const sepDir = x > 0 ? -1 : 1;
        const cLblAngle = (Math.abs(x) < 28 ? rv + sepDir * 28 : cv) - 90;
        const cLblRad = cLblAngle * DEG;
        placer.badge(ctx, `Hdg TH ${fmtAngle(cv)} (X ${x > 0 ? '+' : ''}${x}°)`, cx + (R + 30) * Math.cos(cLblRad), cy + (R + 30) * Math.sin(cLblRad), {
          color: '#FDA4AF', border: 'rgba(251,113,133,0.55)', fontSize: 10.5, leader: true
        });
      }
    }

    attachCanvasDrag(canvas, 520, 360, {
      onDrag: pt => {
        const cx = 260, cy = 196;
        if (Math.hypot(pt.x - cx, pt.y - cy) < 16) return;
        const deg = Math.round(mod360(Math.atan2(pt.y - cy, pt.x - cx) * RAD + 90));
        rvEl.value = deg;
        renderNorths(animRegistry.get('lab3')?.time || 0);
      }
    });

    [rvEl, dmEl, xEl, dEl].forEach(el => el.addEventListener('input', () => renderNorths(animRegistry.get('lab3')?.time || 0)));
    document.querySelectorAll('[data-north-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [rv, dm, x, d] = btn.dataset.northPreset.split(',').map(Number);
        rvEl.value = rv; dmEl.value = dm; xEl.value = x; dEl.value = d;
        renderNorths(animRegistry.get('lab3')?.time || 0);
      });
    });

    registerLabAnimation('lab3', canvas, renderNorths);
  }

  /* ========================================================================
     LAB 4 · ADF / VOR (TO-FROM) & Mod 360° Interactive Instruments
     ======================================================================== */
  function initLab4() {
    const canvas = document.getElementById('canvas-vor');
    if (!canvas) return;
    const capEl = document.getElementById('vor-cap');
    const gtEl = document.getElementById('vor-gt');
    const obsEl = document.getElementById('vor-obs');

    function renderVOR(animTime = 0) {
      const cap = parseFloat(capEl.value);
      const gt = parseFloat(gtEl.value);
      const obs = parseFloat(obsEl.value);

      const rel = mod360(cap + gt); // QDM (bearing TO station)
      const radiale = mod360(rel + 180); // QDR (radial FROM station)
      const side = (gt === 0 || gt === 180)
        ? (gt === 0 ? 'Ahead (000°)' : 'Behind (180°)')
        : (gt < 180 ? `RIGHT (${Math.round(gt)}°)` : `LEFT (${Math.round(360 - gt)}°)`);

      // Exact VOR TO/FROM & CDI Deflection (+ = needle right, - = needle left)
      const diffTo = wrap180(rel - obs);
      const absDiffTo = Math.abs(diffTo);
      const isOff = Math.abs(absDiffTo - 90) < 2;
      const isTo = absDiffTo < 90;
      const cdiDeg = isTo ? diffTo : wrap180(obs - radiale);

      document.getElementById('vor-cap-val').textContent = fmtAngle(cap);
      document.getElementById('vor-gt-val').textContent = fmtAngle(gt);
      document.getElementById('vor-obs-val').textContent = fmtAngle(obs);
      document.getElementById('vor-rel-out').textContent = `${fmtAngle(rel)} (TO)`;
      document.getElementById('vor-rad-out').textContent = `R-${fmtAngle(radiale)} (FROM)`;
      document.getElementById('vor-side-out').textContent = side;
      document.getElementById('vor-flag-out').textContent = isOff ? 'OFF / ABEAM' : (isTo ? '▲ TO (Toward stn)' : '▼ FROM (Away)');

      const { ctx, w, h } = setupCanvas(canvas, 520, 340);
      drawGridBg(ctx, w, h, 26);

      // Left Map Pane (0 .. 310)
      const mx = 152, my = 164, dist = 72;
      drawTextClamped(ctx, 'MAP VIEW (NED)', 12, 20, w, h, '#94A3B8', 11.5, true, 'left');

      // Selected OBS course line through VOR station
      const obsRad = (obs - 90) * DEG;
      const obsBackRad = (mod360(obs + 180) - 90) * DEG;
      // TO leg (approaching station along OBS)
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.36)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(mx + 114 * Math.cos(obsBackRad), my + 114 * Math.sin(obsBackRad));
      ctx.lineTo(mx, my);
      ctx.stroke();
      // FROM leg (leaving station along OBS)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx + 114 * Math.cos(obsRad), my + 114 * Math.sin(obsRad));
      ctx.stroke();
      ctx.restore();
      drawVector(ctx, mx + 98 * Math.cos(obsRad), my + 98 * Math.sin(obsRad), mx + 114 * Math.cos(obsRad), my + 114 * Math.sin(obsRad), '#38BDF8', 2, 1);

      // Station VOR hexagon
      ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * 60) * DEG;
        const px = mx + 12 * Math.cos(a), py = my + 12 * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
      ctx.fillStyle = '#FBBF24'; ctx.beginPath(); ctx.arc(mx, my, 3.2, 0, Math.PI * 2); ctx.fill();
      drawTextClamped(ctx, 'VOR/NDB', mx, my + 24, w, h, '#FBBF24', 10.5, true, 'center');

      // Aircraft along actual radiale FROM station
      const radR = (radiale - 90) * DEG;
      const ax = mx + dist * Math.cos(radR);
      const ay = my + dist * Math.sin(radR);

      // Radiale line (Station -> beyond Aircraft)
      drawVector(ctx, mx, my, mx + (dist + 30) * Math.cos(radR), my + (dist + 30) * Math.sin(radR), '#38BDF8', 2, 1);

      // Bearing line (Aircraft -> Station) + animated pulse dot moving TO station
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(mx, my); ctx.stroke();
      ctx.restore();
      const pf = (animTime * 0.65) % 1;
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.arc(ax + (mx - ax) * pf, ay + (my - ay) * pf, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // At aircraft: North ray, Heading vector, Bearing & Relative Bearing arcs
      drawVector(ctx, ax, ay, ax, ay - 38, 'rgba(248, 250, 252, 0.55)', 1.4, 1, true);
      const capR = (cap - 90) * DEG;
      drawVector(ctx, ax, ay, ax + 42 * Math.cos(capR), ay + 42 * Math.sin(capR), '#FBBF24', 2.2, 1);
      if (gt > 1 && gt < 359) {
        drawAngleArc(ctx, ax, ay, 20, cap, rel, '#FBBF24', false, 0.14);
      }
      if (rel > 1 && rel < 359) {
        drawAngleArc(ctx, ax, ay, 30, 0, rel, '#34D399', false, 0.09);
      }
      drawAircraft(ctx, ax, ay, cap, 0.92, '#FBBF24');

      // Map bottom badges
      drawBadge(ctx, `Radial ${fmtAngle(radiale)} (FROM)`, 78, h - 18, { w, h, color: '#38BDF8', border: 'rgba(56,189,248,0.5)', fontSize: 10.5 });
      drawBadge(ctx, `Bearing ${fmtAngle(rel)} (TO)`, 224, h - 18, { w, h, color: '#34D399', border: 'rgba(52,211,153,0.5)', fontSize: 10.5 });

      // Divider
      ctx.strokeStyle = '#1E3A5F'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(312, 10); ctx.lineTo(312, h - 10); ctx.stroke();

      // Right Top: ADF Dial (Fixed Card: 0 = Nose)
      const adfX = 416, adfY = 92, adfR = 60;
      drawTextClamped(ctx, `ADF · RB ${fmtAngle(gt)}`, 416, 19, w, h, '#FDE68A', 11, true, 'center');
      ctx.fillStyle = '#040C1A';
      ctx.beginPath(); ctx.arc(adfX, adfY, adfR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.stroke();

      for (let t = 0; t < 360; t += 30) {
        const tr = (t - 90) * DEG;
        const iR = t % 90 === 0 ? adfR - 8 : adfR - 5;
        ctx.strokeStyle = t === 0 ? '#FBBF24' : '#64748B';
        ctx.beginPath();
        ctx.moveTo(adfX + iR * Math.cos(tr), adfY + iR * Math.sin(tr));
        ctx.lineTo(adfX + adfR * Math.cos(tr), adfY + adfR * Math.sin(tr));
        ctx.stroke();
      }
      drawTextClamped(ctx, '0', adfX, adfY - adfR + 18, w, h, '#FBBF24', 10.5, true, 'center');
      drawTextClamped(ctx, '90', adfX + adfR - 14, adfY + 4, w, h, '#CBD5E1', 10, false, 'center');
      drawTextClamped(ctx, '180', adfX, adfY + adfR - 7, w, h, '#CBD5E1', 10, false, 'center');
      drawTextClamped(ctx, '270', adfX - adfR + 16, adfY + 4, w, h, '#CBD5E1', 10, false, 'center');

      drawAircraft(ctx, adfX, adfY, 0, 0.65, 'rgba(203, 213, 225, 0.35)', 'rgba(203,213,225,0.5)');
      const gtR = (gt - 90) * DEG;
      drawVector(ctx, adfX - 28 * Math.cos(gtR), adfY - 28 * Math.sin(gtR), adfX + 44 * Math.cos(gtR), adfY + 44 * Math.sin(gtR), '#FBBF24', 2.6, 1);

      // Right Bottom: VOR OBI / CDI Indicator (Rotating Card aligned to OBS at top lubber)
      const vorX = 416, vorY = 256, vorR = 60;
      drawTextClamped(ctx, `VOR · OBS ${fmtAngle(obs)}`, 416, 178, w, h, '#38BDF8', 11, true, 'center');
      ctx.fillStyle = '#040C1A';
      ctx.beginPath(); ctx.arc(vorX, vorY, vorR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.stroke();

      // Rotating compass rose card
      ctx.save();
      ctx.translate(vorX, vorY);
      ctx.rotate(-obs * DEG);
      for (let t = 0; t < 360; t += 30) {
        const tr = (t - 90) * DEG;
        ctx.strokeStyle = t % 90 === 0 ? '#94A3B8' : '#475569';
        ctx.beginPath();
        ctx.moveTo((vorR - 7) * Math.cos(tr), (vorR - 7) * Math.sin(tr));
        ctx.lineTo(vorR * Math.cos(tr), vorR * Math.sin(tr));
        ctx.stroke();
        if (t % 90 === 0) {
          ctx.save();
          ctx.translate((vorR - 11) * Math.cos(tr), (vorR - 11) * Math.sin(tr));
          ctx.rotate(t * DEG);
          ctx.fillStyle = '#94A3B8';
          ctx.font = fontSerif(9.0, true);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(t === 0 ? 'N' : (t === 90 ? 'E' : (t === 180 ? 'S' : 'W')), 0, 0);
          ctx.restore();
        }
      }
      ctx.restore();

      // Top lubber triangle indicating selected OBS
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.moveTo(vorX, vorY - vorR + 2);
      ctx.lineTo(vorX - 5, vorY - vorR - 6);
      ctx.lineTo(vorX + 5, vorY - vorR - 6);
      ctx.closePath();
      ctx.fill();

      // 5 dots each side (2 deg per dot -> full scale 10 deg)
      for (let dot = -5; dot <= 5; dot++) {
        ctx.fillStyle = dot === 0 ? '#F8FAFC' : '#64748B';
        ctx.beginPath();
        ctx.arc(vorX + dot * 7.5, vorY, dot === 0 ? 3.4 : 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      // CDI needle deflection
      const clampedErr = clamp(cdiDeg, -10, 10);
      const defl = (clampedErr / 2) * 7.5;
      ctx.strokeStyle = isOff ? '#64748B' : '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(vorX + defl, vorY - 34);
      ctx.lineTo(vorX + defl, vorY + 34);
      ctx.stroke();

      // Compact TO / FROM / OFF Flag Window clear of outer ring N/E/S/W letters
      ctx.fillStyle = '#0B172B';
      ctx.fillRect(vorX + 9, vorY - 22, 32, 14);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
      ctx.strokeRect(vorX + 9, vorY - 22, 32, 14);
      ctx.fillStyle = isOff ? '#FB7185' : (isTo ? '#34D399' : '#F59E0B');
      ctx.font = fontSerif(9.5, true);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isOff ? 'OFF' : (isTo ? '▲ TO' : '▼ FR'), vorX + 25, vorY - 15);
    }

    attachCanvasDrag(canvas, 520, 340, {
      onDrag: pt => {
        if (pt.x > 310) return;
        const mx = 152, my = 164;
        if (Math.hypot(pt.x - mx, pt.y - my) < 12) return;
        const radialeNew = mod360(Math.atan2(pt.y - my, pt.x - mx) * RAD + 90);
        const relNew = mod360(radialeNew + 180);
        const cap = parseFloat(capEl.value);
        gtEl.value = Math.round(mod360(relNew - cap));
        renderVOR(animRegistry.get('lab4')?.time || 0);
      }
    });

    [capEl, gtEl, obsEl].forEach(el => el.addEventListener('input', () => renderVOR(animRegistry.get('lab4')?.time || 0)));
    document.querySelectorAll('[data-vor-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [cap, gt, obs] = btn.dataset.vorPreset.split(',').map(Number);
        capEl.value = cap; gtEl.value = gt; obsEl.value = obs;
        renderVOR(animRegistry.get('lab4')?.time || 0);
      });
    });

    registerLabAnimation('lab4', canvas, renderVOR);
  }

  /* ========================================================================
     LAB 5 · Triangle des Vitesses, WCA, Fbav vs tc & Incertitude
     ======================================================================== */
  function calcTc(t, isHeadwind) {
    if (t < 1.5) return Math.round(t * 10) / 10;
    const tr = Math.round(t);
    if (isHeadwind) {
      if (tr <= 5) return tr;
      if (tr <= 9) return tr + 1;
      if (tr === 10) return 12;
      if (tr === 11) return 13;
      if (tr === 12) return 15;
      if (tr === 13) return 16;
      if (tr <= 19) return tr + (tr - 10);
      return 3 * (tr - 10);
    } else {
      if (tr <= 5) return tr;
      if (tr <= 9) return tr - 1;
      if (tr === 10) return 8;
      if (tr === 11) return 9;
      if (tr === 12) return 10;
      if (tr === 13) return 11;
      if (tr <= 19) return tr - Math.floor((tr % 10) / 2);
      return tr - (tr - 10) / 2;
    }
  }

  function initLab5() {
    const canvas = document.getElementById('canvas-wind');
    if (!canvas) return;
    const rmEl = document.getElementById('w-rm');
    const vpEl = document.getElementById('w-vp');
    const wdEl = document.getElementById('w-dir');
    const wsEl = document.getElementById('w-spd');
    const distEl = document.getElementById('w-dist');

    function renderWind(animTime = 0) {
      const rm = parseFloat(rmEl.value);
      const vp = parseFloat(vpEl.value);
      const wd = parseFloat(wdEl.value);
      const ws = parseFloat(wsEl.value);
      const D = parseFloat(distEl.value);

      document.getElementById('w-rm-val').textContent = fmtAngle(rm);
      document.getElementById('w-vp-val').textContent = `${vp} kt`;
      document.getElementById('w-dir-val').textContent = fmtAngle(wd);
      document.getElementById('w-spd-val').textContent = `${ws} kt`;
      document.getElementById('w-dist-val').textContent = `${D} NM`;

      let relWind = mod360(wd - rm);
      if (relWind > 180) relWind -= 360;
      const isCalm = ws === 0;
      const alpha = isCalm ? 0 : (Math.abs(relWind) <= 90 ? Math.abs(relWind) : 180 - Math.abs(relWind));
      const isHead = Math.abs(relWind) < 90;
      const isRightWind = relWind > 0 && relWind < 180;

      const vtMag = ws * Math.sin(alpha * DEG);
      const veMag = ws * Math.cos(alpha * DEG);
      const veffSigned = isHead ? -veMag : veMag;

      const wcaMag = isCalm ? 0 : Math.asin(clamp(vtMag / vp, 0, 0.99)) * RAD;
      const wcaSigned = (isCalm || relWind === 0 || Math.abs(relWind) === 180) ? 0 : (isRightWind ? wcaMag : -wcaMag);
      const xExact = -wcaSigned;
      const cmExact = mod360(rm - xExact);
      const gsExact = Math.max(10, vp * Math.cos(wcaMag * DEG) + veffSigned);

      // Cours 4 Mental Method
      const fb = 60 / vp;
      const xm = fb * ws;
      const xMental = (isCalm || relWind === 0 || Math.abs(relWind) === 180) ? 0 : ((isRightWind ? -1 : 1) * xm * Math.sin(alpha * DEG));
      const vsMental = Math.max(10, vp + veffSigned);
      const fbav = 60 / vsMental;
      const tav1 = fbav * D;
      const tsv = fb * D;
      const tVal = xm * Math.cos(alpha * DEG);
      const tc = isCalm ? 0 : calcTc(tVal, isHead);
      const tav2 = isCalm ? tsv : (isHead ? tsv + (tsv * tc) / 60 : tsv - (tsv * tc) / 60);
      const uncR = (vp / 10) * (tav1 / 60);

      document.getElementById('w-alpha').textContent = isCalm ? '0° (No wind)' : `${Math.round(alpha)}° (${isHead ? 'Headwind / 顶风' : 'Tailwind / 顺风'})`;
      document.getElementById('w-comp').textContent = `Ve ${veffSigned >= 0 ? '+' : ''}${veffSigned.toFixed(1)} kt · Vt ${vtMag.toFixed(1)} kt`;
      document.getElementById('w-x-out').textContent = isCalm || Math.abs(xMental) < 0.05
        ? '0° (no drift)'
        : `X ${xMental >= 0 ? '+' : ''}${xMental.toFixed(1)}° (${xMental >= 0 ? 'right' : 'left'})`;
      document.getElementById('w-cm-out').textContent = `${fmtAngle(cmExact)} (WCA ${wcaSigned >= 0 ? '+' : ''}${wcaSigned.toFixed(1)}°)`;
      document.getElementById('w-gs-out').textContent = `${Math.round(gsExact)} kt (Mental: ${Math.round(vsMental)} kt)`;
      document.getElementById('w-t1-out').textContent = `${tav1.toFixed(1)} min (Fbw ${fbav.toFixed(2)})`;
      document.getElementById('w-t2-out').textContent = `${tav2.toFixed(1)} min (Tnw ${tsv.toFixed(1)} · tc ${tc.toFixed(1)})`;
      document.getElementById('w-unc-out').textContent = `R = ${uncR.toFixed(1)} NM (${(vp / 10).toFixed(0)} NM/h)`;

      const { ctx, w, h } = setupCanvas(canvas, 520, 350);
      drawGridBg(ctx, w, h, 28);

      const wBlowRad = (mod360(wd + 180) - 90) * DEG;
      const hdgRad = (cmExact - 90) * DEG;
      const trkRad = (rm - 90) * DEG;

      // Ambient animated wind streamlines
      if (ws > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.14)';
        ctx.lineWidth = 1.4;
        const flowOffset = (animTime * (18 + ws * 1.1)) % 72;
        for (let row = -2; row <= 5; row++) {
          for (let col = -1; col <= 4; col++) {
            const sx = col * 140 + flowOffset * Math.cos(wBlowRad) + 40;
            const sy = row * 72 + flowOffset * Math.sin(wBlowRad) + 30;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + 28 * Math.cos(wBlowRad), sy + 28 * Math.sin(wBlowRad));
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      const maxV = Math.max(vp, gsExact, 120);
      const pxScale = 152 / maxV;
      const vxVp = vp * pxScale * Math.cos(hdgRad);
      const vyVp = vp * pxScale * Math.sin(hdgRad);
      const vxVw = ws * pxScale * Math.cos(wBlowRad);
      const vyVw = ws * pxScale * Math.sin(wBlowRad);
      const vxVs = vxVp + vxVw;
      const vyVs = vyVp + vyVw;

      const minX = Math.min(0, vxVp, vxVs), maxX = Math.max(0, vxVp, vxVs);
      const minY = Math.min(0, vyVp, vyVs), maxY = Math.max(0, vyVp, vyVs);
      const ox = w / 2 - (minX + maxX) / 2;
      const oy = h / 2 - (minY + maxY) / 2 + 10;

      // Desired track axis line
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.25)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(ox - 55 * Math.cos(trkRad), oy - 55 * Math.sin(trkRad));
      ctx.lineTo(ox + 210 * Math.cos(trkRad), oy + 210 * Math.sin(trkRad));
      ctx.stroke();
      ctx.restore();

      // Orthogonal Wind Decomposition onto Track line (Cours 4 Slides 10 & 12)
      const tipVpX = ox + vxVp, tipVpY = oy + vyVp;
      const tipVsX = ox + vxVs, tipVsY = oy + vyVs;
      if (ws >= 4 && vtMag >= 2) {
        const projLen = vxVp * Math.cos(trkRad) + vyVp * Math.sin(trkRad);
        const projX = ox + projLen * Math.cos(trkRad);
        const projY = oy + projLen * Math.sin(trkRad);
        ctx.save();
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(tipVpX, tipVpY); ctx.lineTo(projX, projY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(projX, projY); ctx.lineTo(tipVsX, tipVsY); ctx.stroke();
        ctx.restore();

        // Right-angle square marker at projection
        const sq = 7;
        const ux = Math.cos(trkRad), uy = Math.sin(trkRad);
        const vx = tipVpX - projX, vy = tipVpY - projY;
        const vLen = Math.hypot(vx, vy) || 1;
        const nx = vx / vLen, ny = vy / vLen;
        const sgn = (tipVsX - projX) * ux + (tipVsY - projY) * uy >= 0 ? 1 : -1;
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(projX + sq * sgn * ux, projY + sq * sgn * uy);
        ctx.lineTo(projX + sq * sgn * ux + sq * nx, projY + sq * sgn * uy + sq * ny);
        ctx.lineTo(projX + sq * nx, projY + sq * ny);
        ctx.stroke();
      }

      // Angle arcs: Drift X at origin
      if (Math.abs(wcaSigned) >= 1.5) {
        drawAngleArc(ctx, ox, oy, 42, cmExact, rm, '#FBBF24', wcaSigned > 0, 0.16);
      }

      // 3 Normalized Vectors (Cours 4 Slide 9: 1, 2, 3 chevrons)
      drawVector(ctx, ox, oy, tipVpX, tipVpY, '#38BDF8', 2.8, 1);
      drawVector(ctx, tipVpX, tipVpY, tipVsX, tipVsY, '#F59E0B', 2.6, 3);
      drawVector(ctx, ox, oy, tipVsX, tipVsY, '#34D399', 3.0, 2);

      // Animated crabbing aircraft flying smoothly along Vs (Route)
      const acFrac = (animTime * 0.35) % 1;
      const acX = ox + vxVs * acFrac;
      const acY = oy + vyVs * acFrac;
      drawAircraft(ctx, acX, acY, cmExact, 0.88, '#FBBF24');

      // Collision-free HUD, North arrow, legend, Uncertainty, and Vector Badges
      const placer = createLabelPlacer(w, h);
      placer.reserve(acX - 18, acY - 18, 36, 36);
      placer.reserve(w - 38, 4, 30, 48); // North arrow
      placer.badge(ctx, `GS = TAS + Wind | Fb = ${fb.toFixed(2)} | Xm = ${xm.toFixed(1)}°`, 12, 19, {
        align: 'left', color: '#E2E8F0', border: 'rgba(148,163,184,0.35)', fontSize: 11
      });
      drawVector(ctx, w - 26, 48, w - 26, 18, '#94A3B8', 1.6, 1);
      drawTextClamped(ctx, 'N', w - 26, 14, w, h, '#94A3B8', 10.5, true, 'center');
      placer.badge(ctx, `Uncertainty R = ${uncR.toFixed(1)} NM`, w - 12, h - 18, {
        align: 'right', color: '#C4B5FD', border: 'rgba(167,139,250,0.45)', fontSize: 10.5
      });
      placer.text(ctx, '━▶ TAS (Hdg)   ━▶▶ GS (Track)   ━▶▶▶ Wind', 12, h - 12, '#94A3B8', 10.5, false, 'left');

      const triCx = ox + (vxVp + vxVs) / 3;
      const triCy = oy + (vyVp + vyVs) / 3;
      const outwardPos = (x1, y1, x2, y2, frac, distPx) => {
        const mx = x1 + (x2 - x1) * frac;
        const my = y1 + (y2 - y1) * frac;
        const dx = x2 - x1, dy = y2 - y1;
        const L = Math.hypot(dx, dy) || 1;
        let nx = -dy / L, ny = dx / L;
        if (nx * (mx - triCx) + ny * (my - triCy) < 0) { nx = -nx; ny = -ny; }
        return { x: mx + nx * distPx, y: my + ny * distPx };
      };
      const vpPos = outwardPos(ox, oy, tipVpX, tipVpY, 0.44, 24);
      const vsPos = outwardPos(ox, oy, tipVsX, tipVsY, 0.50, 24);
      placer.badge(ctx, `TAS ${vp} kt (HDG ${fmtAngle(cmExact)})`, vpPos.x, vpPos.y, {
        color: '#38BDF8', border: 'rgba(56,189,248,0.5)', fontSize: 10.5, leader: true
      });
      placer.badge(ctx, `GS ${Math.round(gsExact)} kt (TRK ${fmtAngle(rm)})`, vsPos.x, vsPos.y, {
        color: '#34D399', border: 'rgba(52,211,153,0.5)', fontSize: 10.5, leader: true
      });
      if (ws > 0) {
        const vwPos = outwardPos(tipVpX, tipVpY, tipVsX, tipVsY, 0.52, 26);
        placer.badge(ctx, `Wind ${ws} kt`, vwPos.x, vwPos.y, {
          color: '#FBBF24', border: 'rgba(245,158,11,0.55)', fontSize: 10.5, leader: true
        });
      }
    }

    attachCanvasDrag(canvas, 520, 350, {
      onDrag: pt => {
        const cx = 260, cy = 180;
        if (Math.hypot(pt.x - cx, pt.y - cy) < 12) return;
        // Dragging sets meteorological wind FROM direction
        wdEl.value = Math.round(mod360(Math.atan2(pt.y - cy, pt.x - cx) * RAD + 90));
        renderWind(animRegistry.get('lab5')?.time || 0);
      }
    });

    [rmEl, vpEl, wdEl, wsEl, distEl].forEach(el => el.addEventListener('input', () => renderWind(animRegistry.get('lab5')?.time || 0)));
    document.querySelectorAll('[data-wind-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [rm, vp, wd, ws, d] = btn.dataset.windPreset.split(',').map(Number);
        rmEl.value = rm; vpEl.value = vp; wdEl.value = wd; wsEl.value = ws; distEl.value = d;
        renderWind(animRegistry.get('lab5')?.time || 0);
      });
    });

    registerLabAnimation('lab5', canvas, renderWind);
  }

  /* ========================================================================
     LAB 6 · Map Projections Comparator (Mercator / Lambert / Stéréographique)
     ======================================================================== */
  function initLab6() {
    const canvas = document.getElementById('canvas-proj');
    if (!canvas) return;
    let mode = 'mercator';

    const infoMap = {
      mercator: {
        en: 'Mercator (Conformal Cylindrical): Rhumb Line = straight; Great Circle = curves poleward; severe high-latitude scale distortion (Tissot circles ∝ sec φ).',
        zh: '墨卡托（等角圆柱）：等角航线为直线，大圆航线弯向极地（30°N 跨 120° 经度顶点达 49.1°N）；高纬度比例尺与圆半径按 sec φ 严重放大。'
      },
      lambert: {
        en: 'Lambert Conformal Conic: Standard aeronautical chart at mid-latitudes (Europe/IFR). Meridians converge; Great Circle ≈ straight; always measure TT at local meridian!',
        zh: '兰伯特等角圆锥：中纬度航空图主力（法国/欧洲 IFR 标准）。经线向极地收敛；大圆近似直线，等角线向赤道弯曲；量角必须以当地倾斜经线为准。'
      },
      stereo: {
        en: 'Polar Stereographic: Conformal chart for high latitudes & polar routes. Meridians radiate from pole; Great Circle ≈ straight near pole.',
        zh: '极射赤面投影：极区与高纬度专用等角投影。经线从极点呈放射状展开，纬线为同心圆，极地大圆航线近似直线。'
      }
    };

    function greatCircleLat(phi0Deg, lonDeg, halfSpanDeg) {
      const phi0 = phi0Deg * DEG;
      const dl = lonDeg * DEG;
      const half = halfSpanDeg * DEG;
      return Math.atan((Math.tan(phi0) * Math.cos(dl)) / Math.cos(half)) * RAD;
    }

    function renderProj(animTime = 0) {
      const { ctx, w, h } = setupCanvas(canvas, 520, 320);
      drawGridBg(ctx, w, h, 28);

      const prog = (animTime * 0.25) % 1;
      let orthoPts = [], loxoPts = [];
      const placer = createLabelPlacer(w, h);
      placer.badge(ctx, '━ Great Circle (Shortest)', 115, h - 16, { color: '#34D399', border: 'rgba(52,211,153,0.45)', fontSize: 10.5 });
      placer.badge(ctx, '━ Rhumb Line (Const. Hdg)', w - 120, h - 16, { color: '#FBBF24', border: 'rgba(245,158,11,0.45)', fontSize: 10.5 });

      if (mode === 'mercator') {
        const yMap = lat => {
          const m = Math.log(Math.tan(Math.PI / 4 + (lat * DEG) / 2));
          return h - 44 - m * 134;
        };
        const xMap = lon => 88 + ((lon + 60) / 120) * (w - 118);

        placer.badge(ctx, 'Mercator: Straight Rhumb Line · Curved Great Circle (Apex 49.1°N)', w / 2, 18, {
          color: '#E2E8F0', border: 'rgba(56,189,248,0.45)', fontSize: 11
        });

        // Meridian Graduation Scale Ruler (1' = 1 NM)
        ctx.fillStyle = 'rgba(52, 211, 153, 0.14)';
        ctx.fillRect(36, yMap(65), 14, yMap(0) - yMap(65));
        ctx.strokeStyle = '#34D399'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(50, yMap(65)); ctx.lineTo(50, yMap(0)); ctx.stroke();
        for (let la = 0; la <= 60; la += 10) {
          const yy = yMap(la);
          ctx.beginPath(); ctx.moveTo(42, yy); ctx.lineTo(50, yy); ctx.stroke();
        }
        placer.text(ctx, '1′=1NM', 19, yMap(30), '#34D399', 9.5, true, 'center');

        // Grid
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)'; ctx.lineWidth = 1;
        [-60, -30, 0, 30, 60].forEach(lo => {
          const xx = xMap(lo);
          ctx.beginPath(); ctx.moveTo(xx, 34); ctx.lineTo(xx, h - 34); ctx.stroke();
        });
        [0, 20, 40, 60].forEach(la => {
          const yy = yMap(la);
          ctx.beginPath(); ctx.moveTo(76, yy); ctx.lineTo(w - 22, yy); ctx.stroke();
          placer.text(ctx, `${la}°N`, 54, yy + 3, '#94A3B8', 9.5, false, 'left');
        });

        // Tissot Indicatrices showing conformal scale stretch sec(phi)
        [0, 30, 55].forEach(la => {
          const rT = 7 / Math.cos(la * DEG);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
          ctx.beginPath(); ctx.arc(xMap(0), yMap(la), rT, 0, Math.PI * 2); ctx.stroke();
        });

        for (let i = 0; i <= 48; i++) {
          const lo = -60 + (120 * i) / 48;
          loxoPts.push({ x: xMap(lo), y: yMap(30) });
          orthoPts.push({ x: xMap(lo), y: yMap(greatCircleLat(30, lo, 60)) });
        }
      } else if (mode === 'lambert') {
        placer.badge(ctx, 'Lambert Conic: Great Circle ≈ Straight · Measure TT on Local Meridian', w / 2, 18, {
          color: '#E2E8F0', border: 'rgba(56,189,248,0.45)', fontSize: 11
        });

        const n = Math.sin(45 * DEG); // 0.7071
        const apexX = w / 2, apexY = -62;
        const rOf = lat => 375 * Math.pow(Math.tan((45 - lat / 2) * DEG), n);
        const projL = (lat, lon) => {
          const r = rOf(lat);
          const th = n * (lon * DEG);
          return { x: apexX + r * Math.sin(th), y: apexY + r * Math.cos(th) };
        };

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)'; ctx.lineWidth = 1;
        [-60, -30, 0, 30, 60].forEach(lo => {
          const p1 = projL(18, lo), p2 = projL(64, lo);
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        });
        [20, 30, 45, 60].forEach(la => {
          const r = rOf(la);
          ctx.beginPath();
          ctx.arc(apexX, apexY, r, Math.PI / 2 - n * 65 * DEG, Math.PI / 2 + n * 65 * DEG);
          ctx.stroke();
          const ptL = projL(la, -60);
          placer.text(ctx, `${la}°N`, ptL.x - 6, ptL.y + 3, '#94A3B8', 9.5, false, 'right');
        });

        // Uniform Tissot circles at mid-latitudes
        [30, 45, 60].forEach(la => {
          const pT = projL(la, 0);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
          ctx.beginPath(); ctx.arc(pT.x, pT.y, 8, 0, Math.PI * 2); ctx.stroke();
        });

        for (let i = 0; i <= 48; i++) {
          const lo = -60 + (120 * i) / 48;
          loxoPts.push(projL(30, lo));
          orthoPts.push(projL(greatCircleLat(30, lo, 60), lo));
        }

        // Show local tilted meridian measurement at A
        const pA = loxoPts[0], pANorth = projL(50, -60);
        drawVector(ctx, pA.x, pA.y, pANorth.x, pANorth.y, '#38BDF8', 1.8, 1);
        placer.badge(ctx, 'Local TN (meridian)', pANorth.x + 28, pANorth.y - 12, {
          color: '#38BDF8', border: 'rgba(56,189,248,0.45)', fontSize: 10, padX: 5, padY: 2, leader: true
        });
      } else {
        // Polar Stereographic (oriented with lon=0 down so A->B arches around North Pole cleanly)
        placer.badge(ctx, 'Polar Stereographic: Polar Routes (65°N, Δλ 120°)', w / 2, 18, {
          color: '#E2E8F0', border: 'rgba(56,189,248,0.45)', fontSize: 11
        });

        const cx = w / 2, cy = 166;
        const projS = (lat, lon) => {
          const r = 295 * Math.tan((90 - lat) * DEG / 2);
          const rad = (90 - lon) * DEG; // 0° Down, -60° Left, +60° Right; arcs bulge toward North Pole
          return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
        };

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)'; ctx.lineWidth = 1;
        [55, 65, 75, 85].forEach(la => {
          const r = 295 * Math.tan((90 - la) * DEG / 2);
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
          // Place latitude labels cleanly along top vertical meridian (above pole, clear of A->B)
          placer.text(ctx, `${la}°N`, cx + 6, cy - r + 11, '#94A3B8', 9.5, false, 'left');
        });
        for (let lo = 0; lo < 360; lo += 30) {
          const pOut = projS(54, lo);
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(pOut.x, pOut.y); ctx.stroke();
        }
        ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
        placer.badge(ctx, 'North Pole', cx - 32, cy + 4, { color: '#38BDF8', border: 'rgba(56,189,248,0.45)', fontSize: 10, padX: 5, padY: 2 });

        for (let i = 0; i <= 48; i++) {
          const lo = -60 + (120 * i) / 48;
          loxoPts.push(projS(65, lo));
          orthoPts.push(projS(greatCircleLat(65, lo, 60), lo));
        }
      }

      // Draw Loxodromie (amber) and Orthodromie (emerald)
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.8;
      ctx.beginPath();
      loxoPts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.stroke();

      ctx.strokeStyle = '#34D399'; ctx.lineWidth = 2.8;
      ctx.beginPath();
      orthoPts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.stroke();

      // Animated aircraft along each curve
      function ptAt(pts, f) {
        const idx = clamp(f * (pts.length - 1), 0, pts.length - 1);
        const i0 = Math.floor(idx), i1 = Math.min(pts.length - 1, i0 + 1);
        const t = idx - i0;
        return {
          x: pts[i0].x + (pts[i1].x - pts[i0].x) * t,
          y: pts[i0].y + (pts[i1].y - pts[i0].y) * t,
          hdg: Math.atan2(pts[i1].y - pts[i0].y, pts[i1].x - pts[i0].x) * RAD + 90
        };
      }
      const acL = ptAt(loxoPts, prog), acO = ptAt(orthoPts, prog);
      drawAircraft(ctx, acL.x, acL.y, acL.hdg, 0.72, '#F59E0B');
      drawAircraft(ctx, acO.x, acO.y, acO.hdg, 0.78, '#34D399');

      // Endpoints A & B placed via collision-free placer
      [[loxoPts[0], 'A', -18], [loxoPts[loxoPts.length - 1], 'B', 18]].forEach(([p, lbl, dx]) => {
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2); ctx.fill();
        placer.badge(ctx, lbl, p.x + dx, p.y + 14, { fontSize: 10.5, padX: 5, padY: 2 });
      });

      document.getElementById('proj-desc-fr').textContent = infoMap[mode].en;
      document.getElementById('proj-desc-zh').textContent = infoMap[mode].zh;
    }

    document.querySelectorAll('[data-proj]').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.proj;
        document.querySelectorAll('[data-proj]').forEach(b => b.classList.toggle('active', b === btn));
        renderProj(animRegistry.get('lab6')?.time || 0);
      });
    });

    registerLabAnimation('lab6', canvas, renderProj);
  }

  /* ========================================================================
     LAB 7 · DME Slant Range vs Horizontal Distance
     ======================================================================== */
  function initLab7() {
    const canvas = document.getElementById('canvas-dme');
    if (!canvas) return;
    const altEl = document.getElementById('dme-alt');
    const distEl = document.getElementById('dme-dist');

    function renderDME(animTime = 0) {
      const altFt = parseFloat(altEl.value);
      const dHoriz = parseFloat(distEl.value);
      const altNM = altFt / 6076.1;
      const dSlant = Math.hypot(dHoriz, altNM);
      const diffNM = dSlant - dHoriz;
      const errPct = dHoriz > 0.1 ? (diffNM / dHoriz) * 100 : 100;

      document.getElementById('dme-alt-val').textContent = `FL ${String(Math.round(altFt / 100)).padStart(3, '0')} (${altFt.toLocaleString()} ft ≈ ${altNM.toFixed(2)} NM)`;
      document.getElementById('dme-dist-val').textContent = `${dHoriz.toFixed(1)} NM`;
      document.getElementById('dme-slant-out').textContent = `${dSlant.toFixed(2)} NM`;
      document.getElementById('dme-err-out').textContent = dHoriz === 0
        ? `+${diffNM.toFixed(2)} NM (Overhead station!)`
        : `+${diffNM.toFixed(2)} NM (+${errPct.toFixed(1)}%)`;

      const { ctx, w, h } = setupCanvas(canvas, 500, 250);
      drawGridBg(ctx, w, h, 25);
      const groundY = h - 38;
      const sx = 68;

      // Ground
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(16, groundY); ctx.lineTo(w - 16, groundY); ctx.stroke();

      // DME box symbol
      ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 2;
      ctx.strokeRect(sx - 10, groundY - 20, 20, 20);
      const placer = createLabelPlacer(w, h);
      placer.reserve(sx - 12, groundY - 22, 24, 24);
      placer.text(ctx, 'DME', sx - 15, groundY - 6, '#FBBF24', 11, true, 'right');

      const ax = sx + (dHoriz / 40) * (w - 115);
      const ay = groundY - (altFt / 40000) * (groundY - 38);

      // Vertical altitude leg
      ctx.strokeStyle = '#94A3B8'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, groundY); ctx.stroke();
      ctx.setLineDash([]);

      // Right angle square at ground projection when dHoriz > 1.5
      if (dHoriz > 1.5) {
        const sq = 8;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.7)'; ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(ax - sq, groundY);
        ctx.lineTo(ax - sq, groundY - sq);
        ctx.lineTo(ax, groundY - sq);
        ctx.stroke();
      }

      // Horizontal ground leg
      ctx.strokeStyle = '#34D399'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(sx, groundY - 2); ctx.lineTo(ax, groundY - 2); ctx.stroke();

      // Slant range hypotenuse
      const stTopY = groundY - 10;
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(sx, stTopY); ctx.lineTo(ax, ay); ctx.stroke();

      // Animated UHF interrogation / reply radio pulses along slant line
      const len = Math.hypot(ax - sx, ay - stTopY);
      if (len > 16) {
        const p1 = (animTime * 0.75) % 1;
        const p2 = (animTime * 0.75 + 0.5) % 1;
        [p1, p2].forEach((f, idx) => {
          const px = sx + (ax - sx) * f;
          const py = stTopY + (ay - stTopY) * f;
          ctx.strokeStyle = idx === 0 ? '#38BDF8' : '#FBBF24';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.stroke();
        });
      }

      drawAircraft(ctx, ax, ay, 270, 0.9, '#38BDF8');
      placer.reserve(ax - 18, ay - 18, 36, 36);

      // Collision-free badges
      if (dHoriz < 2) {
        placer.badge(ctx, `Overhead: Ground 0 NM · DME = ${dSlant.toFixed(2)} NM`, w / 2 + 40, 24, {
          color: '#FDE68A', border: 'rgba(245,158,11,0.65)', fontSize: 11.5
        });
      } else {
        placer.badge(ctx, `Slant DME = ${dSlant.toFixed(2)} NM`, (sx + ax) / 2 - 10, (stTopY + ay) / 2 - 20, {
          color: '#FBBF24', border: 'rgba(245,158,11,0.55)', fontSize: 11, leader: true
        });
        placer.badge(ctx, `Ground Dist = ${dHoriz.toFixed(1)} NM`, (sx + ax) / 2, groundY + 18, {
          color: '#34D399', border: 'rgba(52,211,153,0.55)', fontSize: 11
        });
      }
      const hSideX = ax > w - 105 ? ax - 44 : ax + 44;
      placer.badge(ctx, `h = ${altNM.toFixed(2)} NM`, hSideX, (ay + groundY) / 2, {
        color: '#CBD5E1', border: 'rgba(148,163,184,0.4)', fontSize: 10.5, leader: true
      });
    }

    attachCanvasDrag(canvas, 500, 250, {
      onDrag: pt => {
        const groundY = 212, sx = 68;
        const dH = clamp(((pt.x - sx) / (500 - 115)) * 40, 0, 40);
        const aFt = clamp(((groundY - pt.y) / (groundY - 38)) * 40000, 1000, 40000);
        distEl.value = (Math.round(dH * 2) / 2).toFixed(1);
        altEl.value = Math.round(aFt / 1000) * 1000;
        renderDME(animRegistry.get('lab7')?.time || 0);
      }
    });

    altEl.addEventListener('input', () => renderDME(animRegistry.get('lab7')?.time || 0));
    distEl.addEventListener('input', () => renderDME(animRegistry.get('lab7')?.time || 0));
    registerLabAnimation('lab7', canvas, renderDME);
  }

  /* ========================================================================
     LAB 8 · Altimetry: 3-Needle Dial + Cold Isobar Compression + TA/TL
     ======================================================================== */
  function initLab8() {
    const canvas = document.getElementById('canvas-alt');
    if (!canvas) return;
    const indEl = document.getElementById('alt-ind');
    const qnhEl = document.getElementById('alt-qnh');
    const isaEl = document.getElementById('alt-isa');
    let calage = 'QNH';

    function renderAlt(animTime = 0) {
      const indFt = parseFloat(indEl.value);
      const localQNH = parseFloat(qnhEl.value);
      const isaDev = parseFloat(isaEl.value);
      const terrainElev = 500;
      const mountainPeak = 4700;

      const pressDiffHpa = localQNH - 1013.25;
      const calageOffsetFt = calage === 'STD' ? pressDiffHpa * 28 : (calage === 'QFE' ? terrainElev : 0);
      const tempErrFt = 4 * isaDev * (indFt / 1000);
      const trueAltFt = Math.max(0, indFt + calageOffsetFt + tempErrFt);
      const aglFt = Math.max(0, trueAltFt - terrainElev);
      const oatC = 15 - 2 * (indFt / 1000) + isaDev;
      const tlFl = localQNH >= 1013 ? 65 : (localQNH >= 995 ? 70 : 75);

      document.getElementById('alt-ind-val').textContent = calage === 'STD' ? `FL ${String(Math.round(indFt / 100)).padStart(3, '0')}` : `${indFt.toLocaleString()} ft`;
      document.getElementById('alt-qnh-val').textContent = `${localQNH} hPa`;
      document.getElementById('alt-isa-val').textContent = `ISA ${isaDev >= 0 ? '+' : ''}${isaDev} °C (OAT ${oatC.toFixed(1)}°C)`;

      document.getElementById('alt-true-out').textContent = `${Math.round(trueAltFt).toLocaleString()} ft AMSL`;
      document.getElementById('alt-agl-out').textContent = `${Math.round(aglFt).toLocaleString()} ft AGL`;
      document.getElementById('alt-err-out').textContent = `${tempErrFt >= 0 ? '+' : ''}${Math.round(tempErrFt)} ft (Temp)`;
      document.getElementById('alt-tl-out').textContent = `TA 5 000 ft · TL FL ${String(tlFl).padStart(3, '0')}`;

      const warnBox = document.getElementById('alt-cfit-warn');
      if (trueAltFt < mountainPeak) {
        warnBox.style.display = 'block';
        warnBox.textContent = `⚠ TERRAIN ALERT: Altimeter reads ${indFt.toLocaleString()} ft, but true altitude is ${Math.round(trueAltFt).toLocaleString()} ft (< ridge ${mountainPeak.toLocaleString()} ft)! "From hot to cold, look out below"`;
      } else {
        warnBox.style.display = 'none';
      }

      const { ctx, w, h } = setupCanvas(canvas, 520, 330);
      drawGridBg(ctx, w, h, 26);

      // Left Pane (0..176): 3-Needle Barometric Altimeter Dial
      const dialX = 88, dialY = 148, dialR = 68;
      drawTextClamped(ctx, 'ALTIMETER (BARO)', dialX, 22, w, h, '#94A3B8', 11, true, 'center');

      ctx.fillStyle = '#040C1A';
      ctx.beginPath(); ctx.arc(dialX, dialY, dialR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.4; ctx.stroke();

      // 50 minor ticks & 0-9 numerals
      for (let i = 0; i < 50; i++) {
        const a = (i / 50) * Math.PI * 2 - Math.PI / 2;
        const maj = i % 5 === 0;
        ctx.strokeStyle = maj ? '#E2E8F0' : '#475569';
        ctx.lineWidth = maj ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(dialX + (dialR - (maj ? 9 : 5)) * Math.cos(a), dialY + (dialR - (maj ? 9 : 5)) * Math.sin(a));
        ctx.lineTo(dialX + dialR * Math.cos(a), dialY + dialR * Math.sin(a));
        ctx.stroke();
        if (maj) {
          const num = i / 5;
          drawTextClamped(ctx, String(num), dialX + (dialR - 17) * Math.cos(a), dialY + (dialR - 17) * Math.sin(a) + 4, w, h, '#E2E8F0', 11, true, 'center');
        }
      }

      // < 10 000 ft hatched warning flag at 9 o'clock (clear of 1k needle at 6 o'clock and Kollsman at 3 o'clock)
      if (indFt < 10000) {
        ctx.save();
        ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.fillRect(dialX - 45, dialY - 7, 28, 14);
        ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 1;
        ctx.strokeRect(dialX - 45, dialY - 7, 28, 14);
        ctx.restore();
        drawTextClamped(ctx, '<10k', dialX - 31, dialY + 3.5, w, h, '#FDE68A', 9, true, 'center');
      }

      // Kollsman calage window at 3 o'clock (QNH, STD=1013, QFE=localQNH - terrain/28)
      const qfeHpa = Math.round(localQNH - terrainElev / 28);
      const calLabel = calage === 'STD' ? '1013' : (calage === 'QFE' ? String(qfeHpa) : String(localQNH));
      ctx.fillStyle = '#0F2340';
      ctx.fillRect(dialX + 18, dialY - 8, 34, 16);
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1;
      ctx.strokeRect(dialX + 18, dialY - 8, 34, 16);
      drawTextClamped(ctx, calLabel, dialX + 35, dialY + 3.5, w, h, '#38BDF8', 9.5, true, 'center');

      // Three needles: 10 000 ft, 1 000 ft, 100 ft
      const a10k = ((indFt / 100000) * 360 - 90) * DEG;
      const a1k = (((indFt % 10000) / 10000) * 360 - 90) * DEG;
      const a100 = (((indFt % 1000) / 1000) * 360 - 90) * DEG;

      // 10k pointer (thin with triangle tip)
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(dialX, dialY); ctx.lineTo(dialX + 54 * Math.cos(a10k), dialY + 54 * Math.sin(a10k)); ctx.stroke();
      // 1k pointer (broad white needle, compact so <10k and numerals stay readable)
      ctx.strokeStyle = '#F8FAFC'; ctx.lineWidth = 3.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(dialX, dialY); ctx.lineTo(dialX + 32 * Math.cos(a1k), dialY + 32 * Math.sin(a1k)); ctx.stroke();
      // 100ft pointer (long slender)
      ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(dialX, dialY); ctx.lineTo(dialX + 50 * Math.cos(a100), dialY + 50 * Math.sin(a100)); ctx.stroke();
      ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.arc(dialX, dialY, 4.5, 0, Math.PI * 2); ctx.fill();

      drawBadge(ctx, `Setting: ${calage}${calage === 'STD' ? ' 1013.25' : ''}`, dialX, 240, { w, h, color: '#38BDF8', border: 'rgba(56,189,248,0.5)', fontSize: 10.5 });
      drawBadge(ctx, 'AMSL / FL: 1 baro alt.', dialX, 272, { w, h, color: '#CBD5E1', fontSize: 10 });
      drawBadge(ctx, 'AGL: Radio altimeter', dialX, 300, { w, h, color: '#34D399', border: 'rgba(52,211,153,0.45)', fontSize: 10 });

      // Divider
      ctx.strokeStyle = '#1E3A5F'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(176, 10); ctx.lineTo(176, h - 10); ctx.stroke();

      // Right Pane (184..512): Vertical Cross-Section + Animated Isobar Compression
      const rx0 = 186, rx1 = w - 12;
      const placer = createLabelPlacer(w, h);
      placer.reserve(0, 0, 180, h); // Reserve entire Left Baro Altimeter pane
      const maxH = 12000;
      const baseBot = h - 38;
      const yOf = ft => baseBot - (clamp(ft, 0, maxH) / maxH) * (baseBot - 28);

      // Animated atmospheric isobar layers compressing in cold air
      const compress = 1 + (isaDev / 120); // < 1 when cold, > 1 when hot
      const drift = Math.sin(animTime * 1.6) * 2.5;
      for (let level = 2000; level <= 10000; level += 2000) {
        const yIso = yOf(level * compress) + (isaDev < 0 ? drift : -drift * 0.5);
        ctx.strokeStyle = isaDev < 0 ? 'rgba(96, 165, 250, 0.20)' : 'rgba(251, 191, 36, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(rx0, yIso); ctx.lineTo(rx1, yIso); ctx.stroke();
      }

      // TA / Transition Layer / TL (place TA text INSIDE shaded band so below yTA stays 100% clear)
      const yTA = yOf(5000);
      const yTL = yOf(tlFl * 100);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.12)';
      ctx.fillRect(rx0, yTL, rx1 - rx0, yTA - yTL);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.72)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(rx0, yTA); ctx.lineTo(rx1, yTA); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(rx0, yTL); ctx.lineTo(rx1, yTL); ctx.stroke();
      ctx.setLineDash([]);
      placer.text(ctx, `TL FL 0${tlFl} (Desc: STD→QNH)`, rx0 + 6, yTL - 6, '#FBBF24', 10, true, 'left');
      placer.text(ctx, `TA 5,000 ft (Climb: QNH→STD)`, rx0 + 6, Math.round((yTA + yTL) / 2 + 4), '#FBBF24', 10, true, 'left');

      // Terrain + Exact Raised-Cosine Mountain (summit strictly hits yOf(4700))
      const mStart = rx0 + 115, mEnd = rx1 - 8;
      const peakX = (mStart + mEnd) / 2;
      const halfW = (mEnd - mStart) / 2;
      ctx.fillStyle = '#1E3A5F';
      ctx.beginPath();
      ctx.moveTo(rx0, baseBot);
      ctx.lineTo(rx0, yOf(terrainElev));
      ctx.lineTo(mStart, yOf(terrainElev));
      for (let i = 0; i <= 40; i++) {
        const px = mStart + ((mEnd - mStart) * i) / 40;
        const elev = terrainElev + (mountainPeak - terrainElev) * 0.5 * (1 + Math.cos(Math.PI * (px - peakX) / halfW));
        ctx.lineTo(px, yOf(elev));
      }
      ctx.lineTo(rx1, yOf(terrainElev));
      ctx.lineTo(rx1, baseBot);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.5; ctx.stroke();
      placer.text(ctx, `Ridge ${mountainPeak} ft`, peakX, yOf(2100), '#CBD5E1', 10, true, 'center');

      // Three Zero Reference Planes
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(rx0, baseBot); ctx.lineTo(rx1, baseBot); ctx.stroke();
      placer.text(ctx, 'Sea = 0 (QNH) · Field 500 (QFE) · 1013.25 (STD)', (rx0 + rx1) / 2, h - 12, '#38BDF8', 10, false, 'center');

      // Indicated vs True Altitude
      const yInd = yOf(indFt);
      const yTrue = yOf(trueAltFt);
      ctx.save();
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.55)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(rx0, yInd); ctx.lineTo(rx1, yInd); ctx.stroke();
      ctx.restore();

      const isDanger = trueAltFt < mountainPeak;
      const acColor = isDanger ? '#FB7185' : '#34D399';
      ctx.strokeStyle = acColor; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(rx0, yTrue); ctx.lineTo(rx1, yTrue); ctx.stroke();

      const acX = rx0 + 46;
      drawAircraft(ctx, acX, yTrue, 90, 0.88, acColor);
      placer.reserve(acX - 18, yTrue - 18, 36, 36);
      if (Math.abs(yTrue - yInd) > 8) {
        drawVector(ctx, acX + 26, yInd, acX + 26, yTrue, acColor, 2.2, 1);
      }

      const luY = yInd < yTrue ? yInd - 14 : (yInd - yTrue < 24 ? yInd + 14 : yInd - 14);
      const reelY = yTrue >= yInd ? Math.max(yTrue + 14, luY + 24) : Math.min(yTrue - 14, luY - 24);
      placer.badge(ctx, `Ind: ${indFt} ft`, rx1 - 6, luY, {
        align: 'right', color: '#E2E8F0', fontSize: 10.5,
        offsets: [[0, 0], [0, -18], [0, 18], [-70, 0], [0, -34], [0, 34]]
      });
      placer.badge(ctx, `True: ${Math.round(trueAltFt)} ft`, rx1 - 6, reelY, {
        align: 'right', color: acColor, border: isDanger ? 'rgba(251,113,133,0.7)' : 'rgba(52,211,153,0.6)', fontSize: 11,
        offsets: [[0, 0], [0, 18], [0, -18], [-88, 0], [0, 34], [0, -34]]
      });
    }

    [indEl, qnhEl, isaEl].forEach(el => el.addEventListener('input', () => renderAlt(animRegistry.get('lab8')?.time || 0)));
    document.querySelectorAll('[data-calage]').forEach(btn => {
      btn.addEventListener('click', () => {
        calage = btn.dataset.calage;
        document.querySelectorAll('[data-calage]').forEach(b => b.classList.toggle('active', b === btn));
        renderAlt(animRegistry.get('lab8')?.time || 0);
      });
    });
    document.querySelectorAll('[data-alt-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [ind, qnh, isa, cal] = btn.dataset.altPreset.split(',');
        indEl.value = ind; qnhEl.value = qnh; isaEl.value = isa; calage = cal;
        document.querySelectorAll('[data-calage]').forEach(b => b.classList.toggle('active', b.dataset.calage === calage));
        renderAlt(animRegistry.get('lab8')?.time || 0);
      });
    });

    registerLabAnimation('lab8', canvas, renderAlt);
  }

  /* ========================================================================
     LAB 9 · 3° Descent Profile (TOD / Vz), Unreachable FL Guard & 4-Phase Flight
     ======================================================================== */
  function initLab9() {
    const canvas = document.getElementById('canvas-vnav');
    if (!canvas) return;
    const flEl = document.getElementById('v-fl');
    const elevEl = document.getElementById('v-elev');
    const gsEl = document.getElementById('v-gs');
    const distEl = document.getElementById('v-dist');

    function renderVNAV(animTime = 0) {
      const fl = parseFloat(flEl.value);
      const cruiseFt = fl * 100;
      const elevB = parseFloat(elevEl.value);
      const gs = parseFloat(gsEl.value);
      const totalD = parseFloat(distEl.value);

      const dh = Math.max(0, cruiseFt - elevB);
      const tod = dh / 300;
      const vz = 5 * gs;
      const tDesc = vz > 0 ? dh / vz : 0;
      const tCheck = gs > 0 ? (tod / gs) * 60 : 0;
      const tTotal = gs > 0 ? (totalD / gs) * 60 : 0;

      document.getElementById('v-fl-val').textContent = `FL ${String(fl).padStart(3, '0')} (${cruiseFt.toLocaleString()} ft)`;
      document.getElementById('v-elev-val').textContent = `${elevB.toLocaleString()} ft`;
      document.getElementById('v-gs-val').textContent = `${gs} kt`;
      document.getElementById('v-dist-val').textContent = `${totalD} NM`;

      document.getElementById('v-dh-out').textContent = `${dh.toLocaleString()} ft`;
      document.getElementById('v-tod-out').textContent = `${tod.toFixed(1)} NM before B`;
      document.getElementById('v-vz-out').textContent = `${Math.round(vz)} ft/min`;
      document.getElementById('v-check-out').textContent = `${tDesc.toFixed(1)} min ≈ ${tCheck.toFixed(1)} min ✓ (Total ${Math.round(tTotal)} min)`;

      const { ctx, w, h } = setupCanvas(canvas, 520, 280);
      drawGridBg(ctx, w, h, 26);

      const padL = 52, padR = 28, padT = 38, padB = 36;
      const plotW = w - padL - padR, plotH = h - padT - padB;
      const maxAlt = Math.max(cruiseFt * 1.15, 12000);
      const placer = createLabelPlacer(w, h);

      const xOf = nm => padL + (clamp(nm, 0, totalD) / totalD) * plotW;
      const yOf = ft => padT + plotH - (clamp(ft, 0, maxAlt) / maxAlt) * plotH;

      // Axes
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, h - padB); ctx.lineTo(w - padR, h - padB); ctx.stroke();

      const elevA = 1000;
      const climbDist = Math.max(0, cruiseFt - elevA) / 300;
      const todNm = totalD - tod;
      const unreachable = climbDist + tod > totalD;

      // Reserve endpoints & altitude tick first so TOD/slope badges steer clear
      placer.text(ctx, `A (${elevA} ft)`, xOf(0), h - 14, '#FBBF24', 10.5, true, 'center');
      placer.text(ctx, `B (${elevB} ft · ${totalD} NM)`, xOf(totalD), h - 14, '#FBBF24', 10.5, true, 'right');
      placer.text(ctx, `${fl}00`, 6, yOf(cruiseFt) + 4, '#94A3B8', 10.5, true, 'left');

      // TA 5 000 ft & TL FL 070
      const taMidX = (padL + w - padR) / 2;
      if (5000 < maxAlt) {
        const y5 = yOf(5000);
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)'; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(padL, y5); ctx.lineTo(w - padR, y5); ctx.stroke();
        ctx.setLineDash([]);
        const taTight = maxAlt > 24000;
        placer.text(ctx, 'TA 5 000 ft', taTight ? taMidX : padL + 6, y5 + 12, '#FBBF24', 10, true, taTight ? 'center' : 'left');
      }
      if (7000 < maxAlt) {
        const y7 = yOf(7000);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)'; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(padL, y7); ctx.lineTo(w - padR, y7); ctx.stroke();
        ctx.setLineDash([]);
        placer.text(ctx, 'TL FL 070', padL + 6, y7 - 5, '#38BDF8', 10, false, 'left');
      }

      let waypoints = [];
      if (!unreachable) {
        waypoints = [
          { nm: 0, ft: elevA },
          { nm: climbDist, ft: cruiseFt },
          { nm: todNm, ft: cruiseFt },
          { nm: totalD, ft: elevB }
        ];
      } else {
        // Requested FL line dashed
        ctx.save();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)'; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(padL, yOf(cruiseFt)); ctx.lineTo(w - padR, yOf(cruiseFt)); ctx.stroke();
        ctx.restore();
        const xPeak = clamp((elevB - elevA + 300 * totalD) / 600, 0, totalD);
        const ftPeak = elevA + 300 * xPeak;
        waypoints = [
          { nm: 0, ft: elevA },
          { nm: xPeak, ft: ftPeak },
          { nm: totalD, ft: elevB }
        ];
        placer.badge(ctx, `⚠ Leg ${totalD} NM too short for FL ${fl}`, w - 12, 18, {
          align: 'right', color: '#FDE68A', border: 'rgba(245,158,11,0.75)', fontSize: 10.5
        });
      }

      // Draw trajectory
      ctx.strokeStyle = '#34D399'; ctx.lineWidth = 3;
      ctx.beginPath();
      waypoints.forEach((p, i) => i === 0 ? ctx.moveTo(xOf(p.nm), yOf(p.ft)) : ctx.lineTo(xOf(p.nm), yOf(p.ft)));
      ctx.stroke();

      // Animated 4-Phase Aircraft with fixed top-left FMA status pill
      const prog = (animTime * 0.18) % 1;
      const curNm = prog * totalD;
      let curFt = elevA, curSlope = 0, phaseTxt = 'Takeoff · QNH';

      if (!unreachable) {
        if (curNm <= climbDist) {
          curFt = elevA + (climbDist > 0 ? (curNm / climbDist) * (cruiseFt - elevA) : 0);
          curSlope = -12;
          phaseTxt = Math.abs(curFt - 5000) < 700 ? '⚡ TA → Set STD' : (curFt < 5000 ? 'Climb · QNH' : 'Climb · STD');
        } else if (curNm <= todNm) {
          curFt = cruiseFt;
          curSlope = 0;
          phaseTxt = (todNm - curNm) < 4 ? '⚡ TOD · Start 3°' : `Cruise FL ${fl} (STD)`;
        } else {
          curFt = cruiseFt - (tod > 0 ? ((curNm - todNm) / tod) * (cruiseFt - elevB) : 0);
          curSlope = 12;
          phaseTxt = Math.abs(curFt - 7000) < 700 ? '⚡ TL → Set QNH' : (curFt > 7000 ? 'Descent 3° · STD' : 'Descent 3° · QNH');
        }
      } else {
        const pk = waypoints[1];
        if (curNm <= pk.nm) {
          curFt = elevA + (pk.nm > 0 ? (curNm / pk.nm) * (pk.ft - elevA) : 0);
          curSlope = -12;
          phaseTxt = curFt < 5000 ? 'Climb · QNH' : 'Climb · STD';
        } else {
          curFt = pk.ft - (totalD > pk.nm ? ((curNm - pk.nm) / (totalD - pk.nm)) * (pk.ft - elevB) : 0);
          curSlope = 12;
          phaseTxt = curFt > 7000 ? 'Descent · STD' : 'Descent · QNH';
        }
      }

      placer.badge(ctx, `FMA: ${phaseTxt}`, padL + 4, 18, {
        align: 'left', color: '#FDE68A', border: 'rgba(251,191,36,0.55)', fontSize: 10.5
      });

      if (!unreachable) {
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath(); ctx.arc(xOf(todNm), yOf(cruiseFt), 5.5, 0, Math.PI * 2); ctx.fill();
        placer.badge(ctx, `TOD (${tod.toFixed(1)} NM before B)`, xOf(todNm), yOf(cruiseFt) - 18, {
          color: '#38BDF8', border: 'rgba(56,189,248,0.55)', fontSize: 10.5, leader: true
        });
        placer.badge(ctx, `3° · 300 ft/NM · Vz ${Math.round(vz)} ft/min`, (xOf(todNm) + xOf(totalD)) / 2 + 12, yOf((cruiseFt + elevB) / 2), {
          color: '#34D399', border: 'rgba(52,211,153,0.5)', fontSize: 10.5, leader: true
        });
      }

      const acX = xOf(curNm), acY = yOf(curFt);
      drawAircraft(ctx, acX, acY, 90 + curSlope, 0.85, '#FBBF24');

      // Endpoints A & B
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath(); ctx.arc(xOf(0), yOf(elevA), 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(xOf(totalD), yOf(elevB), 4.5, 0, Math.PI * 2); ctx.fill();
    }

    [flEl, elevEl, gsEl, distEl].forEach(el => el.addEventListener('input', () => renderVNAV(animRegistry.get('lab9')?.time || 0)));
    document.querySelectorAll('[data-vnav-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [fl, elev, gs, dist] = btn.dataset.vnavPreset.split(',').map(Number);
        flEl.value = fl; elevEl.value = elev; gsEl.value = gs; distEl.value = dist;
        renderVNAV(animRegistry.get('lab9')?.time || 0);
      });
    });

    registerLabAnimation('lab9', canvas, renderVNAV);
  }

  /* ========================================================================
     Active Revision UI: Glossary, Exam Traps, 10 Formulas Drawer & Quiz
     ======================================================================== */
  function initRevisionTools() {
    const glBody = document.getElementById('glossary-body');
    const glFilterBtns = document.querySelectorAll('[data-gl-filter]');
    const glSearch = document.getElementById('glossary-search');
    let glLec = 'ALL';

    function renderGlossary() {
      if (!glBody) return;
      const q = (glSearch ? glSearch.value : '').trim().toLowerCase();
      const rows = window.AERONAV_DATA.glossary.filter(item => {
        const matchLec = glLec === 'ALL' || item.lec === glLec;
        const hay = `${item.en} ${item.abbr || ''} ${item.zh} ${item.defEn} ${item.defZh}`.toLowerCase();
        return matchLec && (!q || hay.includes(q));
      });
      glBody.innerHTML = rows.map(r => `
        <tr>
          <td><span class="tag">${r.lec}</span></td>
          <td><strong>${r.en}</strong></td>
          <td style="font-size:0.86rem;font-family:monospace;">${r.abbr || ''}</td>
          <td><strong>${r.zh}</strong></td>
          <td>
            <div>${r.defEn}</div>
            <div class="zh zh-sub">${r.defZh}</div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No matching terms found / 未找到匹配术语</td></tr>';
      renderMath(glBody);
    }
    glFilterBtns.forEach(b => b.addEventListener('click', () => {
      glLec = b.dataset.glFilter;
      glFilterBtns.forEach(x => x.classList.toggle('active', x === b));
      renderGlossary();
    }));
    if (glSearch) glSearch.addEventListener('input', renderGlossary);
    renderGlossary();

    const trapGrid = document.getElementById('trap-cards-grid');
    if (trapGrid) {
      trapGrid.innerHTML = window.AERONAV_DATA.examTraps.map(t => `
        <div class="trap-flip">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="font-size:0.95rem;">${t.titleEn}</strong>
            <span class="tag tag-amber">${t.lec}</span>
          </div>
          <div class="zh zh-sub" style="margin-bottom:6px;font-weight:600;">${t.titleZh}</div>
          <div class="trap-wrong">✗ ${t.wrong}</div>
          <div class="trap-right">✓ ${t.right}</div>
          <div class="zh zh-pane">${t.zh}</div>
        </div>
      `).join('');
      renderMath(trapGrid);
    }

    const drawerList = document.getElementById('formula-drawer-list');
    if (drawerList) {
      drawerList.innerHTML = window.AERONAV_DATA.tenFormulas.map(f => `
        <div class="mini-box formula-drawer-item" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span class="tag">${f.lec}</span>
            <span class="mono" style="font-size:0.74rem;color:var(--text-muted);">#${f.id}/10</span>
          </div>
          <div class="drawer-math" style="color:var(--accent-primary);margin:4px 0 6px;">\\[${f.expr}\\]</div>
          <div style="font-size:0.88rem;color:var(--text-secondary);">${f.en}</div>
          <div class="zh zh-sub">${f.zh}</div>
        </div>
      `).join('');
      renderMath(drawerList);
    }

    const quizBox = document.getElementById('quiz-container');
    let qIdx = 0;
    let score = 0;
    const answered = new Map();

    function renderQuiz() {
      if (!quizBox) return;
      const qs = window.AERONAV_DATA.quizQuestions;
      const q = qs[qIdx];
      const chosen = answered.get(qIdx);
      const isAnswered = chosen !== undefined;

      quizBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <div>
            <span class="tag">${q.lec}</span>
            <span class="mono" style="font-size:0.82rem;color:var(--text-muted);margin-left:8px;">Question ${qIdx + 1} / ${qs.length}</span>
          </div>
          <div class="mono" style="font-size:0.84rem;font-weight:700;color:var(--accent-emerald);">Score: ${score} / ${answered.size}</div>
        </div>
        <div style="font-weight:600;font-size:0.98rem;margin-bottom:6px;">${q.qEn}</div>
        <div class="zh zh-pane" style="margin-bottom:12px;">${q.qZh}</div>
        <div id="quiz-opts">
          ${q.opts.map((o, i) => {
            let cls = 'quiz-option';
            if (isAnswered) {
              if (i === q.ans) cls += ' correct';
              else if (i === chosen) cls += ' wrong';
            }
            return `<button class="${cls}" data-opt="${i}" ${isAnswered ? 'disabled' : ''}>${String.fromCharCode(65 + i)}) ${o}</button>`;
          }).join('')}
        </div>
        ${isAnswered ? `
          <div class="axiom-box" style="margin-top:12px;">
            <div class="axiom-fr">${chosen === q.ans ? '✓ Correct! ' : '✗ Review: '}${q.expEn}</div>
            <div class="zh zh-pane">${q.expZh}</div>
          </div>
        ` : ''}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:8px;">
          <button class="pill-btn" id="q-prev" ${qIdx === 0 ? 'disabled style="opacity:0.45"' : ''}>← Previous</button>
          <button class="pill-btn" id="q-reset">↺ Reset</button>
          <button class="pill-btn bilingual-active" id="q-next">${qIdx < qs.length - 1 ? 'Next →' : 'View Summary'}</button>
        </div>
      `;

      quizBox.querySelectorAll('[data-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pick = parseInt(btn.dataset.opt, 10);
          answered.set(qIdx, pick);
          if (pick === q.ans) score++;
          renderQuiz();
        });
      });
      renderMath(quizBox);
      const prevBtn = document.getElementById('q-prev');
      const nextBtn = document.getElementById('q-next');
      const resetBtn = document.getElementById('q-reset');
      if (prevBtn) prevBtn.addEventListener('click', () => { if (qIdx > 0) { qIdx--; renderQuiz(); } });
      if (nextBtn) nextBtn.addEventListener('click', () => {
        if (qIdx < qs.length - 1) { qIdx++; renderQuiz(); }
        else alert(`Quiz Summary: ${score} / ${qs.length} correct (${Math.round(score / qs.length * 100)}%)!`);
      });
      if (resetBtn) resetBtn.addEventListener('click', () => { qIdx = 0; score = 0; answered.clear(); renderQuiz(); });
    }
    renderQuiz();
  }

  /* ========================================================================
     TD 1–4 Interactive Solution Tabs & LFMT 11-1 Approach Plate Decoder
     ======================================================================== */
  function initTdTabs() {
    const body = document.getElementById('td-guide-body');
    const btns = document.querySelectorAll('[data-td-tab]');
    if (!body || !window.AERONAV_DATA.tdGuide) return;
    function showTd(key) {
      const item = window.AERONAV_DATA.tdGuide[key];
      if (!item) return;
      btns.forEach(b => b.classList.toggle('active', b.dataset.tdTab === key));
      body.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="tag tag-emerald">${item.badge}</span>
          <strong>${item.title}</strong>
        </div>
        <div class="zh zh-sub" style="margin-bottom:10px;">${item.titleZh}</div>
        ${item.html}
      `;
      renderMath(body);
    }
    btns.forEach(b => b.addEventListener('click', () => showTd(b.dataset.tdTab)));
    showTd('td4');
  }

  function initLfmtChartViewer() {
    const detail = document.getElementById('lfmt-zone-detail');
    const boxEl = document.getElementById('lfmt-highlight-box');
    const btns = document.querySelectorAll('[data-lfmt-zone]');
    if (!detail || !window.AERONAV_DATA.lfmtZones) return;
    function selectZone(key) {
      const z = window.AERONAV_DATA.lfmtZones[key];
      if (!z) return;
      btns.forEach(b => b.classList.toggle('active', b.dataset.lfmtZone === key));
      if (boxEl && z.box) {
        boxEl.style.top = `${z.box.top}%`;
        boxEl.style.left = `${z.box.left}%`;
        boxEl.style.width = `${z.box.width}%`;
        boxEl.style.height = `${z.box.height}%`;
        boxEl.classList.toggle('is-overview', key === 'all');
      }
      detail.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="tag">${z.badge}</span>
          <strong style="font-size:0.96rem;">${z.title}</strong>
        </div>
        <div class="zh zh-sub" style="margin-bottom:8px;font-weight:600;">${z.titleZh}</div>
        <div style="font-size:0.89rem;">${z.bodyEn}</div>
        <div class="zh zh-pane" style="margin-top:8px;">${z.bodyZh}</div>
      `;
      renderMath(detail);
    }
    btns.forEach(b => b.addEventListener('click', () => selectZone(b.dataset.lfmtZone)));
    selectZone('all');
  }

  /* ========================================================================
     Shortest Review Path (TD 1–4 + Approach Chart Anchored Fast Track)
     ======================================================================== */
  function initShortestPath() {
    const stagesEl = document.getElementById('path-stages-container');
    const matrixBody = document.getElementById('path-matrix-body');
    const pathData = window.AERONAV_DATA && window.AERONAV_DATA.shortestPath;
    if (!stagesEl || !pathData) return;

    const STORAGE_KEY = 'aeronav_path_checks';
    const checked = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
    let activeFilter = 'all';

    const doneNodesEl = document.getElementById('path-done-nodes');
    const doneStagesEl = document.getElementById('path-done-stages');
    const timeLeftEl = document.getElementById('path-time-left');
    const fillEl = document.getElementById('path-progress-fill');
    const resetBtn = document.getElementById('btn-path-reset');
    const filterBtns = document.querySelectorAll('[data-path-filter]');

    function saveChecks() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...checked]));
    }

    function updatePathStats() {
      const totalItems = pathData.stages.reduce((acc, s) => acc + s.items.length, 0);
      const doneItems = pathData.stages.reduce(
        (acc, s) => acc + s.items.filter(it => checked.has(it.id)).length,
        0
      );
      const doneStages = pathData.stages.filter(
        s => s.items.length > 0 && s.items.every(it => checked.has(it.id))
      ).length;
      const minsLeft = Math.round(
        pathData.stages.reduce((acc, s) => {
          const rem = s.items.filter(it => !checked.has(it.id)).length;
          return acc + (s.items.length ? (s.mins * rem) / s.items.length : 0);
        }, 0)
      );
      const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

      if (doneNodesEl) doneNodesEl.textContent = `${doneItems} / ${totalItems}`;
      if (doneStagesEl) doneStagesEl.textContent = `${doneStages} / ${pathData.stages.length}`;
      if (timeLeftEl) timeLeftEl.textContent = `${minsLeft} min`;
      if (fillEl) fillEl.style.width = `${pct}%`;
    }

    function handleDeepJump(btn) {
      const href = btn.dataset.href || '#mod-path';
      const jumpTd = btn.dataset.jumpTd;
      const jumpLfmt = btn.dataset.jumpLfmt;
      const jumpLab = btn.dataset.jumpLab;

      if (jumpTd) {
        const tdBtn = document.querySelector(`.td-tabs [data-td-tab="${jumpTd}"]`);
        if (tdBtn) tdBtn.click();
        const mod = document.getElementById('mod-exam-td');
        if (mod) mod.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (jumpLfmt) {
        const lfmtBtn = document.querySelector(`.lfmt-zone-bar [data-lfmt-zone="${jumpLfmt}"]`);
        if (lfmtBtn) lfmtBtn.click();
        const mod = document.getElementById('mod-lfmt');
        if (mod) mod.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (jumpLab) {
        const labCard = document.querySelector(`.lab-card[data-lab="${jumpLab}"]`);
        if (labCard) {
          labCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function renderStages() {
      const html = pathData.stages.map(stage => {
        const visibleItems = stage.items.filter(
          it => activeFilter === 'all' || it.coverage === activeFilter
        );
        if (!visibleItems.length) return '';
        const stageDoneCount = stage.items.filter(it => checked.has(it.id)).length;
        const isComplete = stageDoneCount === stage.items.length;
        const anchorBadges = stage.anchors.map(a => `<span class="tag">${a}</span>`).join('');

        return `
          <div class="path-stage ${isComplete ? 'is-complete' : ''}" data-stage-id="${stage.id}">
            <div class="path-stage-head">
              <div>
                <div class="path-stage-meta">
                  <span class="path-step-badge">${stage.step} · ${stage.mins} min</span>
                  ${anchorBadges}
                  <span class="tag ${isComplete ? 'tag-emerald' : 'tag-amber'} num-tabular">${stageDoneCount}/${stage.items.length}</span>
                </div>
                <h4 style="margin:6px 0 2px;font-size:1.04rem;">
                  ${stage.titleEn}
                  <span class="zh zh-inline">${stage.titleZh}</span>
                </h4>
              </div>
            </div>
            <div class="path-why">
              <span>${stage.whyEn}</span>
              <div class="zh zh-sub">${stage.whyZh}</div>
            </div>
            <div class="path-item-list">
              ${visibleItems.map(item => {
                const isDone = checked.has(item.id);
                const covCls = item.coverage === 'dual' ? 'cov-dual' : item.coverage === 'chart' ? 'cov-chart' : 'cov-td';
                return `
                  <div class="path-item ${isDone ? 'is-done' : ''}" data-item-id="${item.id}">
                    <label class="path-check-wrap" title="Mark checkpoint complete">
                      <input type="checkbox" class="path-check" data-path-check="${item.id}" ${isDone ? 'checked' : ''} />
                    </label>
                    <div class="path-item-body">
                      <div class="path-item-top">
                        <span class="path-cov-badge ${covCls}">${item.coverageLabel}</span>
                        <span class="path-item-source">${item.source}</span>
                      </div>
                      <div class="path-item-title">
                        <strong>${item.titleEn}</strong>
                        <span class="zh zh-inline">${item.titleZh}</span>
                      </div>
                      <div class="path-item-detail">${item.detailEn}</div>
                      <div class="zh zh-pane">${item.detailZh}</div>
                      <div class="path-jump-row">
                        ${item.links.map(lk => `
                          <button type="button" class="path-jump-btn"
                            data-path-jump
                            data-href="${lk.href}"
                            ${lk.td ? `data-jump-td="${lk.td}"` : ''}
                            ${lk.lfmt ? `data-jump-lfmt="${lk.lfmt}"` : ''}
                            ${lk.lab ? `data-jump-lab="${lk.lab}"` : ''}>
                            ${lk.label} ↗
                          </button>
                        `).join('')}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');

      stagesEl.innerHTML = html || '<div class="mini-box" style="text-align:center;color:var(--text-muted);">No checkpoints match the selected filter.</div>';

      stagesEl.querySelectorAll('[data-path-check]').forEach(cb => {
        cb.addEventListener('change', () => {
          const id = cb.dataset.pathCheck;
          if (cb.checked) checked.add(id);
          else checked.delete(id);
          saveChecks();
          updatePathStats();
          renderStages();
        });
      });

      stagesEl.querySelectorAll('[data-path-jump]').forEach(btn => {
        btn.addEventListener('click', () => handleDeepJump(btn));
      });

      renderMath(stagesEl);
    }

    if (matrixBody && Array.isArray(pathData.coverageMatrix)) {
      matrixBody.innerHTML = pathData.coverageMatrix.map(row => `
        <tr>
          <td>
            <span class="tag">${row.lec}</span>
            <div style="font-weight:700;margin-top:4px;">${row.titleEn}</div>
            <div class="zh zh-sub">${row.titleZh}</div>
          </td>
          <td>${row.tdHits}</td>
          <td>${row.chartHits}</td>
          <td><span class="tag tag-emerald">${row.stageTag}</span></td>
          <td>
            <div>${row.deferEn}</div>
            <div class="zh zh-sub">${row.deferZh}</div>
          </td>
        </tr>
      `).join('');
      renderMath(matrixBody);
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.pathFilter || 'all';
        filterBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderStages();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        checked.clear();
        saveChecks();
        updatePathStats();
        renderStages();
      });
    }

    updatePathStats();
    renderStages();
  }

  /* ========================================================================
     Digital TD 1–4 Workbook (Itemized Questions + Toggleable Reference Answers)
     ======================================================================== */
  function initTdWorkbook() {
    const container = document.getElementById('td-workbook-container');
    const wbData = window.AERONAV_DATA && window.AERONAV_DATA.tdWorkbook;
    if (!container || !wbData) return;

    const STORAGE_KEY = 'aeronav_td_wb_done';
    const doneSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
    const openSet = new Set();
    let activeTd = 'td1';
    let onlyUnfinished = false;

    const tdBtns = document.querySelectorAll('[data-wb-td]');
    const showAllBtn = document.getElementById('btn-wb-show-all');
    const hideAllBtn = document.getElementById('btn-wb-hide-all');
    const unfinishedBtn = document.getElementById('btn-wb-unfinished');
    const resetBtn = document.getElementById('btn-wb-reset');
    const doneCountEl = document.getElementById('wb-done-count');
    const openCountEl = document.getElementById('wb-open-count');
    const fillEl = document.getElementById('wb-progress-fill');

    const allTds = ['td1', 'td2', 'td3', 'td4'].map(k => wbData[k]).filter(Boolean);
    const allItems = allTds.flatMap(td => td.groups.flatMap(g => g.items));

    function saveDone() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...doneSet]));
    }

    function getActiveTds() {
      return activeTd === 'all' ? allTds : allTds.filter(td => td.id === activeTd);
    }

    function getVisibleItems() {
      return getActiveTds().flatMap(td =>
        td.groups.flatMap(g => g.items.filter(it => !onlyUnfinished || !doneSet.has(it.id)))
      );
    }

    function updateStats() {
      const total = allItems.length;
      const done = allItems.filter(it => doneSet.has(it.id)).length;
      const visible = getVisibleItems();
      const shown = visible.filter(it => openSet.has(it.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;

      if (doneCountEl) doneCountEl.textContent = `${done} / ${total}`;
      if (openCountEl) openCountEl.textContent = `${shown} / ${visible.length}`;
      if (fillEl) fillEl.style.width = `${pct}%`;
    }

    function renderWorkbook() {
      const tds = getActiveTds();
      const html = tds.map(td => {
        const tdTotal = td.groups.reduce((acc, g) => acc + g.items.length, 0);
        const tdDone = td.groups.reduce(
          (acc, g) => acc + g.items.filter(it => doneSet.has(it.id)).length,
          0
        );

        const groupsHtml = td.groups.map(grp => {
          const items = grp.items.filter(it => !onlyUnfinished || !doneSet.has(it.id));
          if (!items.length) return '';

          const labJumpHtml = grp.labLink
            ? `<button type="button" class="path-jump-btn" data-wb-jump="${grp.labLink.href}">${grp.labLink.label}</button>`
            : '';

          const ctxHtml = grp.contextEn
            ? `<div class="td-wb-context">
                 <div>${grp.contextEn}</div>
                 ${grp.contextZh ? `<div class="zh zh-sub" style="margin-top:4px;">${grp.contextZh}</div>` : ''}
               </div>`
            : '';

          return `
            <div class="td-wb-group">
              <div class="td-wb-group-head">
                <div>
                  <h4>${grp.titleEn}</h4>
                  <div class="zh zh-sub">${grp.titleZh}</div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="tag">${grp.timeLabel}</span>
                  ${labJumpHtml}
                </div>
              </div>
              ${ctxHtml}
              <div class="td-q-list">
                ${items.map(item => {
                  const isOpen = openSet.has(item.id);
                  const isDone = doneSet.has(item.id);
                  return `
                    <div class="td-q-card ${isDone ? 'is-done' : ''}" data-wb-card="${item.id}">
                      <div class="td-q-head">
                        <div class="td-q-code">
                          <span>${item.code}</span>
                          ${isDone ? '<span class="td-q-done-pill">✓ Done · 已过</span>' : ''}
                        </div>
                        <div class="td-q-actions">
                          <button type="button" class="td-q-btn ${isOpen ? 'active' : ''}" data-wb-toggle-ans="${item.id}">
                            ${isOpen ? '🙈 Hide Answer · 隐藏答案' : '👁 Show Answer · 显示参考答案'}
                          </button>
                          <button type="button" class="td-q-btn ${isDone ? 'done' : ''}" data-wb-toggle-done="${item.id}">
                            ${isDone ? '✓ Done · 已过' : '○ Mark Done · 标记已过'}
                          </button>
                        </div>
                      </div>
                      <div class="td-q-prompt">
                        <div>${item.promptEn}</div>
                        <div class="zh zh-sub" style="margin-top:4px;">${item.promptZh}</div>
                      </div>
                      <div class="td-q-answer ${isOpen ? 'open' : ''}">
                        <span class="td-q-answer-label">Reference Answer · 参考解答</span>
                        <div>${item.answerEn}</div>
                        <div class="zh zh-pane" style="margin-top:6px;margin-bottom:0;">${item.answerZh}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="td-wb-section-banner">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <span class="tag tag-emerald">${td.coverage}</span>
              <span class="tag ${tdDone === tdTotal ? 'tag-emerald' : 'tag-amber'} num-tabular">${tdDone} / ${tdTotal} Completed</span>
            </div>
            <h3>${td.titleEn}</h3>
            <div class="zh zh-sub">${td.titleZh}</div>
          </div>
          ${groupsHtml || '<div class="card" style="text-align:center;color:var(--accent-emerald);font-weight:700;">✓ All questions in this TD are marked Done!</div>'}
        `;
      }).join('');

      container.innerHTML = html;

      container.querySelectorAll('[data-wb-toggle-ans]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.wbToggleAns;
          if (openSet.has(id)) openSet.delete(id);
          else openSet.add(id);
          renderWorkbook();
        });
      });

      container.querySelectorAll('[data-wb-toggle-done]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.wbToggleDone;
          if (doneSet.has(id)) doneSet.delete(id);
          else doneSet.add(id);
          saveDone();
          renderWorkbook();
        });
      });

      container.querySelectorAll('[data-wb-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = document.querySelector(btn.dataset.wbJump);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      updateStats();
      renderMath(container);
    }

    tdBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeTd = btn.dataset.wbTd || 'td1';
        tdBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderWorkbook();
      });
    });

    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        getVisibleItems().forEach(it => openSet.add(it.id));
        renderWorkbook();
      });
    }

    if (hideAllBtn) {
      hideAllBtn.addEventListener('click', () => {
        getVisibleItems().forEach(it => openSet.delete(it.id));
        renderWorkbook();
      });
    }

    if (unfinishedBtn) {
      unfinishedBtn.addEventListener('click', () => {
        onlyUnfinished = !onlyUnfinished;
        unfinishedBtn.classList.toggle('active', onlyUnfinished);
        renderWorkbook();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        doneSet.clear();
        openSet.clear();
        onlyUnfinished = false;
        if (unfinishedBtn) unfinishedBtn.classList.remove('active');
        saveDone();
        renderWorkbook();
      });
    }

    renderWorkbook();
  }

  /* ========================================================================
     Global Shell Controls (Bilingual Toggle, Theme, Mastery, Search, Lightbox)
     ======================================================================== */
  function initShell() {
    const biBtn = document.getElementById('btn-bilingual');
    let showZh = localStorage.getItem('aeronav_zh') !== '0';

    function applyBilingual() {
      document.body.classList.toggle('show-zh', showZh);
      if (biBtn) {
        biBtn.classList.toggle('bilingual-active', showZh);
        biBtn.innerHTML = showZh
          ? `🇬🇧+🇨🇳 EN/CN Bilingual: ON <span class="kbd-hint">B</span>`
          : `🇬🇧 English Only <span class="kbd-hint">B</span>`;
      }
      localStorage.setItem('aeronav_zh', showZh ? '1' : '0');
    }
    if (biBtn) biBtn.addEventListener('click', () => { showZh = !showZh; applyBilingual(); });
    applyBilingual();

    const themeBtn = document.getElementById('btn-theme');
    let isDark = localStorage.getItem('aeronav_theme') === 'dark';
    function applyTheme() {
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
      if (themeBtn) themeBtn.textContent = isDark ? '☀ Chart Paper' : '🌙 Night EFIS';
      localStorage.setItem('aeronav_theme', isDark ? 'dark' : 'light');
    }
    if (themeBtn) themeBtn.addEventListener('click', () => { isDark = !isDark; applyTheme(); });
    applyTheme();

    const fBtn = document.getElementById('btn-formulas');
    const drawer = document.getElementById('formula-drawer');
    const fClose = document.getElementById('btn-close-drawer');
    function toggleDrawer(force) {
      if (!drawer) return;
      const open = force !== undefined ? force : !drawer.classList.contains('open');
      drawer.classList.toggle('open', open);
    }
    if (fBtn) fBtn.addEventListener('click', () => toggleDrawer());
    if (fClose) fClose.addEventListener('click', () => toggleDrawer(false));
    if (drawer) drawer.addEventListener('click', e => { if (e.target === drawer) toggleDrawer(false); });

    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'b' || e.key === 'B') { showZh = !showZh; applyBilingual(); }
      if (e.key === 'f' || e.key === 'F') { toggleDrawer(); }
      if (e.key === 'Escape') { toggleDrawer(false); closeLightbox(); }
    });

    const menuBtn = document.getElementById('btn-mobile-menu');
    const sidebar = document.getElementById('left-sidebar');
    if (menuBtn && sidebar) {
      menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
      sidebar.querySelectorAll('a').forEach(a => a.addEventListener('click', () => sidebar.classList.remove('open')));
    }

    const mastered = new Set(JSON.parse(localStorage.getItem('aeronav_mastered') || '[]'));
    const masterBtns = document.querySelectorAll('[data-master]');
    function refreshMastery() {
      const total = masterBtns.length;
      const done = mastered.size;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const bar = document.getElementById('progress-fill');
      const txt = document.getElementById('progress-text');
      if (bar) bar.style.width = `${pct}%`;
      if (txt) txt.textContent = `${done}/${total} (${pct}%)`;
      masterBtns.forEach(btn => {
        const id = btn.dataset.master;
        const ok = mastered.has(id);
        btn.classList.toggle('done', ok);
        btn.innerHTML = ok ? '✓ Mastered · 已掌握' : '○ Mark Mastered';
        const nav = document.querySelector(`.nav-link[href="#${id}"]`);
        if (nav) nav.classList.toggle('mastered', ok);
      });
      localStorage.setItem('aeronav_mastered', JSON.stringify([...mastered]));
    }
    masterBtns.forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.master;
      if (mastered.has(id)) mastered.delete(id); else mastered.add(id);
      refreshMastery();
    }));
    refreshMastery();

    const sections = document.querySelectorAll('.module-section');
    const navLinks = document.querySelectorAll('.left-sidebar .nav-link');
    const tocLinks = document.querySelectorAll('.right-rail .toc-list a');
    if (typeof window.IntersectionObserver === 'function') {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            const id = en.target.id;
            navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
            tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
          }
        });
      }, { rootMargin: '-20% 0px -65% 0px' });
      sections.forEach(s => obs.observe(s));
    }

    const searchInput = document.getElementById('global-search');
    const searchDrop = document.getElementById('search-dropdown');
    if (searchInput && searchDrop) {
      const index = [
        ...window.AERONAV_DATA.glossary.map(g => ({ title: `${g.en} · ${g.zh}`, sub: `${g.lec} — ${g.defEn}`, href: '#mod-revision' })),
        ...window.AERONAV_DATA.tenFormulas.map(f => ({ title: `\\(${f.expr}\\)`, sub: `${f.lec} — ${f.zh}`, raw: f.expr, href: '#mod-revision' })),
        { title: 'Lab 1 · Airspace Classes A–G & Units (ft/NM/kt)', sub: 'Module 01 — Class 1', href: '#mod-1' },
        { title: 'Lab 2 · Great Circle vs Rhumb Line & UTC 3-Step', sub: 'Module 02 — Class 2 & 4', href: '#mod-2' },
        { title: 'Lab 3 · Three Norths (TN/MN/CN) & Chart → Cockpit Chain', sub: 'Module 03 — Class 2 & 3', href: '#mod-3' },
        { title: 'Lab 4 · ADF / VOR Radial (TO/FROM) & Cockpit ND', sub: 'Module 03 — Class 3', href: '#mod-3' },
        { title: 'Lab 5 · Wind Triangle, WCA, Fbw vs tc & Uncertainty', sub: 'Module 04 — Class 4', href: '#mod-4' },
        { title: 'Lab 6 & 7 · Mercator / Lambert / DME Slant Range & Charts', sub: 'Module 05 — Class 5', href: '#mod-5' },
        { title: 'Lab 8 & 9 · Altimetry ISA / Cold Error / TA-TL & 3° Rule', sub: 'Module 06 — Class 6', href: '#mod-6' },
        { title: 'Route 00 · Shortest Review Path · 最短复习路径 (TD 1–4 + Approach Chart 180 min)', sub: '6-stage fast track, syllabus pruning & exam pocket card', href: '#mod-path' },
        ...(window.AERONAV_DATA.shortestPath ? window.AERONAV_DATA.shortestPath.stages.map(s => ({
          title: `${s.step} · ${s.titleEn} · ${s.titleZh}`,
          sub: `Shortest Path (${s.mins} min) — ${s.anchors.join(' / ')}`,
          href: '#mod-path'
        })) : []),
        { title: 'Module 07 · Exam Blueprint & TD 1–4 Priority Guide', sub: 'Exam Part 1 QCM + Part 2 A→B Problem', href: '#mod-exam-td' },
        { title: 'WB · Digital TD 1–4 Workbook (74 Itemized Questions)', sub: 'Show/Hide Reference Answers + Progress Check', href: '#mod-td-workbook' },
        { title: 'Module 08 · LFMT/MPL 11-1 ILS Z / LOC Z Rwy 30R Plate Decoder', sub: 'Full 6-Zone Approach Chart Deep Dive', href: '#mod-lfmt' }
      ];
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) { searchDrop.classList.remove('open'); return; }
        const hits = index.filter(it => (it.title + ' ' + (it.raw || '') + ' ' + it.sub).toLowerCase().includes(q)).slice(0, 8);
        searchDrop.innerHTML = hits.length
          ? hits.map(h => `<a class="search-item" href="${h.href}"><div class="search-item-title">${h.title}</div><div class="search-item-sub">${h.sub}</div></a>`).join('')
          : '<div class="search-item"><div class="search-item-sub">No matching results / 无匹配结果</div></div>';
        searchDrop.classList.add('open');
        renderMath(searchDrop);
      });
      searchDrop.addEventListener('click', () => { searchDrop.classList.remove('open'); searchInput.value = ''; });
      document.addEventListener('click', e => { if (!searchInput.contains(e.target) && !searchDrop.contains(e.target)) searchDrop.classList.remove('open'); });
    }

    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCap = document.getElementById('lightbox-cap');
    function closeLightbox() { if (lb) lb.classList.remove('open'); }
    document.querySelectorAll('[data-lightbox]').forEach(card => {
      card.addEventListener('click', () => {
        lbImg.src = card.dataset.lightbox;
        lbCap.textContent = card.dataset.caption || '';
        lb.classList.add('open');
      });
    });
    const lbClose = document.getElementById('lightbox-close');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lb) lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initShell();
    initLab1();
    initLab2();
    initLab3();
    initLab4();
    initLab5();
    initLab6();
    initLab7();
    initLab8();
    initLab9();
    initTdTabs();
    initTdWorkbook();
    initLfmtChartViewer();
    initShortestPath();
    initRevisionTools();
    renderMath(document.body);
  });
})();
