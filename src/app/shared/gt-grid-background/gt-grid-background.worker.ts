/// <reference lib="webworker" />
export {};  // makes this file an ES module — prevents global-scope conflicts with other worker files

// ── Helpers ───────────────────────────────────────────────────────────────────
function rnd(min: number, max: number) { return min + Math.random() * (max - min); }
function snap(v: number) { return Math.round(v) + 0.5; }
function pick(arr: number[], idx: number, fallback: number) {
  return arr.length > 0 ? arr[idx % arr.length] : fallback;
}
function parseHex(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  if (h.length !== 6) return [255, 140, 0];
  return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
}

// ── Types ─────────────────────────────────────────────────────────────────────
interface Point     { x: number; y: number; }
interface MajorNode { col: number; row: number; }
interface TI {
  rawPos: number; headPos: number; speed: number; delay: number;
  lineLength: number; direction: number; tailLength: number; alpha: number;
}
interface Cfg {
  majorCols: number; minorPerMajor: number;
  thinLineWidth: number; majorLineWidth: number; thinOpacity: number; majorOpacity: number;
  backgroundColor: string; lineColor: string;
  glowBlur: number; vignetteStrength: number;
  crossEnabled: boolean; crossEveryX: number; crossEveryY: number;
  crossSize: number; crossLineWidth: number; crossOpacity: number;
  tracerEnabled: boolean; tracerMode: string; tracerSpeed: number;
  tracerThickness: number; tracerGlowBlur: number; tracerOpacity: number; tracerTailLength: number;
  colTracerSpeeds: number[]; colTracerDelays: number[]; colTracerDirections: number[];
  rowTracerSpeeds: number[]; rowTracerDelays: number[]; rowTracerDirections: number[];
  tracersPerLine: number; tracerRandomize: boolean;
  tracerMinSpeed: number; tracerMaxSpeed: number;
  tracerMinTailRatio: number; tracerMaxTailRatio: number; tracerFullLine: boolean;
  maxDpr: number;
}

// ── State ─────────────────────────────────────────────────────────────────────
let canvas!: OffscreenCanvas;
let ctx!:    OffscreenCanvasRenderingContext2D;
let W = 0, H = 0, dpr = 1;
let majorW = 0, majorH = 0, minorW = 0, minorH = 0;
let numMajorRows = 0, numMinorCols = 0, numMinorRows = 0;
let lcR = 255, lcG = 140, lcB = 0;
let globalTime = 0, lastTime = 0, accumulator = 0;
const FRAME_DT = 1 / 20;  // 20 FPS — imperceptible for slow background, 33% less work vs 30 FPS
let pausedByIntersection = false;
let pausedByVisibility   = false;
let rafId = 0;
function isRunning() { return !pausedByIntersection && !pausedByVisibility; }
let staticCanvas: OffscreenCanvas | null = null;
let staticDirty = true;
let vignetteGrad: CanvasGradient | null = null;
let colInstances: TI[][] = [], rowInstances: TI[][] = [];
// snake / perimeter
let tracerPath: Point[] = [], tracerSegLengths: number[] = [];
let tracerTotalLength = 0, tracerHeadDist = 0;
// random-walk
let rwNode: MajorNode = {col:0,row:0}, rwTarget: MajorNode = {col:1,row:0};
let rwDist = 0, rwTrail: Point[] = [];
const rwMaxPoints = 300;

const workerRaf = (typeof requestAnimationFrame !== 'undefined')
  ? (cb: FrameRequestCallback) => requestAnimationFrame(cb)
  : (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 16) as unknown as number;
const workerCaf = (typeof cancelAnimationFrame !== 'undefined')
  ? (id: number) => cancelAnimationFrame(id)
  : (id: number) => clearTimeout(id);

