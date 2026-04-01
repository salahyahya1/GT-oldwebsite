/// <reference lib="webworker" />
export {};  // makes this file an ES module — prevents global-scope conflicts with other worker files

// ── Helpers ───────────────────────────────────────────────────────────────────
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
/** Floor front-edge x where line from (vpFloorX,vpFloorY) through (xBack,by2) hits y=H */
function floorFrontX(xBack: number): number {
  const dy = by2 - vpFloorY;
  if (Math.abs(dy) < 1e-6) return xBack;
  return vpFloorX + (H - vpFloorY) / dy * (xBack - vpFloorX);
}
/** Ceiling x where line from (vpCeilX,vpCeilY) through (xBack,by1) hits y=yTarget */
function ceilingXatY(xBack: number, yTarget: number): number {
  const dy = by1 - vpCeilY;
  if (Math.abs(dy) < 1e-6) return xBack;
  return vpCeilX + (yTarget - vpCeilY) / dy * (xBack - vpCeilX);
}
/** Ceiling front-edge x (shorthand for y=ceilY) */
function ceilingFrontX(xBack: number): number { return ceilingXatY(xBack, ceilY); }
function dist(x1: number, y1: number, x2: number, y2: number) { return Math.hypot(x2 - x1, y2 - y1); }
function rnd(min: number, max: number) { return min + Math.random() * (max - min); }
function pick(arr: number[], idx: number, fallback: number) {
  return arr.length > 0 ? arr[idx % arr.length] : fallback;
}
function parseHex(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  if (h.length !== 6) return [255, 140, 0];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

// ── Face constants ─────────────────────────────────────────────────────────────
const FLOOR = 0, CEIL = 1, LEFT = 2, RIGHT = 3, BACK = 4;

// ── Types ─────────────────────────────────────────────────────────────────────
interface Seg { x1: number; y1: number; x2: number; y2: number; len: number; face: number; }
interface TracerInst {
  x1: number; y1: number; x2: number; y2: number; len: number;
  rawPos: number; headPx: number;
  speed: number; delay: number; direction: number; tailLen: number; alpha: number;
}
interface Cfg {
  minorPerMajor: number;
  cols: number; rows: number; backRatio: number; vpXRatio: number; vpYRatio: number;
  floorCols: number; floorDepth: number; ceilCols: number; ceilDepth: number;
  leftRows: number; leftDepth: number; rightRows: number; rightDepth: number;
  leftCols: number; rightCols: number;
  showFloor: boolean; showCeil: boolean; showLeft: boolean; showRight: boolean; showBack: boolean;
  depthDivs: number;
  thinLineWidth: number; majorLineWidth: number; thinOpacity: number; majorOpacity: number;
  backgroundColor: string; lineColor: string;
  glowBlur: number; vignetteStrength: number;
  crossEnabled: boolean; crossEveryX: number; crossEveryY: number;
  crossSize: number; crossLineWidth: number; crossOpacity: number;
  crossColFrom: number; crossColTo: number; crossRowFrom: number; crossRowTo: number;
  tracerEnabled: boolean; tracerSpeed: number; tracerThickness: number;
  tracerGlowBlur: number; tracerOpacity: number; tracerTailLength: number;
  tracersPerLine: number; tracerRandomize: boolean;
  tracerMinSpeed: number; tracerMaxSpeed: number;
  tracerMinTailRatio: number; tracerMaxTailRatio: number;
  tracerFullLine: boolean; tracerDelays: number[];
  maxDpr: number;
}

// ── Module state ──────────────────────────────────────────────────────────────
let canvas!: OffscreenCanvas;
let ctx!: OffscreenCanvasRenderingContext2D;
let W = 0, H = 0, dpr = 1;
let bx1 = 0, bx2 = 0, by1 = 0, by2 = 0, _rows = 4;
let bh = 0;  // back wall height — used to constrain floor/ceiling depth for proper 90° box
let _FC = 8, _FR = 10, _CC = 8, _CR = 10, _LC = 4, _LR = 10, _RC = 4, _RR = 10;
// Floor/ceiling front edge (when depth is constrained to bh for proper box geometry)
let floorX1 = 0, floorX2 = 0, floorY = 0;  // floor front edge
let ceilX1 = 0, ceilX2 = 0, ceilY = 0;    // ceiling front edge
let _floorH = 1, _ceilH = 1;              // actual floor/ceiling depth (used in segments)
let vpFloorX = 0, vpFloorY = 0;           // floor vanishing point — all floor lines converge here for 90°
let vpCeilX = 0, vpCeilY = 0;             // ceiling vanishing point — symmetric to floor for proper box
let lcR = 255, lcG = 140, lcB = 0;
let globalTime = 0, lastTime = 0, accumulator = 0;
const FRAME_DT = 1 / 20;  // 20 FPS target
// Two independent pause sources: intersection (scrolled off) and visibility (tab hidden).
// Loop stops if EITHER is active; resumes only when BOTH are clear.
let pausedByIntersection = false;
let pausedByVisibility   = false;
let rafId = 0;
function isRunning() { return !pausedByIntersection && !pausedByVisibility; }
let staticCanvas: OffscreenCanvas | null = null;
let staticDirty = true;
let vignetteGrad: CanvasGradient | null = null;
let allSegs: Seg[] = [];
let tracerGroups: TracerInst[][] = [];

// Camera state — driven by scroll via lightweight 'camera' messages from main thread.
let camZoom = 3.0, camPanX = 0, camPanY = 0;

// RAF compat: available in workers with OffscreenCanvas (Chrome/Firefox), falls back to setTimeout
const workerRaf = (typeof requestAnimationFrame !== 'undefined')
  ? (cb: FrameRequestCallback) => requestAnimationFrame(cb)
  : (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 16) as unknown as number;
const workerCaf = (typeof cancelAnimationFrame !== 'undefined')
  ? (id: number) => cancelAnimationFrame(id)
  : (id: number) => clearTimeout(id);

let cfg: Cfg = {
  minorPerMajor: 3,
  cols: 8, rows: 0, backRatio: 0.4, vpXRatio: 0.5, vpYRatio: 0.5,
  floorCols: 0, floorDepth: 0, ceilCols: 0, ceilDepth: 0,
  leftRows: 0, leftDepth: 0, rightRows: 0, rightDepth: 0,
  leftCols: 0, rightCols: 0,
  showFloor: true, showCeil: true, showLeft: true, showRight: true, showBack: true,
  depthDivs: 10,
  thinLineWidth: 0.5, majorLineWidth: 1.2, thinOpacity: 0.25, majorOpacity: 0.9,
  backgroundColor: '#0a0a0a', lineColor: '#ff8c00',
  glowBlur: 8, vignetteStrength: 0.65,
  crossEnabled: true, crossEveryX: 1, crossEveryY: 1,
  crossSize: 14, crossLineWidth: 1.5, crossOpacity: 0.8,
  crossColFrom: 0, crossColTo: -1, crossRowFrom: 0, crossRowTo: -1,
  tracerEnabled: true, tracerSpeed: 220, tracerThickness: 2.0,
  tracerGlowBlur: 18, tracerOpacity: 1.0, tracerTailLength: 150,
  tracersPerLine: 2, tracerRandomize: true,
  tracerMinSpeed: 100, tracerMaxSpeed: 320,
  tracerMinTailRatio: 0.2, tracerMaxTailRatio: 0.9,
  tracerFullLine: false, tracerDelays: [],
  maxDpr: 1,
};

// ── Message handler ───────────────────────────────────────────────────────────
self.onmessage = (e: MessageEvent) => {
  switch (e.data.type) {
    case 'init':
      canvas = e.data.canvas as OffscreenCanvas;
      ctx    = canvas.getContext('2d') as OffscreenCanvasRenderingContext2D;
      cfg    = { ...cfg, ...e.data.config };
      applyConfig();
      handleResize(e.data.W, e.data.H, e.data.dpr);
      initTracers();
      startLoop();
      break;
    case 'resize':
      handleResize(e.data.W, e.data.H, e.data.dpr);
      initTracers();
      break;
    case 'config':
      cfg = { ...cfg, ...e.data.config };
      applyConfig();
      staticDirty  = true;
      vignetteGrad = null;
      initTracers();
      break;
    // 'pause'/'resume' — sent by IntersectionObserver (component scrolled off/on screen)
    case 'pause':
      pausedByIntersection = true;
      workerCaf(rafId); rafId = 0;
      break;
    case 'resume':
      pausedByIntersection = false;
      if (isRunning() && !rafId) startLoop();
      break;
    // 'camera' — lightweight per-frame update from GSAP ScrollTrigger.
    case 'camera': {
      camZoom = Math.max(0.1, e.data.zoom ?? 1);
      camPanX = e.data.panX ?? 0;
      camPanY = e.data.panY ?? 0;
      if (cfg.rows === 0 && W > 0) {
        const cs = cfg.cols > 0 ? (W * cfg.backRatio) / cfg.cols : W * cfg.backRatio;
        const newRows = Math.max(1, Math.round((H * camZoom) / cs) - 4);
        if (newRows !== _rows) {
          _rows = newRows;
          const vpX = W * cfg.vpXRatio, vpY = H * cfg.vpYRatio;
          const bw = Math.max(1, W * cfg.backRatio);
          const bhNew = _rows * cs;
          bx1 = vpX - bw / 2; bx2 = vpX + bw / 2;
          by1 = vpY - bhNew / 2; by2 = vpY + bhNew / 2;
          updateFaceCounts();
          staticDirty = true;
          staticCanvas = null;
          initTracers();
        }
      }
      break;
    }
    // 'hide'/'show' — sent by document.visibilitychange (browser tab hidden/visible)
    case 'hide':
      pausedByVisibility = true;
      workerCaf(rafId); rafId = 0;
      break;
    case 'show':
      pausedByVisibility = false;
      if (isRunning() && !rafId) startLoop();
      break;
  }
};


function applyConfig(): void {
  [lcR, lcG, lcB] = parseHex(cfg.lineColor);
}

// ── Geometry ──────────────────────────────────────────────────────────────────
function handleResize(newW: number, newH: number, newDpr: number): void {
  W = Math.max(1, newW); H = Math.max(1, newH); 
  // Cap DPR for background use: 1× is indistinguishable behind content and saves 4× memory/GPU fill.
  dpr = Math.min(newDpr, cfg.maxDpr > 0 ? cfg.maxDpr : newDpr);
  const vpX = W * cfg.vpXRatio;
  const vpY = H * cfg.vpYRatio;
  const bw  = Math.max(1, W * cfg.backRatio);
  const cs  = cfg.cols > 0 ? bw / cfg.cols : bw;
    // When rows=0: auto-calculate from height so back wall scales with viewport (proper cuboid at any size).
  // _rows     = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round(H / cs) - 4); 
  // for (let i = 5; i <= 0; i = i - 0.1) {
  //   _rows = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round(H / cs) - i);
  //   console.log(_rows);
  //   console.log(i);
  // }
  // _rows     = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round(H * cfg.backRatio / cs*1.6));
  // _rows     = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round((H * camZoom) / cs) - 0.1);
    // Back wall ≈ 60 % of viewport height so floor + ceiling remain visible (proper box).
    // _rows = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round(H * 0.99 / cs)-0.15);
    // _rows = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round(H / cs) - 0.4);
    _rows = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round(H * cfg.backRatio / cs*1.4922)-0.105);
  //  _rows = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round(H * 0.99 / cs)-0);
  //  _rows = cfg.rows > 0 ? cfg.rows : Math.max(1, Math.round(H * 0.99 / cs)-99);

    const bh  = _rows * cs;
  bx1 = vpX - bw / 2; bx2 = vpX + bw / 2;
  by1 = vpY - bh / 2; by2 = vpY + bh / 2;
  updateFaceCounts();
  canvas.width  = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  vignetteGrad = null;
  staticDirty  = true;
  staticCanvas = null; // recreate at new size
}

