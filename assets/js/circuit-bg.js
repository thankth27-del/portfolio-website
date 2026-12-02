/*
 * พื้นหลังแผงวงจรแบบเคลื่อนไหว
 * - สุ่มวางลายวงจร (เส้นทองแดง ชิป และจุดเชื่อม) ใหม่ทุกครั้งที่เปิดหน้า
 * - มีสัญญาณแสงวิ่งไปตามเส้นวงจร เมื่อถึงปลายทางจะกะพริบ
 * - บนคอมพิวเตอร์ เส้นวงจรใกล้เมาส์จะสว่างขึ้น
 * - ถ้าอุปกรณ์ตั้งค่าลดการเคลื่อนไหว จะแสดงเป็นภาพนิ่ง
 */
(() => {
  "use strict";

  const host = document.querySelector(".circuit-bg");
  if (!host || !document.createElement("canvas").getContext) return;

  const root = document.documentElement;
  const staticCanvas = document.createElement("canvas");
  const fxCanvas = document.createElement("canvas");
  host.append(staticCanvas, fxCanvas);
  const sctx = staticCanvas.getContext("2d");
  const fctx = fxCanvas.getContext("2d");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const CHIP_LABELS = ["MCU", "ESP32", "ATmega328", "SENSOR", "LCD 16x2", "NET", "IoT", "REG 3V3", "USB", "MEM"];

  const rand = (min, max) => min + Math.random() * (max - min);
  const randInt = (min, max) => Math.floor(rand(min, max + 1));
  const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

  let W = 0, H = 0, dpr = 1, fxDpr = 1, G = 24, cols = 0, rows = 0, ox = 0, oy = 0;
  // ความเข้มของลายตามตำแหน่งแนวนอน: ชัดที่ขอบจอ จางลงตรงกลางที่เป็นเนื้อหา
  let maskPlateau = 0.3, maskEdge = 0.26, maskGlobal = 1;
  const maskAt = (x) => {
    const e = Math.max(0, Math.min(x, W - x)) / W;
    return maskGlobal * (e <= maskEdge ? 1 - (e / maskEdge) * (1 - maskPlateau) : maskPlateau);
  };
  function applyMask(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = "destination-in";
    const gradient = ctx.createLinearGradient(0, 0, W, 0);
    [[0, 1], [maskEdge, maskPlateau], [1 - maskEdge, maskPlateau], [1, 1]].forEach(([offset, alpha]) => gradient.addColorStop(offset, `rgba(0, 0, 0, ${alpha * maskGlobal})`));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
  let occupied = new Set();
  let traces = [], chips = [], pulses = [], flashes = [];
  let totalLength = 0;
  let colors = null;
  let glowLayer = null, spotCanvas = null, sprites = {};
  let running = false, lastTime = 0, rafId = 0;
  let intro = null; // ช่วงเปิดหน้า: เส้นวงจรค่อย ๆ ถูกวาดออกมา
  const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999, strength: 0, target: 0 };

  /* ---------- สี (อ่านจากธีมของหน้าเว็บ) ---------- */
  const hexToRgb = (hex) => {
    const value = hex.replace("#", "").trim();
    const full = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
    const number = parseInt(full, 16);
    return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
  };
  const rgba = (rgb, alpha) => `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;

  function readColors() {
    const style = getComputedStyle(root);
    const light = root.dataset.theme === "light";
    const accent = hexToRgb(style.getPropertyValue("--accent") || "#a879e8");
    const strong = hexToRgb(style.getPropertyValue("--accent-strong") || "#c6a6f3");
    const bg = hexToRgb(style.getPropertyValue("--bg") || "#121016");
    return {
      light,
      bg,
      trace: light ? accent : strong,
      traceAlpha: light ? 0.15 : 0.12,
      viaAlpha: light ? 0.3 : 0.26,
      chipAlpha: light ? 0.22 : 0.17,
      labelAlpha: light ? 0.38 : 0.3,
      glow: light ? accent : strong,
      pulse: light ? [accent, [13, 148, 136]] : [strong, [94, 234, 212]],
      head: light ? [72, 32, 140] : [248, 242, 255],
      blend: light ? "source-over" : "lighter"
    };
  }

  /* ---------- ตารางสำหรับวางเส้น (ป้องกันเส้นทับกัน) ---------- */
  const key = (x2, y2) => (x2 + 8) * 8192 + (y2 + 8);
  const pointKey = (x, y) => key(2 * x, 2 * y);
  const midKey = (x, y, nx, ny) => key(x + nx, y + ny);
  const inBounds = (x, y) => x >= -1 && y >= -1 && x <= cols + 1 && y <= rows + 1;
  const onScreen = (x, y) => x >= 0 && y >= 0 && x <= cols && y <= rows;
  const isBlocked = (k, temp, extra) => occupied.has(k) || temp.has(k) || (extra ? extra.has(k) : false);

  /** เดินจากตำแหน่งปัจจุบันไปตามทิศ d สูงสุด n ช่อง หยุดเมื่อชนเส้นอื่นหรือออกนอกจอ */
  function step(state, d, n, temp, extra) {
    let moved = 0;
    for (let i = 0; i < n; i++) {
      const nx = state.x + DIRS[d][0];
      const ny = state.y + DIRS[d][1];
      if (!inBounds(nx, ny)) break;
      const pk = pointKey(nx, ny);
      if (isBlocked(pk, temp, extra)) break;
      let mk = -1;
      if (d % 2) {
        mk = midKey(state.x, state.y, nx, ny);
        if (isBlocked(mk, temp, extra)) break;
      }
      temp.add(pk);
      if (mk !== -1) temp.add(mk);
      state.x = nx;
      state.y = ny;
      moved++;
      if (!onScreen(nx, ny)) { state.off = true; break; }
    }
    return moved;
  }

  /** สร้างเส้นแบบสุ่ม เลี้ยวทีละ 45 องศาแบบลายวงจรจริง */
  function randomWalk(x, y, d, maxSegments, temp, owned) {
    if (!owned && isBlocked(pointKey(x, y), temp)) return null;
    temp.add(pointKey(x, y));
    const state = { x, y, off: false };
    const pts = [[x, y]];
    const dirs = [];
    let cells = 0;
    for (let s = 0; s < maxSegments; s++) {
      const n = d % 2 ? randInt(1, 3) : randInt(2, 10);
      const moved = step(state, d, n, temp);
      if (!moved) break;
      cells += moved;
      pts.push([state.x, state.y]);
      dirs.push(d);
      if (moved < n || state.off) break;
      d = (d + (Math.random() < 0.5 ? 1 : 7)) % 8;
    }
    return { pts, dirs, cells };
  }

  /** สร้างเส้นขนานตามเส้นนำ (สำหรับกลุ่มเส้นแบบบัส) */
  function followLead(lead, sx, sy, temp, extra) {
    if (inBounds(sx, sy) === false || isBlocked(pointKey(sx, sy), temp, extra)) return null;
    temp.add(pointKey(sx, sy));
    const state = { x: sx, y: sy, off: false };
    const pts = [[sx, sy]];
    let cells = 0;
    const count = lead.dirs.length;
    for (let i = 0; i < count; i++) {
      const d = lead.dirs[i];
      const target = lead.pts[i + 1];
      let axis;
      if (i === count - 1) axis = d % 2 === 0 ? (d === 0 || d === 4 ? 0 : 1) : 0;
      else {
        const orth = d % 2 === 0 ? d : lead.dirs[i + 1];
        axis = orth === 0 || orth === 4 ? 0 : 1;
      }
      const component = DIRS[d][axis];
      const current = axis === 0 ? state.x : state.y;
      const n = (target[axis] - current) / component;
      if (!(n >= 1)) break;
      const moved = step(state, d, n, temp, extra);
      if (!moved) break;
      cells += moved;
      pts.push([state.x, state.y]);
      if (moved < n || state.off) break;
    }
    return { pts, cells };
  }

  function makeTrace(gridPts, options = {}) {
    const pts = gridPts.map(([x, y]) => [ox + x * G, oy + y * G]);
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const first = gridPts[0];
    const last = gridPts[gridPts.length - 1];
    return {
      pts,
      cum,
      len: cum[cum.length - 1],
      bus: Boolean(options.bus),
      chip: options.chip || null,
      startVia: !options.chip && onScreen(first[0], first[1]),
      endVia: onScreen(last[0], last[1])
    };
  }

  function commit(temp) { temp.forEach((k) => occupied.add(k)); }

  /* ---------- สร้างลายวงจรทั้งหมด ---------- */
  function generate() {
    occupied = new Set();
    traces = [];
    chips = [];
    const wide = W > 900;
    G = W < 640 ? 20 : 24;
    cols = Math.ceil(W / G);
    rows = Math.ceil(H / G);
    ox = (W - cols * G) / 2;
    oy = (H - rows * G) / 2;
    const area = W * H;

    // ชิป: ถ้าจอกว้างพอ วางไว้ในขอบด้านข้างนอกพื้นที่เนื้อหา จะได้ไม่ซ้อนกับตัวหนังสือ
    const contentWidth = Math.min(1180, W - (W <= 620 ? 32 : W <= 900 ? 48 : 64));
    const gutter = Math.floor((W - contentWidth) / 2 / G);
    const useGutter = gutter >= 5;
    const chipCount = useGutter ? Math.max(2, Math.min(6, Math.round(H / 200))) : Math.max(1, Math.min(3, Math.round(area / 400000)));
    for (let attempt = 0; attempt < chipCount * 14 && chips.length < chipCount; attempt++) {
      let w, h, x0;
      if (useGutter) {
        w = randInt(2, Math.max(2, Math.min(4, gutter - 3)));
        h = randInt(3, 6);
        x0 = Math.random() < 0.5 ? randInt(1, Math.max(1, gutter - w - 1)) : randInt(cols - gutter + 1, Math.max(cols - gutter + 1, cols - w - 1));
      } else {
        w = randInt(3, 6);
        h = randInt(2, 3);
        x0 = randInt(2, Math.max(2, cols - w - 2));
      }
      const y0 = randInt(3, Math.max(3, rows - h - 3));
      const x1 = x0 + w, y1 = y0 + h;
      let free = true;
      for (let x = x0 - 2; x <= x1 + 2 && free; x++) for (let y = y0 - 2; y <= y1 + 2; y++) if (occupied.has(pointKey(x, y))) { free = false; break; }
      if (!free) continue;
      for (let x = x0 - 1; x <= x1 + 1; x++) for (let y = y0 - 1; y <= y1 + 1; y++) occupied.add(pointKey(x, y));
      const quad = useGutter ? true : Math.random() < 0.45;
      const pins = [];
      for (let x = x0 + 1; x < x1; x++) { pins.push([x, y0 - 1, 6]); pins.push([x, y1 + 1, 2]); }
      if (quad) for (let y = y0 + 1; y < y1; y++) { pins.push([x0 - 1, y, 4]); pins.push([x1 + 1, y, 0]); }
      chips.push({ x0, y0, x1, y1, pins, label: pickOne(CHIP_LABELS), glow: 0 });
    }

    // กลุ่มเส้นขนาน (บัส) ที่วิ่งเข้ามาจากขอบจอ
    const busCount = Math.max(2, Math.round(area / 300000));
    for (let b = 0; b < busCount; b++) buildBus(wide);

    // เส้นที่ออกจากขาชิป
    chips.forEach((chip) => {
      chip.pins.forEach(([x, y, d]) => {
        if (Math.random() > 0.72) return;
        const temp = new Set();
        const walk = randomWalk(x, y, d, randInt(2, 6), temp, true);
        if (walk && walk.cells >= 3) { commit(temp); traces.push(makeTrace(walk.pts, { chip })); }
      });
    });

    // เส้นอิสระจากขอบจอและภายในจอ
    const attempts = Math.round((cols * rows) / (wide ? 9 : 12));
    for (let a = 0; a < attempts; a++) {
      const temp = new Set();
      let x, y, d;
      if (Math.random() < 0.45) {
        const edge = wide ? pickOne([0, 0, 1, 1, 2, 3]) : randInt(0, 3);
        if (edge === 0) { x = -1; y = randInt(1, rows - 1); d = 0; }
        else if (edge === 1) { x = cols + 1; y = randInt(1, rows - 1); d = 4; }
        else if (edge === 2) { x = randInt(1, cols - 1); y = -1; d = 2; }
        else { x = randInt(1, cols - 1); y = rows + 1; d = 6; }
      } else {
        x = randInt(1, cols - 1);
        y = randInt(1, rows - 1);
        if (wide && Math.abs(x - cols / 2) < cols * 0.22 && Math.random() < 0.75) continue;
        d = randInt(0, 3) * 2;
      }
      const walk = randomWalk(x, y, d, randInt(2, 6), temp, false);
      if (walk && walk.cells >= 4) { commit(temp); traces.push(makeTrace(walk.pts)); }
    }

    totalLength = traces.reduce((sum, trace) => sum + trace.len, 0);
  }

  function buildBus(wide) {
    const edge = wide ? pickOne([0, 1, 0, 1, 2, 3]) : randInt(0, 3);
    const lines = randInt(3, 6);
    let sx, sy, d;
    const spanY = Math.max(2, rows - lines - 2), spanX = Math.max(2, cols - lines - 2);
    if (edge === 0) { sx = -1; sy = randInt(2, spanY); d = 0; }
    else if (edge === 1) { sx = cols + 1; sy = randInt(2, spanY); d = 4; }
    else if (edge === 2) { sx = randInt(2, spanX); sy = -1; d = 2; }
    else { sx = randInt(2, spanX); sy = rows + 1; d = 6; }
    const perp = d === 0 || d === 4 ? [0, 1] : [1, 0];
    const leadTemp = new Set();
    const lead = randomWalk(sx, sy, d, randInt(3, 6), leadTemp, false);
    if (!lead || lead.cells < 8 || lead.dirs.length < 2) return;
    const union = new Set(leadTemp);
    const result = [lead.pts];
    for (let k = 1; k < lines; k++) {
      const temp = new Set();
      const line = followLead(lead, sx + perp[0] * k, sy + perp[1] * k, temp, union);
      if (!line || line.cells < 6) break;
      temp.forEach((value) => union.add(value));
      result.push(line.pts);
    }
    if (result.length < 2) return;
    commit(union);
    result.forEach((pts) => traces.push(makeTrace(pts, { bus: true })));
  }

  /* ---------- วาดชั้นภาพนิ่ง ---------- */
  function strokeTraces(ctx, alpha, width) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = rgba(colors.trace, alpha);
    ctx.lineWidth = width;
    ctx.beginPath();
    traces.forEach((trace) => {
      const progress = trace.p ?? 1;
      if (progress <= 0) return;
      if (progress >= 1) {
        trace.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        return;
      }
      // ระหว่างเปิดหน้า: วาดเส้นเพียงบางส่วนเหมือนกระแสไฟค่อย ๆ วิ่งออกไป
      const [tip, index] = pointAt(trace, trace.len * progress);
      ctx.moveTo(trace.pts[0][0], trace.pts[0][1]);
      for (let i = 1; i < index; i++) ctx.lineTo(trace.pts[i][0], trace.pts[i][1]);
      ctx.lineTo(tip[0], tip[1]);
    });
    ctx.stroke();
  }

  function drawVias(ctx, alpha, radius) {
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = rgba(colors.trace, alpha);
    ctx.fillStyle = rgba(colors.bg, 1);
    traces.forEach((trace) => {
      const ends = [];
      const progress = trace.p ?? 1;
      if (trace.startVia && progress > 0) ends.push(trace.pts[0]);
      if (trace.endVia && progress >= 1) ends.push(trace.pts[trace.pts.length - 1]);
      ends.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    });
  }

  function chipRect(chip) {
    return [ox + chip.x0 * G, oy + chip.y0 * G, (chip.x1 - chip.x0) * G, (chip.y1 - chip.y0) * G];
  }

  function drawChips(ctx) {
    const a = colors.chipAlpha;
    chips.forEach((chip) => {
      const [x, y, w, h] = chipRect(chip);
      if ((chip.p ?? 1) <= 0) return;
      ctx.globalAlpha = chip.p ?? 1;
      // ขา
      ctx.strokeStyle = rgba(colors.trace, a * 0.9);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      chip.pins.forEach(([px, py]) => {
        const cx = ox + px * G, cy = oy + py * G;
        const ex = Math.min(Math.max(cx, x), x + w), ey = Math.min(Math.max(cy, y), y + h);
        ctx.moveTo(cx, cy);
        ctx.lineTo(ex, ey);
      });
      ctx.stroke();
      ctx.fillStyle = rgba(colors.trace, a * 0.9);
      chip.pins.forEach(([px, py]) => ctx.fillRect(ox + px * G - 2, oy + py * G - 2, 4, 4));
      // ตัวชิป
      ctx.fillStyle = rgba(colors.trace, colors.light ? 0.035 : 0.03);
      ctx.strokeStyle = rgba(colors.trace, a * 1.3);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, 4); else ctx.rect(x, y, w, h);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 7, y + 7, 2, 0, Math.PI * 2);
      ctx.fillStyle = rgba(colors.trace, a * 1.4);
      ctx.fill();
      // ชื่อชิป (หมุนแนวตั้งถ้าชิปผอมสูง)
      const fontSize = Math.max(8, Math.round(G * 0.4));
      ctx.font = `600 ${fontSize}px "IBM Plex Mono", ui-monospace, monospace`;
      const vertical = h > w;
      const room = (vertical ? h : w) - 12;
      if (ctx.measureText(chip.label).width <= room) {
        ctx.save();
        ctx.translate(x + w / 2, y + h / 2);
        if (vertical) ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = rgba(colors.trace, colors.labelAlpha);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(chip.label, 0, 0.5);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    });
  }

  function makeLayer() {
    const layer = document.createElement("canvas");
    layer.width = Math.round(W * dpr);
    layer.height = Math.round(H * dpr);
    const ctx = layer.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [layer, ctx];
  }

  function paintStatic() {
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, W, H);
    strokeTraces(sctx, colors.traceAlpha, 1.15);
    drawVias(sctx, colors.viaAlpha, 2.7);
    drawChips(sctx);
    applyMask(sctx);
    sctx.save();
    sctx.globalCompositeOperation = "destination-over";
    const topGlow = sctx.createRadialGradient(W / 2, -H * 0.1, 0, W / 2, -H * 0.1, Math.max(W, H) * 0.75);
    topGlow.addColorStop(0, rgba(colors.glow, colors.light ? 0.08 : 0.1));
    topGlow.addColorStop(1, rgba(colors.glow, 0));
    sctx.fillStyle = topGlow;
    sctx.globalAlpha = intro ? Math.min(1, intro.t / 1.2) : 1;
    sctx.fillRect(0, 0, W, H);
    sctx.restore();
  }

  function drawStatic() {
    staticCanvas.width = Math.round(W * dpr);
    staticCanvas.height = Math.round(H * dpr);
    paintStatic();

    // ชั้นเส้นสว่างสำหรับแสงรอบเมาส์
    if (finePointer.matches && !reducedMotion.matches) {
      const [layer, ctx] = makeLayer();
      strokeTraces(ctx, colors.light ? 0.6 : 0.62, 1.4);
      drawVias(ctx, colors.light ? 0.7 : 0.75, 2.7);
      applyMask(ctx);
      glowLayer = layer;
      spotCanvas = spotCanvas || document.createElement("canvas");
    } else {
      glowLayer = null;
    }

    // รูปแสงเรืองสำหรับหัวสัญญาณ
    sprites = {};
    colors.pulse.forEach((rgb, index) => {
      const size = 64;
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = size;
      const ctx = sprite.getContext("2d");
      const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      gradient.addColorStop(0, rgba(rgb, colors.light ? 0.55 : 0.9));
      gradient.addColorStop(0.35, rgba(rgb, colors.light ? 0.18 : 0.3));
      gradient.addColorStop(1, rgba(rgb, 0));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      sprites[index] = sprite;
    });
  }

  /* ---------- สัญญาณที่วิ่งไปตามเส้น ---------- */
  function pointAt(trace, distance) {
    const { pts, cum } = trace;
    let i = 1;
    while (i < cum.length - 1 && cum[i] < distance) i++;
    const start = cum[i - 1], end = cum[i];
    const t = end > start ? Math.min(1, Math.max(0, (distance - start) / (end - start))) : 0;
    return [[pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t], i];
  }

  function pickTrace() {
    let r = Math.random() * totalLength;
    for (const trace of traces) { r -= trace.len; if (r <= 0) return trace; }
    return traces[traces.length - 1];
  }

  function maxPulses() {
    const base = W < 640 ? 10 : W < 1100 ? 18 : 26;
    return Math.min(base, Math.ceil(traces.length * 0.3));
  }

  function spawnPulse(delay = 0) {
    const trace = pickTrace();
    if (!trace || trace.len < G * 3) return;
    const forward = trace.chip ? Math.random() < 0.5 : Math.random() < 0.6;
    const speed = rand(70, 165);
    const colorIndex = Math.random() < 0.16 ? 1 : 0;
    const train = Math.random() < 0.22 ? randInt(2, 3) : 1;
    const tail = rand(G * 2.4, G * 5.5);
    for (let i = 0; i < train; i++) {
      pulses.push({
        trace,
        pos: -i * G * 1.1 - tail * 0.2,
        dir: forward ? 1 : -1,
        speed,
        tail: i ? tail * 0.55 : tail,
        colorIndex,
        wait: delay,
        lead: i === 0,
        size: i ? 0.7 : 1
      });
    }
  }

  function drawPulse(ctx, pulse) {
    const { trace } = pulse;
    if (pulse.pos <= 0) return;
    const headAlong = Math.min(pulse.pos, trace.len);
    const tailAlong = Math.min(trace.len, Math.max(0, pulse.pos - pulse.tail));
    if (tailAlong >= headAlong) return;
    const headD = pulse.dir > 0 ? headAlong : trace.len - headAlong;
    const tailD = pulse.dir > 0 ? tailAlong : trace.len - tailAlong;
    // เมื่อหัวสัญญาณถึงปลายเส้นแล้ว ค่อย ๆ จางหายไปพร้อมหาง
    const fade = pulse.pos > trace.len ? Math.max(0, 1 - (pulse.pos - trace.len) / pulse.tail) : 1;
    const [head, hi] = pointAt(trace, headD);
    const [tailPoint, ti] = pointAt(trace, tailD);
    const rgb = colors.pulse[pulse.colorIndex];
    const strength = maskAt(head[0]);

    ctx.globalAlpha = strength;
    ctx.beginPath();
    ctx.moveTo(tailPoint[0], tailPoint[1]);
    if (pulse.dir > 0) for (let i = ti; i < hi; i++) ctx.lineTo(trace.pts[i][0], trace.pts[i][1]);
    else for (let i = ti - 1; i >= hi; i--) ctx.lineTo(trace.pts[i][0], trace.pts[i][1]);
    ctx.lineTo(head[0], head[1]);
    const gradient = ctx.createLinearGradient(tailPoint[0], tailPoint[1], head[0], head[1]);
    gradient.addColorStop(0, rgba(rgb, 0));
    gradient.addColorStop(1, rgba(rgb, colors.light ? 0.75 : 0.9));
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1.7 * pulse.size;
    ctx.stroke();

    const glowSize = (colors.light ? 18 : 26) * pulse.size;
    ctx.globalAlpha = fade * strength;
    ctx.drawImage(sprites[pulse.colorIndex], head[0] - glowSize / 2, head[1] - glowSize / 2, glowSize, glowSize);
    ctx.beginPath();
    ctx.arc(head[0], head[1], 1.5 * pulse.size, 0, Math.PI * 2);
    ctx.fillStyle = rgba(colors.head, 0.95);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function finishPulse(pulse) {
    const { trace } = pulse;
    if (!pulse.lead) return;
    const atStart = pulse.dir < 0;
    if (atStart && trace.chip) trace.chip.glow = 1;
    if ((atStart && trace.startVia) || (!atStart && trace.endVia)) {
      const [x, y] = atStart ? trace.pts[0] : trace.pts[trace.pts.length - 1];
      flashes.push({ x, y, t: 0, colorIndex: pulse.colorIndex });
    }
  }

  /* ---------- วนรอบแอนิเมชัน ---------- */
  function frame(time) {
    if (!running) return;
    const dt = Math.min(0.05, (time - (lastTime || time)) / 1000);
    lastTime = time;
    fctx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
    fctx.clearRect(0, 0, W, H);

    // แสงรอบเมาส์
    pointer.strength += (pointer.target - pointer.strength) * Math.min(1, dt * 6);
    pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 10);
    pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 10);
    if (glowLayer && pointer.strength > 0.01 && !intro) drawSpotlight();

    fctx.globalCompositeOperation = colors.blend;

    if (intro) {
      runIntro(dt);
      fctx.globalCompositeOperation = "source-over";
      rafId = requestAnimationFrame(frame);
      return;
    }

    // ชิปที่ได้รับสัญญาณจะเรืองแสง
    chips.forEach((chip) => {
      if (chip.glow <= 0.01) return;
      const [x, y, w, h] = chipRect(chip);
      fctx.globalAlpha = maskAt(x + w / 2);
      fctx.strokeStyle = rgba(colors.glow, chip.glow * 0.7);
      fctx.lineWidth = 1.5;
      fctx.beginPath();
      if (fctx.roundRect) fctx.roundRect(x, y, w, h, 4); else fctx.rect(x, y, w, h);
      fctx.stroke();
      fctx.fillStyle = rgba(colors.glow, chip.glow * (colors.light ? 0.06 : 0.08));
      fctx.fill();
      fctx.globalAlpha = 1;
      chip.glow = Math.max(0, chip.glow - dt * 1.2);
    });

    // สัญญาณ
    for (let i = pulses.length - 1; i >= 0; i--) {
      const pulse = pulses[i];
      if (pulse.wait > 0) { pulse.wait -= dt; continue; }
      pulse.pos += pulse.speed * dt;
      drawPulse(fctx, pulse);
      if (pulse.pos - pulse.tail >= pulse.trace.len) {
        pulses.splice(i, 1);
      } else if (!pulse.done && pulse.pos >= pulse.trace.len) {
        pulse.done = true;
        finishPulse(pulse);
      }
    }
    const leads = pulses.filter((pulse) => pulse.lead).length;
    if (leads < maxPulses() && Math.random() < dt * 4) spawnPulse(rand(0, 0.6));

    // วงแสงเมื่อสัญญาณถึงปลายทาง
    for (let i = flashes.length - 1; i >= 0; i--) {
      const flash = flashes[i];
      flash.t += dt / 0.7;
      if (flash.t >= 1) { flashes.splice(i, 1); continue; }
      const rgb = colors.pulse[flash.colorIndex];
      const strength = maskAt(flash.x);
      fctx.globalAlpha = strength;
      fctx.beginPath();
      fctx.arc(flash.x, flash.y, 3 + flash.t * 11, 0, Math.PI * 2);
      fctx.strokeStyle = rgba(rgb, (1 - flash.t) * 0.7);
      fctx.lineWidth = 1.3;
      fctx.stroke();
      const size = 22 * (1 - flash.t * 0.5);
      fctx.globalAlpha = (1 - flash.t) * strength;
      fctx.drawImage(sprites[flash.colorIndex], flash.x - size / 2, flash.y - size / 2, size, size);
      fctx.globalAlpha = 1;
    }
    fctx.globalCompositeOperation = "source-over";
    rafId = requestAnimationFrame(frame);
  }

  function runIntro(dt) {
    intro.t += dt;
    chips.forEach((chip) => { chip.p = Math.max(0, Math.min(1, (intro.t - chip.delay) / 0.45)); });
    traces.forEach((trace) => {
      const raw = Math.max(0, Math.min(1, (intro.t - trace.delay) / trace.dur));
      trace.p = 1 - Math.pow(1 - raw, 2);
    });
    paintStatic();
    // ประกายไฟที่ปลายเส้นที่กำลังถูกวาด
    traces.forEach((trace) => {
      if (!(trace.p > 0 && trace.p < 1)) return;
      const [tip] = pointAt(trace, trace.len * trace.p);
      const strength = maskAt(tip[0]);
      if (strength < 0.05) return;
      fctx.globalAlpha = strength;
      fctx.drawImage(sprites[trace.bus ? 1 : 0], tip[0] - 11, tip[1] - 11, 22, 22);
      fctx.beginPath();
      fctx.arc(tip[0], tip[1], 1.4, 0, Math.PI * 2);
      fctx.fillStyle = rgba(colors.head, 0.95);
      fctx.fill();
    });
    fctx.globalAlpha = 1;
    // ชิปเรืองแสงตอนเปิดเครื่อง
    chips.forEach((chip) => { if (chip.p > 0 && chip.p < 1) chip.glow = Math.max(chip.glow, 1 - chip.p * 0.4); });
    if (intro.t >= intro.end) {
      traces.forEach((trace) => { delete trace.p; });
      chips.forEach((chip) => { delete chip.p; chip.glow = 0.8; });
      intro = null;
      drawStatic();
      const initial = Math.round(maxPulses() * 0.8);
      for (let i = 0; i < initial; i++) spawnPulse(rand(0, 1.2));
    }
  }

  let lastSpot = { x: NaN, y: NaN, s: NaN };
  function drawSpotlight() {
    const radius = 190;
    const size = Math.round(radius * 2 * dpr);
    // คำนวณแสงใหม่เฉพาะเมื่อเมาส์ขยับ ถ้าเมาส์อยู่นิ่งใช้ภาพเดิม
    const unchanged = spotCanvas.width === size && Math.abs(pointer.sx - lastSpot.x) < 0.5 && Math.abs(pointer.sy - lastSpot.y) < 0.5 && Math.abs(pointer.strength - lastSpot.s) < 0.01;
    if (unchanged) {
      fctx.drawImage(spotCanvas, pointer.sx - radius, pointer.sy - radius, radius * 2, radius * 2);
      return;
    }
    lastSpot = { x: pointer.sx, y: pointer.sy, s: pointer.strength };
    if (spotCanvas.width !== size) { spotCanvas.width = size; spotCanvas.height = size; }
    const sc = spotCanvas.getContext("2d");
    sc.globalCompositeOperation = "source-over";
    sc.clearRect(0, 0, size, size);
    const sx = (pointer.sx - radius) * dpr, sy = (pointer.sy - radius) * dpr;
    sc.drawImage(glowLayer, sx, sy, size, size, 0, 0, size, size);
    sc.globalCompositeOperation = "destination-in";
    const gradient = sc.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, `rgba(0,0,0,${pointer.strength * Math.min(1, maskAt(pointer.sx) * 1.6)})`);
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    sc.fillStyle = gradient;
    sc.fillRect(0, 0, size, size);
    fctx.drawImage(spotCanvas, pointer.sx - radius, pointer.sy - radius, radius * 2, radius * 2);
  }

  function start() {
    if (running || reducedMotion.matches || document.hidden) return;
    running = true;
    lastTime = 0;
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  /* ---------- ขนาดจอ ธีม และการตั้งค่า ---------- */
  function setup(withIntro = false) {
    const rect = host.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, W < 640 ? 1.75 : 2);
    // ชั้นแสงวิ่งเป็นแสงฟุ้ง ใช้ความละเอียดต่ำลงได้เพื่อให้ลื่นขึ้น
    fxDpr = Math.min(dpr, 1.25);
    fxCanvas.width = Math.round(W * fxDpr);
    fxCanvas.height = Math.round(H * fxDpr);
    const narrow = W <= 620;
    maskPlateau = narrow ? 0.45 : 0.3;
    maskEdge = narrow ? 0.3 : 0.26;
    maskGlobal = narrow ? 0.8 : 1;
    colors = readColors();
    generate();
    pulses = [];
    flashes = [];
    intro = null;
    if (withIntro && !reducedMotion.matches) {
      // เส้นที่เริ่มใกล้ขอบจอจะถูกวาดก่อน แล้วไล่เข้าหากลางจอ
      const reach = Math.min(W, H) / 2;
      traces.forEach((trace) => {
        const [x, y] = trace.pts[0];
        const edge = Math.max(0, Math.min(x, W - x, y, H - y)) / reach;
        trace.delay = (trace.chip ? 0.5 : Math.min(1, edge) * 0.7) + rand(0, 0.3);
        trace.dur = Math.max(0.35, Math.min(1.1, trace.len / 650));
        trace.p = 0;
      });
      chips.forEach((chip) => { chip.delay = rand(0.05, 0.4); chip.p = 0; });
      intro = { t: 0, end: traces.reduce((max, trace) => Math.max(max, trace.delay + trace.dur), 1) + 0.15 };
    }
    drawStatic();
    if (!intro) {
      const initial = Math.round(maxPulses() * 0.6);
      for (let i = 0; i < initial; i++) spawnPulse(rand(0, 2.5));
    }
  }

  let lastSize = [0, 0];
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const rect = host.getBoundingClientRect();
      // ไม่สร้างลายใหม่เมื่อแค่แถบที่อยู่ของเบราว์เซอร์มือถือหดหรือขยาย
      if (Math.abs(rect.width - lastSize[0]) < 2 && Math.abs(rect.height - lastSize[1]) < 160) return;
      lastSize = [rect.width, rect.height];
      setup();
    }, 180);
  });

  new MutationObserver(() => {
    colors = readColors();
    lastSpot = { x: NaN, y: NaN, s: NaN };
    drawStatic();
  }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  const onMotionChange = () => { if (reducedMotion.matches) { stop(); fctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height); } else start(); };
  if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", onMotionChange);

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (pointer.target === 0) { pointer.sx = pointer.x; pointer.sy = pointer.y; }
    pointer.target = 1;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { pointer.target = 0; });
  window.addEventListener("blur", () => { pointer.target = 0; });

  const init = () => {
    const rect = host.getBoundingClientRect();
    lastSize = [rect.width, rect.height];
    setup(true);
    start();
  };
  init();
  // วาดชื่อบนชิปใหม่เมื่อโหลดฟอนต์เสร็จ
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => drawStatic());
})();