let cfg: Cfg = {
  majorCols: 5, minorPerMajor: 5,
  thinLineWidth: 0.5, majorLineWidth: 1.5, thinOpacity: 0.12, majorOpacity: 0.55,
  backgroundColor: '#050505', lineColor: '#ff8c00',
  glowBlur: 10, vignetteStrength: 0.65,
  crossEnabled: true, crossEveryX: 1, crossEveryY: 1,
  crossSize: 22, crossLineWidth: 1.5, crossOpacity: 0.8,
  tracerEnabled: true, tracerMode: 'lines', tracerSpeed: 220,
  tracerThickness: 2.5, tracerGlowBlur: 22, tracerOpacity: 1.0, tracerTailLength: 300,
  colTracerSpeeds: [], colTracerDelays: [], colTracerDirections: [],
  rowTracerSpeeds: [], rowTracerDelays: [], rowTracerDirections: [],
  tracersPerLine: 2, tracerRandomize: true,
  tracerMinSpeed: 120, tracerMaxSpeed: 380,
  tracerMinTailRatio: 0.15, tracerMaxTailRatio: 1.0, tracerFullLine: false,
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
      initTracer();
      startLoop();
      break;
    case 'resize':
      handleResize(e.data.W, e.data.H, e.data.dpr);
      onResizeUpdateTracers();
      break;
    case 'config':
      cfg = { ...cfg, ...e.data.config };
      applyConfig();
      staticDirty = true; vignetteGrad = null;
      initTracer();
      break;
    case 'pause':
      pausedByIntersection = true;
      workerCaf(rafId); rafId = 0;
      break;
    case 'resume':
      pausedByIntersection = false;
      if (isRunning() && !rafId) startLoop();
      break;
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
  dpr = Math.min(newDpr, cfg.maxDpr > 0 ? cfg.maxDpr : newDpr);
  majorW = W / cfg.majorCols; majorH = majorW;
  minorW = majorW / cfg.minorPerMajor; minorH = minorW;
  numMajorRows = Math.ceil(H / majorH);
  numMinorCols = cfg.majorCols    * cfg.minorPerMajor;
  numMinorRows = numMajorRows * cfg.minorPerMajor;
  canvas.width  = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  vignetteGrad = null; staticDirty = true; staticCanvas = null;
}

// ── Tracer init ───────────────────────────────────────────────────────────────
function initTracer(): void {
  switch (cfg.tracerMode) {
    case 'lines': initLineTracers(); break;
    case 'snake': buildSnakePath(); computePathMetrics(); tracerHeadDist = 0; break;
    case 'perimeter': buildPerimeterPath(); computePathMetrics(); tracerHeadDist = 0; break;
    default:
      rwNode = {col:0,row:0}; rwTarget = pickNextMajorNode(rwNode);
      rwDist = 0; rwTrail = [];
  }
}

function initLineTracers(): void {
  colInstances = Array.from({length: cfg.majorCols+1},    (_, i) => spawnInstances(i, H, 'col'));
  rowInstances = Array.from({length: numMajorRows+1}, (_, i) => spawnInstances(i, W, 'row'));
}

function onResizeUpdateTracers(): void {
  if (cfg.tracerMode !== 'lines') { initTracer(); return; }
  const numCols = cfg.majorCols + 1;
  const numRows = numMajorRows + 1;
  while (colInstances.length < numCols) colInstances.push(spawnInstances(colInstances.length, H, 'col'));
  colInstances.length = numCols;
  for (const g of colInstances) for (const s of g) s.lineLength = H;
  while (rowInstances.length < numRows) rowInstances.push(spawnInstances(rowInstances.length, W, 'row'));
  rowInstances.length = numRows;
  for (const g of rowInstances) for (const s of g) s.lineLength = W;
}