function updateFaceCounts(): void {
  const bwPx = Math.max(1, W * cfg.backRatio);
  const cs   = bwPx / Math.max(1, cfg.cols);
  bh        = by2 - by1;  // back wall height

  const FC = cfg.floorCols > 0 ? cfg.floorCols : Math.ceil(W / cs);
  const CC = cfg.ceilCols  > 0 ? cfg.ceilCols  : Math.ceil(W / cs);
  const LC = cfg.leftRows  > 0 ? cfg.leftRows  : _rows;
  const RC = cfg.rightRows > 0 ? cfg.rightRows : _rows;

  // Floor: extend to full screen (0,H)-(W,H) so it "closes" properly at viewer's feet.
  // Ceiling: constrain to bh so it keeps 90° with walls when canvas is tall.
  _floorH = Math.max(1, H - by2);  // full depth — floor closes at screen bottom
  _ceilH  = Math.max(1, Math.min(by1, bh));
  const floorH = _floorH;
  const ceilH  = _ceilH;
  const leftW  = Math.max(1, bx1);
  const rightW = Math.max(1, W - bx2);

  // Floor front edge: full screen (0,H) to (W,H) — proper closure
  floorX1 = 0;
  floorX2 = W;
  floorY  = H;

  // Single vanishing point (1-point room): floor + ceiling depth lines share it → corners read as a real box.
  // Intersection of (bx1,by2)→(0,H) and (bx2,by2)→(W,H).
  const tFloor = (bx1 - bx2) / (W + bx1 - bx2);
  vpFloorX = bx1 * (1 - tFloor);
  vpFloorY = by2 + tFloor * (H - by2);
  vpCeilX  = vpFloorX;
  vpCeilY  = vpFloorY;

  // Ceiling front edge (y known before VP projection).
  ceilY  = by1 - ceilH;
  ceilX1 = ceilingFrontX(bx1);
  ceilX2 = ceilingFrontX(bx2);

  _FC = FC;  _FR = cfg.floorDepth > 0 ? cfg.floorDepth : Math.ceil(floorH / cs);
  _CC = CC;  _CR = cfg.ceilDepth  > 0 ? cfg.ceilDepth  : Math.ceil(ceilH  / cs);

  // Left/right depth rings: for SQUARE cells the depth-ring spacing at the
  // screen edge must match the row spacing there (= H / LC).
  // LR = ceil(faceWidth / rowSpacing).  leftCols/rightCols override when > 0.
  const lManual = cfg.leftCols  > 0 ? cfg.leftCols  : cfg.leftDepth;
  const rManual = cfg.rightCols > 0 ? cfg.rightCols : cfg.rightDepth;
  const lRowSp  = H / Math.max(1, LC);
  const rRowSp  = H / Math.max(1, RC);
  _LC = LC;  _LR = lManual > 0 ? lManual : Math.max(1, Math.ceil(leftW  / lRowSp));
  _RC = RC;  _RR = rManual > 0 ? rManual : Math.max(1, Math.ceil(rightW / rRowSp));
}