function spawnInstances(lineIdx: number, lineLength: number, axis: 'col'|'row'): TI[] {
  const speeds     = axis === 'col' ? cfg.colTracerSpeeds     : cfg.rowTracerSpeeds;
  const delays     = axis === 'col' ? cfg.colTracerDelays     : cfg.rowTracerDelays;
  const directions = axis === 'col' ? cfg.colTracerDirections : cfg.rowTracerDirections;
  return Array.from({length: cfg.tracersPerLine}, (_, instanceIdx) => {
    let speed: number, delay: number, direction: number, tailLength: number, alpha: number;
    if (cfg.tracerRandomize) {
      speed     = rnd(cfg.tracerMinSpeed, cfg.tracerMaxSpeed);
      direction = Math.random() < 0.5 ? 1 : -1;
      delay     = pick(delays, lineIdx, 0) + (instanceIdx === 0 ? 0 : rnd(0.3, 4.5));
      alpha     = rnd(0.5, 1.0);
      tailLength = cfg.tracerFullLine ? lineLength : lineLength * rnd(cfg.tracerMinTailRatio, cfg.tracerMaxTailRatio);
    } else {
      const flatIdx = lineIdx * cfg.tracersPerLine + instanceIdx;
      speed      = pick(speeds, flatIdx, cfg.tracerSpeed);
      delay      = pick(delays, flatIdx, 0);
      direction  = pick(directions, flatIdx, 1);
      alpha      = 1.0;
      tailLength = cfg.tracerFullLine ? lineLength : cfg.tracerTailLength;
    }
    return { rawPos:0, headPos: direction===1 ? -tailLength : lineLength+tailLength,
             speed, delay, lineLength, direction, tailLength, alpha };
  });
}

// ── Snake / Perimeter / Random-walk ───────────────────────────────────────────
function buildSnakePath(): void {
  const pts: Point[] = [];
  const cols = Array.from({length: cfg.majorCols+1},    (_,i)=>i);
  const rows = Array.from({length: numMajorRows+1}, (_,i)=>i);
  for (let ri = 0; ri < rows.length; ri++) {
    const y = rows[ri] * majorH;
    const cArr = ri%2===0 ? cols : [...cols].reverse();
    for (const c of cArr) pts.push({x: c*majorW, y});
    if (ri < rows.length-1) pts.push({x: cArr[cArr.length-1]*majorW, y: rows[ri+1]*majorH});
  }
  tracerPath = pts;
}
function buildPerimeterPath(): void {
  const maxY = numMajorRows * majorH;
  tracerPath = [{x:0,y:0},{x:cfg.majorCols*majorW,y:0},{x:cfg.majorCols*majorW,y:maxY},{x:0,y:maxY},{x:0,y:0}];
}
function computePathMetrics(): void {
  tracerSegLengths=[]; tracerTotalLength=0;
  for (let i=0;i<tracerPath.length-1;i++){
    const l=Math.hypot(tracerPath[i+1].x-tracerPath[i].x, tracerPath[i+1].y-tracerPath[i].y);
    tracerSegLengths.push(l); tracerTotalLength+=l;
  }
}
function pickNextMajorNode(from: MajorNode): MajorNode {
  const dirs: MajorNode[] = [];
  if (from.col>0)              dirs.push({col:from.col-1,row:from.row});
  if (from.col<cfg.majorCols)  dirs.push({col:from.col+1,row:from.row});
  if (from.row>0)              dirs.push({col:from.col,row:from.row-1});
  if (from.row<numMajorRows)   dirs.push({col:from.col,row:from.row+1});
  return dirs[Math.floor(Math.random()*dirs.length)];
}
function majorNodeToPoint(n: MajorNode): Point { return {x: n.col*majorW, y: n.row*majorH}; }

// ── RAF loop ──────────────────────────────────────────────────────────────────
function startLoop(): void { lastTime=0; accumulator=0; rafId=workerRaf(loop); }
function loop(time: number): void {
  if (!isRunning()) return;
  rafId = workerRaf(loop);
  const wallDt = lastTime>0 ? Math.min((time-lastTime)/1000, 0.1) : 0;
  lastTime=time; accumulator+=wallDt;
  if (accumulator < FRAME_DT) return;
  accumulator -= FRAME_DT;
  if (accumulator > FRAME_DT) accumulator=0;
  draw(FRAME_DT);
}

// ── Static layer ──────────────────────────────────────────────────────────────
function buildStaticLayer(): void {
  if (!staticCanvas) staticCanvas = new OffscreenCanvas(canvas.width, canvas.height);
  else { staticCanvas.width=canvas.width; staticCanvas.height=canvas.height; }
  const c = staticCanvas.getContext('2d') as OffscreenCanvasRenderingContext2D;
  c.setTransform(dpr,0,0,dpr,0,0);
  c.fillStyle=cfg.backgroundColor; c.fillRect(0,0,W,H);
  drawGrid(c); if(cfg.crossEnabled) drawCrosses(c);
  staticDirty=false;
}

// ── Main draw ─────────────────────────────────────────────────────────────────
function draw(dt: number): void {
  if (staticDirty) buildStaticLayer();
  ctx.clearRect(0,0,W,H);
  ctx.drawImage(staticCanvas!,0,0,W,H);
  if (cfg.tracerEnabled) {
    switch (cfg.tracerMode) {
      case 'lines': updateLineTracers(dt); drawLineTracers(); break;
      case 'random-walk': updateRandomWalk(dt); drawRandomWalkTracer(); break;
      default: updatePathTracer(dt); drawPathTracer();
    }
  }
  drawVignette();
}

// ── Grid ──────────────────────────────────────────────────────────────────────
function drawGrid(c: OffscreenCanvasRenderingContext2D): void {
  c.save();
  c.strokeStyle=cfg.lineColor;
  c.globalAlpha=cfg.thinOpacity; c.lineWidth=cfg.thinLineWidth; c.shadowBlur=0;
  c.beginPath();
  for(let col=0;col<=numMinorCols;col++){if(col%cfg.minorPerMajor===0)continue;const x=snap(col*minorW);c.moveTo(x,0);c.lineTo(x,H);}
  for(let row=0;row<=numMinorRows;row++){if(row%cfg.minorPerMajor===0)continue;const y=snap(row*minorH);c.moveTo(0,y);c.lineTo(W,y);}
  c.stroke();
  c.globalAlpha=cfg.majorOpacity; c.lineWidth=cfg.majorLineWidth;
  c.shadowColor=cfg.lineColor; c.shadowBlur=cfg.glowBlur;
  c.beginPath();
  for(let col=0;col<=cfg.majorCols;col++){const x=snap(col*majorW);c.moveTo(x,0);c.lineTo(x,H);}
  for(let row=0;row<=numMajorRows;row++){const y=snap(row*majorH);c.moveTo(0,y);c.lineTo(W,y);}
  c.stroke();
  c.restore();
}
function drawCrosses(c: OffscreenCanvasRenderingContext2D): void {
  c.save();
  c.strokeStyle=cfg.lineColor; c.lineWidth=cfg.crossLineWidth;
  c.globalAlpha=cfg.crossOpacity; c.shadowColor=cfg.lineColor;
  c.shadowBlur=cfg.glowBlur*1.2; c.lineCap='round';
  const half=cfg.crossSize/2; c.beginPath();
  for(let col=0;col<=cfg.majorCols;col+=cfg.crossEveryX)
    for(let row=0;row<=numMajorRows;row+=cfg.crossEveryY){
      const x=col*majorW, y=row*majorH;
      c.moveTo(x-half,y);c.lineTo(x+half,y);c.moveTo(x,y-half);c.lineTo(x,y+half);
    }
  c.stroke(); c.restore();
}