// ── Segments + tracer init ────────────────────────────────────────────────────
function buildAllSegments(): void {
  updateFaceCounts();
  allSegs = [];
  const add = (x1: number, y1: number, x2: number, y2: number, face: number) =>
    allSegs.push({ x1, y1, x2, y2, len: dist(x1, y1, x2, y2), face });

  const sf = cfg.showFloor, sc = cfg.showCeil, sl = cfg.showLeft, sr = cfg.showRight, sb = cfg.showBack;
  const [FC, FR, CC, CR, LC, LR, RC, RR] = [_FC, _FR, _CC, _CR, _LC, _LR, _RC, _RR];

  // cs = back-wall cell size — same ruler used in drawing so tracers follow
  // the cs-based grid lines exactly.
  const cs = (bx2 - bx1) / Math.max(1, cfg.cols);
  const fH = _floorH;
  const cH = _ceilH;
  const lW = Math.max(1, bx1);
  const rW = Math.max(1, W  - bx2);

  // Fan-out (column/row) segments — floor/ceiling lines pass through vanishing point for 90° angles
  if (sf) for (let i = 0; i <= FC; i++) { const s = i/FC; const xB = lerp(bx1,bx2,s); add(floorFrontX(xB),floorY, xB,by2, FLOOR); }
  if (sc) for (let i = 0; i <= CC; i++) { const s = i/CC; const xB = lerp(bx1,bx2,s); add(ceilingFrontX(xB),ceilY, xB,by1, CEIL);  }
  if (sl) for (let i = 0; i <= LC; i++) { const s = i/LC; add(0,lerp(0,H,s),          bx1,lerp(by1,by2,s),         LEFT);  }
  if (sr) for (let i = 0; i <= RC; i++) { const s = i/RC; add(W,lerp(0,H,s),          bx2,lerp(by1,by2,s),         RIGHT); }

  // Depth-ring segments: floor/ceiling use front edges
  if (sf) for (let d = 1; d <= FR; d++) { const t = d*cs/fH; add(lerp(bx1,floorX1,t),lerp(by2,floorY,t),lerp(bx2,floorX2,t),lerp(by2,floorY,t),FLOOR); }
  if (sc) for (let d = 1; d <= CR; d++) { const t = d*cs/cH; const cy = lerp(by1,ceilY,t); add(ceilingXatY(bx1,cy),cy,ceilingXatY(bx2,cy),cy,CEIL);  }
  if (sl) for (let d = 1; d <= LR; d++) { const t = d/LR;    add(lerp(bx1,0,t),lerp(by1,0,t),lerp(bx1,0,t),lerp(by2,H,t),LEFT);  }
  if (sr) for (let d = 1; d <= RR; d++) { const t = d/RR;    add(lerp(bx2,W,t),lerp(by1,0,t),lerp(bx2,W,t),lerp(by2,H,t),RIGHT); }
  if (sb) {
    for (let c = 0; c <= cfg.cols; c++) { const x=lerp(bx1,bx2,c/cfg.cols); add(x,by1,x,by2,BACK); }
    for (let r = 0; r <= _rows;    r++) { const y=lerp(by1,by2,r/_rows);     add(bx1,y,bx2,y,BACK); }
  }
}

function initTracers(): void {
  buildAllSegments();
  tracerGroups = allSegs.map((_, i) => spawnGroup(i));
}

function spawnGroup(idx: number): TracerInst[] {
  const seg = allSegs[idx];
  if (!seg || seg.len < 2) return [];
  return Array.from({ length: cfg.tracersPerLine }, (_, k) => {
    let speed: number, delay: number, direction: number, tailLen: number, alpha: number;
    if (cfg.tracerRandomize) {
      speed     = rnd(cfg.tracerMinSpeed, cfg.tracerMaxSpeed);
      direction = Math.random() < 0.5 ? 1 : -1;
      delay     = pick(cfg.tracerDelays, idx, 0) + (k === 0 ? 0 : rnd(0.3, 5.0));
      alpha     = rnd(0.45, 1.0);
      tailLen   = cfg.tracerFullLine ? seg.len : seg.len * rnd(cfg.tracerMinTailRatio, cfg.tracerMaxTailRatio);
    } else {
      speed     = cfg.tracerSpeed;
      delay     = pick(cfg.tracerDelays, idx, 0);
      direction = 1;
      alpha     = 1.0;
      tailLen   = cfg.tracerFullLine ? seg.len : Math.min(cfg.tracerTailLength, seg.len);
    }
    return { x1: seg.x1, y1: seg.y1, x2: seg.x2, y2: seg.y2, len: seg.len,
             rawPos: 0, headPx: direction === 1 ? -tailLen : seg.len + tailLen,
             speed, delay, direction, tailLen, alpha };
  });
}