// ── Lines tracer ──────────────────────────────────────────────────────────────
function updateLineTracers(dt: number): void {
  globalTime += dt;
  const advance = (s: TI) => {
    const active = globalTime - s.delay; if(active<=0)return;
    const cycle = s.lineLength + 2*s.tailLength;
    s.rawPos  = (active*s.speed) % cycle;
    s.headPos = s.direction===1 ? s.rawPos-s.tailLength : (s.lineLength+s.tailLength)-s.rawPos;
  };
  for(const g of colInstances) for(const s of g) advance(s);
  for(const g of rowInstances) for(const s of g) advance(s);
}
function drawLineTracers(): void {
  for(let c=0;c<colInstances.length;c++){const x=c*majorW;for(const s of colInstances[c]){if(globalTime>=s.delay)drawVBody(x,s);}}
  for(let r=0;r<rowInstances.length;r++){const y=r*majorH;for(const s of rowInstances[r]){if(globalTime>=s.delay)drawHBody(y,s);}}
  // Glow simulation: 2 concentric strokes — NO ctx.filter (avoids Chrome GPU/Skia fallback)
  const gPasses = cfg.tracerGlowBlur > 0
    ? [[cfg.tracerThickness * 4, 0.18], [cfg.tracerThickness, 1.0]]
    : [[cfg.tracerThickness, 1.0]];
  for (const [gw, ga] of gPasses) {
    ctx.save();
    ctx.strokeStyle=cfg.lineColor; ctx.lineWidth=gw as number; ctx.lineCap='round';
    for(let c=0;c<colInstances.length;c++){const x=c*majorW;for(const s of colInstances[c]){if(globalTime>=s.delay)drawVHead(x,s,ga as number);}}
    for(let r=0;r<rowInstances.length;r++){const y=r*majorH;for(const s of rowInstances[r]){if(globalTime>=s.delay)drawHHead(y,s,ga as number);}}
    ctx.restore();
  }
}
function drawVBody(lineX: number, s: TI): void {
  const {headPos:hp,direction:dir,lineLength:ll,tailLength:tl,alpha} = s;
  const tipY=dir===1?hp-tl:hp+tl, vt=Math.max(0,Math.min(hp,tipY)), vb=Math.min(ll,Math.max(hp,tipY));
  if(vb<=vt)return;
  const half=cfg.tracerThickness/2, op=cfg.tracerOpacity*alpha;
  const bri=(y:number)=>Math.max(0,Math.min(1,dir===1?(y-tipY)/tl:(tipY-y)/tl));
  ctx.save();
  const gr=ctx.createLinearGradient(lineX,vt,lineX,vb);
  gr.addColorStop(0,`rgba(${lcR},${lcG},${lcB},${(bri(vt)*op).toFixed(3)})`);
  gr.addColorStop(1,`rgba(${lcR},${lcG},${lcB},${(bri(vb)*op).toFixed(3)})`);
  ctx.fillStyle=gr; ctx.globalAlpha=1;
  ctx.fillRect(lineX-half,vt,cfg.tracerThickness,vb-vt);
  ctx.restore();
}
function drawVHead(lineX: number, s: TI, passAlpha = 1.0): void {
  const {headPos:hp,direction:dir,lineLength:ll,tailLength:tl,alpha}=s;
  if(hp<0||hp>ll)return;
  const tipY=dir===1?hp-tl:hp+tl, vt=Math.max(0,Math.min(hp,tipY)), vb=Math.min(ll,Math.max(hp,tipY));
  if(vb<=vt)return;
  const gl=Math.min(vb-vt,tl*0.18), gFrom=dir===1?hp-gl:hp, gTo=dir===1?hp:hp+gl;
  ctx.save(); ctx.globalAlpha=cfg.tracerOpacity*alpha*passAlpha;
  ctx.beginPath(); ctx.moveTo(lineX,gFrom); ctx.lineTo(lineX,gTo); ctx.stroke();
  ctx.restore();
}
function drawHBody(lineY: number, s: TI): void {
  const {headPos:hp,direction:dir,lineLength:ll,tailLength:tl,alpha}=s;
  const tipX=dir===1?hp-tl:hp+tl, vl=Math.max(0,Math.min(hp,tipX)), vr=Math.min(ll,Math.max(hp,tipX));
  if(vr<=vl)return;
  const half=cfg.tracerThickness/2, op=cfg.tracerOpacity*alpha;
  const bri=(x:number)=>Math.max(0,Math.min(1,dir===1?(x-tipX)/tl:(tipX-x)/tl));
  ctx.save();
  const gr=ctx.createLinearGradient(vl,lineY,vr,lineY);
  gr.addColorStop(0,`rgba(${lcR},${lcG},${lcB},${(bri(vl)*op).toFixed(3)})`);
  gr.addColorStop(1,`rgba(${lcR},${lcG},${lcB},${(bri(vr)*op).toFixed(3)})`);
  ctx.fillStyle=gr; ctx.globalAlpha=1;
  ctx.fillRect(vl,lineY-half,vr-vl,cfg.tracerThickness);
  ctx.restore();
}
function drawHHead(lineY: number, s: TI, passAlpha = 1.0): void {
  const {headPos:hp,direction:dir,lineLength:ll,tailLength:tl,alpha}=s;
  if(hp<0||hp>ll)return;
  const tipX=dir===1?hp-tl:hp+tl, vl=Math.max(0,Math.min(hp,tipX)), vr=Math.min(ll,Math.max(hp,tipX));
  if(vr<=vl)return;
  const gl=Math.min(vr-vl,tl*0.18), gFrom=dir===1?hp-gl:hp, gTo=dir===1?hp:hp+gl;
  ctx.save(); ctx.globalAlpha=cfg.tracerOpacity*alpha*passAlpha;
  ctx.beginPath(); ctx.moveTo(gFrom,lineY); ctx.lineTo(gTo,lineY); ctx.stroke();
  ctx.restore();
}