// ── RAF loop ──────────────────────────────────────────────────────────────────
function startLoop(): void {
  lastTime = 0; accumulator = 0;
  rafId = workerRaf(loop);
}

function loop(time: number): void {
  if (!isRunning()) return;
  rafId = workerRaf(loop);
  const wallDt = lastTime > 0 ? Math.min((time - lastTime) / 1000, 0.1) : 0;
  lastTime = time;
  accumulator += wallDt;

  // Tracers tick at fixed FRAME_DT for deterministic animation, but
  // we ALWAYS redraw every RAF so camera zoom tracks scroll at 60 fps.
  let simDt = 0;
  if (accumulator >= FRAME_DT) {
    simDt = FRAME_DT;
    accumulator -= FRAME_DT;
    if (accumulator > FRAME_DT) accumulator = 0;
  }
  draw(simDt);
}

// ── Update ────────────────────────────────────────────────────────────────────
function update(dt: number): void {
  globalTime += dt;
  for (const group of tracerGroups) {
    for (const s of group) {
      const active = globalTime - s.delay;
      if (active <= 0) continue;
      const cycle = s.len + 2 * s.tailLen;
      s.rawPos = (active * s.speed) % cycle;
      s.headPx = s.direction === 1 ? s.rawPos - s.tailLen : (s.len + s.tailLen) - s.rawPos;
    }
  }
}

// ── Static layer ──────────────────────────────────────────────────────────────
function buildStaticLayer(): void {
  if (!staticCanvas) staticCanvas = new OffscreenCanvas(canvas.width, canvas.height);
  else { staticCanvas.width = canvas.width; staticCanvas.height = canvas.height; }
  const c = staticCanvas.getContext('2d') as OffscreenCanvasRenderingContext2D;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawStaticContent(c);
  staticDirty = false;
}

function drawStaticContent(c: OffscreenCanvasRenderingContext2D): void {
  const bw = bx2 - bx1, bh = by2 - by1;
  const sf = cfg.showFloor, sc2 = cfg.showCeil, sl = cfg.showLeft, sr = cfg.showRight, sb = cfg.showBack;
  const [FC, FR, CC, CR, LC, LR, RC, RR] = [_FC, _FR, _CC, _CR, _LC, _LR, _RC, _RR];
  const mpm = Math.max(1, cfg.minorPerMajor);

  // cs = back-wall cell size; used as the ruler for ALL depth rings so that
  // cells are cs-wide starting from the back wall.  The last partial cell at
  // the screen edge is naturally cropped — same behaviour as the flat grid.
  const cs   = bw / Math.max(1, cfg.cols);
  const fH   = _floorH;   // floor depth (constrained for 90° box)
  const cH   = _ceilH;    // ceiling depth
  const lW   = Math.max(1, bx1);         // left face width
  const rW   = Math.max(1, W  - bx2);    // right face width

  c.fillStyle = cfg.backgroundColor;
  c.fillRect(0, 0, W, H);

  // ── Helper: depth-ring t-value for step d at minor sub-division ──
  // dRingT(d, mTotal, faceDepth):  t = d * (cs/mpm) / faceDepth
  // • major rings:  d = k*mpm  →  t = k*cs/faceDepth
  // • minor rings:  non-multiples of mpm between major rings
  // Canvas clips any ring where t >= 1 (off-screen) — no explicit guard needed.

  // ── 1) Minor thin grid lines (subdivisions between major cells) ──
  if (mpm > 1) {
    c.save();
    c.strokeStyle = cfg.lineColor; c.lineWidth = cfg.thinLineWidth; c.globalAlpha = cfg.thinOpacity;
    if (cfg.glowBlur > 0) { c.shadowColor = cfg.lineColor; c.shadowBlur = cfg.glowBlur * 0.15; }
    c.beginPath();
    if (sf) {
      for (let i = 1; i < FC * mpm; i++) { if (i % mpm === 0) continue; const s = i/(FC*mpm); const xB = lerp(bx1,bx2,s); c.moveTo(floorFrontX(xB),floorY); c.lineTo(xB,by2); }
      for (let d = 1; d < FR * mpm; d++) { if (d % mpm === 0) continue; const t = d*(cs/mpm)/fH; c.moveTo(lerp(bx1,floorX1,t),lerp(by2,floorY,t)); c.lineTo(lerp(bx2,floorX2,t),lerp(by2,floorY,t)); }
    }
    if (sc2) {
      for (let i = 1; i < CC * mpm; i++) { if (i % mpm === 0) continue; const s = i/(CC*mpm); const xB = lerp(bx1,bx2,s); c.moveTo(ceilingFrontX(xB),ceilY); c.lineTo(xB,by1); }
      for (let d = 1; d < CR * mpm; d++) { if (d % mpm === 0) continue; const t = d*(cs/mpm)/cH; const cy = lerp(by1,ceilY,t); c.moveTo(ceilingXatY(bx1,cy),cy); c.lineTo(ceilingXatY(bx2,cy),cy); }
    }
    if (sl) {
      for (let i = 1; i < LC * mpm; i++) { if (i % mpm === 0) continue; const s = i/(LC*mpm); c.moveTo(0,lerp(0,H,s)); c.lineTo(bx1,lerp(by1,by2,s)); }
      for (let d = 1; d < LR * mpm; d++) { if (d % mpm === 0) continue; const t = d/(LR*mpm); c.moveTo(lerp(bx1,0,t),lerp(by1,0,t)); c.lineTo(lerp(bx1,0,t),lerp(by2,H,t)); }
    }
    if (sr) {
      for (let i = 1; i < RC * mpm; i++) { if (i % mpm === 0) continue; const s = i/(RC*mpm); c.moveTo(W,lerp(0,H,s)); c.lineTo(bx2,lerp(by1,by2,s)); }
      for (let d = 1; d < RR * mpm; d++) { if (d % mpm === 0) continue; const t = d/(RR*mpm); c.moveTo(lerp(bx2,W,t),lerp(by1,0,t)); c.lineTo(lerp(bx2,W,t),lerp(by2,H,t)); }
    }
    if (sb) {
      for (let col = 1; col < cfg.cols * mpm; col++) { if (col % mpm === 0) continue; const x = lerp(bx1,bx2,col/(cfg.cols*mpm)); c.moveTo(x,by1); c.lineTo(x,by2); }
      for (let row = 1; row < _rows  * mpm; row++)   { if (row % mpm === 0) continue; const y = lerp(by1,by2,row/(_rows *mpm)); c.moveTo(bx1,y); c.lineTo(bx2,y); }
    }
    c.stroke();
    c.restore();
  }

  // ── 2) Major grid lines + frame edges ──
  // Floor/ceiling depth rings: cs-based (t = d*cs/faceDepth).
  // Left/right depth rings: uniform (t = d/LR) so cells match row spacing → squares.
  c.save();
  c.strokeStyle = cfg.lineColor; c.lineWidth = cfg.majorLineWidth; c.globalAlpha = cfg.majorOpacity;
  if (cfg.glowBlur > 0) { c.shadowColor = cfg.lineColor; c.shadowBlur = cfg.glowBlur; }
  c.beginPath();
  if (sf) {
    for (let i = 1; i < FC; i++) { const s = i/FC; const xB = lerp(bx1,bx2,s); c.moveTo(floorFrontX(xB),floorY); c.lineTo(xB,by2); }
    for (let d = 1; d <= FR; d++) { const t = d*cs/fH; c.moveTo(lerp(bx1,floorX1,t),lerp(by2,floorY,t)); c.lineTo(lerp(bx2,floorX2,t),lerp(by2,floorY,t)); }
  }
  if (sc2) {
    for (let i = 1; i < CC; i++) { const s = i/CC; const xB = lerp(bx1,bx2,s); c.moveTo(ceilingFrontX(xB),ceilY); c.lineTo(xB,by1); }
    for (let d = 1; d <= CR; d++) { const t = d*cs/cH; const cy = lerp(by1,ceilY,t); c.moveTo(ceilingXatY(bx1,cy),cy); c.lineTo(ceilingXatY(bx2,cy),cy); }
  }
  if (sl) {
    for (let i = 1; i < LC; i++) { const s = i/LC; c.moveTo(0,lerp(0,H,s)); c.lineTo(bx1,lerp(by1,by2,s)); }
    for (let d = 1; d <= LR; d++) { const t = d/LR; c.moveTo(lerp(bx1,0,t),lerp(by1,0,t)); c.lineTo(lerp(bx1,0,t),lerp(by2,H,t)); }
  }
  if (sr) {
    for (let i = 1; i < RC; i++) { const s = i/RC; c.moveTo(W,lerp(0,H,s)); c.lineTo(bx2,lerp(by1,by2,s)); }
    for (let d = 1; d <= RR; d++) { const t = d/RR; c.moveTo(lerp(bx2,W,t),lerp(by1,0,t)); c.lineTo(lerp(bx2,W,t),lerp(by2,H,t)); }
  }
  if (sb) {
    for (let col = 1; col < cfg.cols; col++) { const x = lerp(bx1,bx2,col/cfg.cols); c.moveTo(x,by1); c.lineTo(x,by2); }
    for (let row = 1; row < _rows; row++)     { const y = lerp(by1,by2,row/_rows);     c.moveTo(bx1,y); c.lineTo(bx2,y); }
  }
  // Frame outer edges + diagonals (floor/ceiling use front edges for proper 90° box)
  if (sf)       { c.moveTo(floorX1,floorY); c.lineTo(floorX2,floorY); }
  if (sc2)      { c.moveTo(ceilX1,ceilY);   c.lineTo(ceilX2,ceilY); }
  if (sl)       { c.moveTo(0,0);  c.lineTo(0,H); }
  if (sr)       { c.moveTo(W,0); c.lineTo(W,H); }
  if (sb)       c.rect(bx1, by1, bw, bh);
  if (sc2||sl)  { c.moveTo(bx1,by1); c.lineTo(ceilX1,ceilY); }
  if (sc2||sr)  { c.moveTo(bx2,by1); c.lineTo(ceilX2,ceilY); }
  if (sf||sl)   { c.moveTo(bx1,by2); c.lineTo(floorX1,floorY); }
  if (sf||sr)   { c.moveTo(bx2,by2); c.lineTo(floorX2,floorY); }
  c.stroke();
  c.restore();

  // ── 3) Crosses (clipped to back wall, with column/row range) ──
  if (cfg.crossEnabled && sb) {
    c.save();
    c.beginPath(); c.rect(bx1, by1, bw, bh); c.clip();
    drawCrosses(c);
    c.restore();
  }
}