// ── Path tracer ───────────────────────────────────────────────────────────────
function updatePathTracer(dt: number): void {
  tracerHeadDist = (tracerHeadDist + cfg.tracerSpeed*dt) % tracerTotalLength || tracerHeadDist;
  if(tracerHeadDist>tracerTotalLength) tracerHeadDist-=tracerTotalLength;
}
function drawPathTracer(): void {
  if(tracerPath.length<2||tracerTotalLength===0)return;
  const tl=cfg.tracerTailLength, tot=tracerTotalLength, head=tracerHeadDist;
  const tail=((head-tl)%tot+tot)%tot, samples=80;
  ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.lineWidth=cfg.tracerThickness;
  for(let i=0;i<samples;i++){
    const t0=i/samples;
    const p0=pointAtDist((tail+t0*tl)%tot);
    const p1=pointAtDist((tail+(i+1)/samples*tl)%tot);
    ctx.globalAlpha=t0*cfg.tracerOpacity; ctx.strokeStyle=cfg.lineColor;
    ctx.shadowColor=cfg.lineColor; ctx.shadowBlur=cfg.tracerGlowBlur*t0;
    ctx.beginPath(); ctx.moveTo(p0.x,p0.y); ctx.lineTo(p1.x,p1.y); ctx.stroke();
  }
  ctx.restore();
}
function pointAtDist(d: number): Point {
  let acc=0;
  for(let i=0;i<tracerSegLengths.length;i++){
    const seg=tracerSegLengths[i];
    if(acc+seg>=d){const t=(d-acc)/seg,a=tracerPath[i],b=tracerPath[i+1];return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};}
    acc+=seg;
  }
  return tracerPath[tracerPath.length-1];
}

// ── Random-walk tracer ────────────────────────────────────────────────────────
function updateRandomWalk(dt: number): void {
  let rem=cfg.tracerSpeed*dt;
  while(rem>0){
    const from=majorNodeToPoint(rwNode), to=majorNodeToPoint(rwTarget);
    const segLen=Math.hypot(to.x-from.x,to.y-from.y), left=segLen-rwDist;
    if(rem>=left){rem-=left;rwDist=0;rwNode={...rwTarget};rwTarget=pickNextMajorNode(rwNode);rwTrail.push({...to});}
    else{rwDist+=rem;rem=0;const t=rwDist/segLen;rwTrail.push({x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t});}
    if(rwTrail.length>rwMaxPoints)rwTrail.shift();
  }
}
function drawRandomWalkTracer(): void {
  const trail=rwTrail; if(trail.length<2)return;
  ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.lineWidth=cfg.tracerThickness;
  for(let i=1;i<trail.length;i++){
    const t=i/trail.length;
    ctx.globalAlpha=t*cfg.tracerOpacity; ctx.strokeStyle=cfg.lineColor;
    ctx.shadowColor=cfg.lineColor; ctx.shadowBlur=cfg.tracerGlowBlur*t;
    ctx.beginPath(); ctx.moveTo(trail[i-1].x,trail[i-1].y); ctx.lineTo(trail[i].x,trail[i].y); ctx.stroke();
  }
  ctx.restore();
}

// ── Vignette ──────────────────────────────────────────────────────────────────
function drawVignette(): void {
  if(cfg.vignetteStrength<=0)return;
  if(!vignetteGrad){
    const g=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*0.72);
    g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(0.55,'rgba(0,0,0,0)');
    g.addColorStop(1,`rgba(0,0,0,${cfg.vignetteStrength})`);
    vignetteGrad=g;
  }
  ctx.save(); ctx.globalAlpha=1; ctx.fillStyle=vignetteGrad; ctx.fillRect(0,0,W,H); ctx.restore();
}