// ── Main draw ─────────────────────────────────────────────────────────────────
function draw(dt: number): void {
  if (staticDirty) buildStaticLayer();

  // Reset to clean DPR base every frame.
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  // ── Camera world ──────────────────────────────────────────────────────────
  // camZoom / camPanX / camPanY are set by 'camera' messages from GSAP.
  // Everything inside save/restore moves with the camera; vignette stays
  // screen-space (drawn after restore).
  ctx.save();
  if (camZoom !== 1 || camPanX !== 0 || camPanY !== 0) {
    ctx.translate(W / 2, H / 2);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-W / 2 + camPanX, -H / 2 + camPanY);
  }

  ctx.drawImage(staticCanvas!, 0, 0, W, H);

  if (cfg.tracerEnabled) {
    update(dt);

    const byFace: TracerInst[][] = [[], [], [], [], []];
    for (let i = 0; i < allSegs.length; i++) {
      for (const inst of tracerGroups[i]) {
        if (globalTime >= inst.delay) byFace[allSegs[i].face].push(inst);
      }
    }

    for (let face = 0; face < 5; face++) {
      if (!byFace[face].length) continue;
      ctx.save(); clipFace(face); for (const s of byFace[face]) drawTracerBody(s); ctx.restore();
    }

    const gPasses = cfg.tracerGlowBlur > 0
      ? [[cfg.tracerThickness * 4, 0.18], [cfg.tracerThickness, 1.0]]
      : [[cfg.tracerThickness, 1.0]];

    for (const [gw, ga] of gPasses) {
      ctx.save();
      ctx.strokeStyle = cfg.lineColor; ctx.lineWidth = gw as number; ctx.lineCap = 'round';
      for (let face = 0; face < 5; face++) {
        if (!byFace[face].length) continue;
        ctx.save(); clipFace(face); for (const s of byFace[face]) drawTracerHead(s, ga as number); ctx.restore();
      }
      ctx.restore();
    }
  }

  ctx.restore(); // ← end camera world

  // Vignette is screen-space: always full-viewport, never scaled by camera.
  drawVignette();
}

// ── Clip face ─────────────────────────────────────────────────────────────────
function clipFace(face: number): void {
  ctx.beginPath();
  switch (face) {
    case FLOOR: ctx.moveTo(floorX1,floorY); ctx.lineTo(bx1,by2); ctx.lineTo(bx2,by2); ctx.lineTo(floorX2,floorY); break;
    case CEIL:  ctx.moveTo(ceilX1,ceilY);  ctx.lineTo(ceilX2,ceilY); ctx.lineTo(bx2,by1); ctx.lineTo(bx1,by1); break;
    case LEFT:  ctx.moveTo(0,0);   ctx.lineTo(bx1,by1); ctx.lineTo(bx1,by2); ctx.lineTo(0,H);   break;
    case RIGHT: ctx.moveTo(W,0);   ctx.lineTo(W,H);     ctx.lineTo(bx2,by2); ctx.lineTo(bx2,by1);break;
    case BACK:  ctx.rect(bx1, by1, bx2 - bx1, by2 - by1); break;
  }
  ctx.closePath(); ctx.clip();
}

// ── Crosses ───────────────────────────────────────────────────────────────────
function drawCrosses(c: OffscreenCanvasRenderingContext2D): void {
  c.save();
  c.strokeStyle = cfg.lineColor; c.lineWidth = cfg.crossLineWidth;
  c.globalAlpha = cfg.crossOpacity; c.shadowBlur = 0; c.lineCap = 'round';
  const half = cfg.crossSize / 2;

  // Resolve an index that may be positive (literal) or negative (Python-style
  // from end).  -1 = last intersection, -2 = second-to-last, etc.
  const resolveIdx = (val: number, max: number) =>
    val >= 0 ? Math.min(val, max) : Math.max(0, max + 1 + val);

  const cFrom = resolveIdx(cfg.crossColFrom ?? 0,  cfg.cols);
  const cTo   = resolveIdx(cfg.crossColTo   ?? -1, cfg.cols);
  const rFrom = resolveIdx(cfg.crossRowFrom ?? 0,  _rows);
  const rTo   = resolveIdx(cfg.crossRowTo   ?? -1, _rows);
  const stepX = Math.max(1, cfg.crossEveryX ?? 1);
  const stepY = Math.max(1, cfg.crossEveryY ?? 1);
  c.beginPath();
  for (let col = cFrom; col <= cTo; col += stepX) {
    for (let row = rFrom; row <= rTo; row += stepY) {
      const x = lerp(bx1, bx2, col / cfg.cols);
      const y = lerp(by1, by2, row / _rows);
      c.moveTo(x - half, y); c.lineTo(x + half, y);
      c.moveTo(x, y - half); c.lineTo(x, y + half);
    }
  }
  c.stroke();
  c.restore();
}

// ── Tracer body ───────────────────────────────────────────────────────────────
function drawTracerBody(s: TracerInst): void {
  const { x1, y1, x2, y2, len, headPx, direction, tailLen, alpha } = s;
  if (len <= 0) return;
  const tailTip = headPx - direction * tailLen;
  const vf = Math.max(0, Math.min(headPx, tailTip));
  const vb = Math.min(len, Math.max(headPx, tailTip));
  if (vb <= vf) return;
  const at = (px: number) => ({ x: x1+(px/len)*(x2-x1), y: y1+(px/len)*(y2-y1) });
  const opacity = cfg.tracerOpacity * alpha;
  const bri = (px: number) => Math.max(0, Math.min(1, direction===1 ? (px-tailTip)/tailLen : (tailTip-px)/tailLen));
  const pF = at(vf), pB = at(vb);
  const aF = bri(vf)*opacity, aB = bri(vb)*opacity;
  ctx.save();
  const grad = ctx.createLinearGradient(pF.x, pF.y, pB.x, pB.y);
  grad.addColorStop(0, `rgba(${lcR},${lcG},${lcB},${aF.toFixed(3)})`);
  grad.addColorStop(1, `rgba(${lcR},${lcG},${lcB},${aB.toFixed(3)})`);
  ctx.strokeStyle = grad; ctx.lineWidth = cfg.tracerThickness; ctx.lineCap = 'butt'; ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.moveTo(pF.x, pF.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();
  ctx.restore();
}

// ── Tracer head (caller sets strokeStyle/lineWidth) ───────────────────────────
function drawTracerHead(s: TracerInst, passAlpha = 1.0): void {
  const { x1, y1, x2, y2, len, headPx, direction, tailLen, alpha } = s;
  if (len <= 0 || headPx < 0 || headPx > len) return;
  const tailTip = headPx - direction * tailLen;
  const vf = Math.max(0, Math.min(headPx, tailTip));
  const vb = Math.min(len, Math.max(headPx, tailTip));
  if (vb <= vf) return;
  const at = (px: number) => ({ x: x1+(px/len)*(x2-x1), y: y1+(px/len)*(y2-y1) });
  const glowPx = Math.min(vb-vf, tailLen*0.18);
  const gFrom = direction===1 ? headPx-glowPx : headPx;
  const gTo   = direction===1 ? headPx        : headPx+glowPx;
  const gF = at(gFrom), gT = at(gTo);
  ctx.save();
  ctx.globalAlpha = cfg.tracerOpacity * alpha * passAlpha;
  ctx.beginPath(); ctx.moveTo(gF.x, gF.y); ctx.lineTo(gT.x, gT.y); ctx.stroke();
  ctx.restore();
}

// ── Vignette ──────────────────────────────────────────────────────────────────
function drawVignette(): void {
  if (cfg.vignetteStrength <= 0) return;
  if (!vignetteGrad) {
    const g = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W,H)*0.75);
    g.addColorStop(0,    'rgba(0,0,0,0)');
    g.addColorStop(0.55, 'rgba(0,0,0,0)');
    g.addColorStop(1,    `rgba(0,0,0,${cfg.vignetteStrength})`);
    vignetteGrad = g;
  }
  ctx.save();
  ctx.globalAlpha = 1; ctx.fillStyle = vignetteGrad;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
