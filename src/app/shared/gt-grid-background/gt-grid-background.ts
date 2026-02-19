import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type TracerMode = 'lines' | 'snake' | 'random-walk' | 'perimeter';

interface Point   { x: number; y: number; }
interface MajorNode { col: number; row: number; }

/**
 * State for ONE tracer instance on a single line.
 *
 * Cycle model (direction = 1):
 *   rawPos  ∈ [0, lineLength + 2·tailLength)
 *   headPos = rawPos − tailLength   → starts off-screen (−tailLength), exits at lineLength
 *
 * direction = −1 mirrors: headPos = (lineLength + tailLength) − rawPos
 */
interface TracerInstance {
  rawPos:     number;
  headPos:    number;
  speed:      number;
  delay:      number;
  lineLength: number;
  direction:  number;  // 1 = top→bottom / left→right   −1 = reverse
  tailLength: number;  // per-instance tail (can be full line = lineLength)
  alpha:      number;  // opacity multiplier [0..1]
}

@Component({
  selector: 'app-gt-grid-background',
  standalone: true,
  imports: [],
  templateUrl: './gt-grid-background.html',
  styleUrl: './gt-grid-background.css',
})
export class GtGridBackground implements AfterViewInit, OnDestroy {
  @ViewChild('bgCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  // ── Grid ──────────────────────────────────────────────────────────────────
  @Input() majorCols     = 5;
  @Input() minorPerMajor = 5;

  // ── Lines ─────────────────────────────────────────────────────────────────
  @Input() thinLineWidth  = 0.5;
  @Input() majorLineWidth = 1.5;
  @Input() thinOpacity    = 0.12;
  @Input() majorOpacity   = 0.55;

  // ── Colors ────────────────────────────────────────────────────────────────
  @Input() backgroundColor = '#050505';
  @Input() lineColor        = '#ff8c00';

  // ── Glow / Vignette ───────────────────────────────────────────────────────
  @Input() glowBlur         = 10;
  @Input() vignetteStrength = 0.65;

  // ── Crosses ───────────────────────────────────────────────────────────────
  @Input() crossEnabled   = true;
  @Input() crossEveryX    = 1;
  @Input() crossEveryY    = 1;
  @Input() crossSize      = 22;   // bigger by default
  @Input() crossLineWidth = 1.5;
  @Input() crossOpacity   = 0.8;

  // ── Tracer — global ───────────────────────────────────────────────────────
  @Input() tracerEnabled  = true;
  @Input() tracerMode: TracerMode = 'lines';
  @Input() tracerSpeed    = 220;   // px/s fallback
  @Input() tracerThickness = 2.5;
  @Input() tracerGlowBlur  = 22;
  @Input() tracerOpacity   = 1.0;
  @Input() tracerTailLength = 300; // fallback when not full-line

  // ── Tracer — 'lines' mode per-line overrides ───────────────────────────
  @Input() colTracerSpeeds:     number[] = [];
  @Input() colTracerDelays:     number[] = [];
  @Input() colTracerDirections: number[] = [];
  @Input() rowTracerSpeeds:     number[] = [];
  @Input() rowTracerDelays:     number[] = [];
  @Input() rowTracerDirections: number[] = [];

  // ── Tracer — multi-instance / random behaviour ────────────────────────────
  /**
   * How many tracer instances run simultaneously on each major line.
   * Each instance gets randomised speed, direction, tail-length and delay offset.
   */
  @Input() tracersPerLine = 2;

  /**
   * Enable randomised multi-tracer behaviour (like the reference video).
   * When true the following min/max inputs control the random ranges.
   */
  @Input() tracerRandomize = true;

  @Input() tracerMinSpeed    = 120;  // px/s
  @Input() tracerMaxSpeed    = 380;  // px/s

  /**
   * Tail-length expressed as a fraction of the line's length.
   * 0.1 = 10 % short flicker,  1.0 = entire line (draw-in effect).
   */
  @Input() tracerMinTailRatio = 0.15;
  @Input() tracerMaxTailRatio = 1.0;

  /**
   * When true, every instance draws from the entry edge to the current head
   * position — the full line gets "revealed" as the tracer advances.
   * Overrides tracerMinTailRatio / tracerMaxTailRatio.
   */
  @Input() tracerFullLine = false;

  // ── Internals ─────────────────────────────────────────────────────────────
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone     = inject(NgZone);

  private canvas!: HTMLCanvasElement;
  private ctx!:    CanvasRenderingContext2D;
  private dpr = 1;

  /** Cached RGB of lineColor. */
  private lcR = 255; private lcG = 140; private lcB = 0;

  private W = 0; private H = 0;
  private majorW = 0; private majorH = 0;
  private minorW = 0; private minorH = 0;
  private numMajorRows = 0;
  private numMinorCols = 0; private numMinorRows = 0;

  private rafId    = 0;
  private lastTime = 0;
  private resizeObs?: ResizeObserver;

  // ── 'lines' mode: 2-D array [lineIndex][instanceIndex] ──────────────────
  private colInstances: TracerInstance[][] = [];
  private rowInstances: TracerInstance[][] = [];
  /** Monotonically increasing time — never reset on resize. */
  private globalTime = 0;

  // ── 'snake' / 'perimeter' state ───────────────────────────────────────────
  private tracerPath: Point[]  = [];
  private tracerSegLengths: number[] = [];
  private tracerTotalLength = 0;
  private tracerHeadDist    = 0;

  // ── 'random-walk' state ───────────────────────────────────────────────────
  private rwNode:   MajorNode = { col: 0, row: 0 };
  private rwTarget: MajorNode = { col: 1, row: 0 };
  private rwDist  = 0;
  private rwTrail: Point[] = [];
  private readonly rwMaxPoints = 300;

  // ── Lifecycle ─────────────────────────────────────────────────────────────

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.canvas = this.canvasRef.nativeElement;
    const ctx   = this.canvas.getContext('2d');
    if (!ctx) return;
    this.ctx = ctx;

    this.dpr = window.devicePixelRatio || 1;
    this.parseLineColor();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.tracerEnabled = false;
    }

    this.setupResize();
    this.resize();
    this.initTracer();

    this.ngZone.runOutsideAngular(() => {
      this.rafId = requestAnimationFrame((t) => this.loop(t));
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    cancelAnimationFrame(this.rafId);
    this.resizeObs?.disconnect();
  }

  // ── Resize ────────────────────────────────────────────────────────────────

  private setupResize(): void {
    this.resizeObs = new ResizeObserver(() => {
      this.resize();
      this.onResizeUpdateTracers();
    });
    this.resizeObs.observe(document.documentElement);
  }

  private resize(): void {
    this.W = window.innerWidth;
    this.H = window.innerHeight;

    this.majorW = this.W / this.majorCols;
    this.majorH = this.majorW;                       // square major cells

    this.minorW = this.majorW / this.minorPerMajor;
    this.minorH = this.majorH / this.minorPerMajor;

    this.numMajorRows = Math.ceil(this.H / this.majorH);
    this.numMinorCols = this.majorCols    * this.minorPerMajor;
    this.numMinorRows = Math.ceil(this.H / this.minorH);

    this.canvas.style.width  = `${this.W}px`;
    this.canvas.style.height = `${this.H}px`;
    this.canvas.width  = Math.round(this.W * this.dpr);
    this.canvas.height = Math.round(this.H * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  private onResizeUpdateTracers(): void {
    if (this.tracerMode !== 'lines') { this.initTracer(); return; }

    const numCols = this.majorCols    + 1;
    const numRows = this.numMajorRows + 1;

    while (this.colInstances.length < numCols) {
      const i = this.colInstances.length;
      this.colInstances.push(this.spawnInstances(i, this.H, 'col'));
    }
    this.colInstances.length = numCols;
    for (const group of this.colInstances) for (const s of group) s.lineLength = this.H;

    while (this.rowInstances.length < numRows) {
      const i = this.rowInstances.length;
      this.rowInstances.push(this.spawnInstances(i, this.W, 'row'));
    }
    this.rowInstances.length = numRows;
    for (const group of this.rowInstances) for (const s of group) s.lineLength = this.W;
  }

  // ── Tracer initialisation ─────────────────────────────────────────────────

  private initTracer(): void {
    switch (this.tracerMode) {
      case 'lines':
        this.initLineTracers();
        break;
      case 'snake':
        this.buildSnakePath(); this.computePathMetrics(); this.tracerHeadDist = 0;
        break;
      case 'perimeter':
        this.buildPerimeterPath(); this.computePathMetrics(); this.tracerHeadDist = 0;
        break;
      default:
        this.rwNode = { col: 0, row: 0 };
        this.rwTarget = this.pickNextMajorNode(this.rwNode);
        this.rwDist = 0; this.rwTrail = [];
    }
  }

  private initLineTracers(): void {
    const numCols = this.majorCols    + 1;
    const numRows = this.numMajorRows + 1;

    this.colInstances = Array.from({ length: numCols }, (_, i) =>
      this.spawnInstances(i, this.H, 'col'),
    );
    this.rowInstances = Array.from({ length: numRows }, (_, i) =>
      this.spawnInstances(i, this.W, 'row'),
    );
  }

  /**
   * Generate `tracersPerLine` instances for one major line.
   * When `tracerRandomize` is true, speed/direction/tailLength/alpha/delay
   * are all independently randomised per instance to create organic motion.
   */
  private spawnInstances(lineIdx: number, lineLength: number, axis: 'col' | 'row'): TracerInstance[] {
    const speeds     = axis === 'col' ? this.colTracerSpeeds     : this.rowTracerSpeeds;
    const delays     = axis === 'col' ? this.colTracerDelays     : this.rowTracerDelays;
    const directions = axis === 'col' ? this.colTracerDirections : this.rowTracerDirections;

    return Array.from({ length: this.tracersPerLine }, (_, instanceIdx) => {
      let speed:     number;
      let delay:     number;
      let direction: number;
      let tailLength: number;
      let alpha:     number;

      if (this.tracerRandomize) {
        speed     = this.rnd(this.tracerMinSpeed, this.tracerMaxSpeed);
        direction = Math.random() < 0.5 ? 1 : -1;
        // Instance 0 uses the configured line delay; others get a random offset on top
        const baseDelay = this.pick(delays, lineIdx, 0);
        delay     = baseDelay + (instanceIdx === 0 ? 0 : this.rnd(0.3, 4.5));
        alpha     = this.rnd(0.5, 1.0);
        tailLength = this.tracerFullLine
          ? lineLength
          : lineLength * this.rnd(this.tracerMinTailRatio, this.tracerMaxTailRatio);
      } else {
        const flatIdx = lineIdx * this.tracersPerLine + instanceIdx;
        speed     = this.pick(speeds,     flatIdx, this.tracerSpeed);
        delay     = this.pick(delays,     flatIdx, 0);
        direction = this.pick(directions, flatIdx, 1);
        alpha     = 1.0;
        tailLength = this.tracerFullLine ? lineLength : this.tracerTailLength;
      }

      return {
        rawPos:     0,
        headPos:    direction === 1 ? -tailLength : lineLength + tailLength,
        speed, delay, lineLength, direction, tailLength, alpha,
      };
    });
  }

  // ── Snake / Perimeter paths ───────────────────────────────────────────────

  private buildSnakePath(): void {
    const pts: Point[] = [];
    const cols = Array.from({ length: this.majorCols    + 1 }, (_, i) => i);
    const rows = Array.from({ length: this.numMajorRows + 1 }, (_, i) => i);

    for (let ri = 0; ri < rows.length; ri++) {
      const y    = rows[ri] * this.majorH;
      const cArr = ri % 2 === 0 ? cols : [...cols].reverse();
      for (const c of cArr) pts.push({ x: c * this.majorW, y });
      if (ri < rows.length - 1) {
        const lastX = cArr[cArr.length - 1] * this.majorW;
        pts.push({ x: lastX, y: rows[ri + 1] * this.majorH });
      }
    }
    this.tracerPath = pts;
  }

  private buildPerimeterPath(): void {
    const maxY = this.numMajorRows * this.majorH;
    this.tracerPath = [
      { x: 0, y: 0 },
      { x: this.majorCols * this.majorW, y: 0 },
      { x: this.majorCols * this.majorW, y: maxY },
      { x: 0, y: maxY },
      { x: 0, y: 0 },
    ];
  }

  private computePathMetrics(): void {
    this.tracerSegLengths = [];
    this.tracerTotalLength = 0;
    for (let i = 0; i < this.tracerPath.length - 1; i++) {
      const len = Math.hypot(
        this.tracerPath[i + 1].x - this.tracerPath[i].x,
        this.tracerPath[i + 1].y - this.tracerPath[i].y,
      );
      this.tracerSegLengths.push(len);
      this.tracerTotalLength += len;
    }
  }

  // ── Random-walk helpers ───────────────────────────────────────────────────

  private pickNextMajorNode(from: MajorNode): MajorNode {
    const dirs: MajorNode[] = [];
    if (from.col > 0)                dirs.push({ col: from.col - 1, row: from.row });
    if (from.col < this.majorCols)   dirs.push({ col: from.col + 1, row: from.row });
    if (from.row > 0)                dirs.push({ col: from.col, row: from.row - 1 });
    if (from.row < this.numMajorRows) dirs.push({ col: from.col, row: from.row + 1 });
    return dirs[Math.floor(Math.random() * dirs.length)];
  }

  private majorNodeToPoint(n: MajorNode): Point {
    return { x: n.col * this.majorW, y: n.row * this.majorH };
  }

  // ── RAF loop ──────────────────────────────────────────────────────────────

  private loop(time: number): void {
    const dt = this.lastTime ? Math.min((time - this.lastTime) / 1000, 0.05) : 0;
    this.lastTime = time;
    this.draw(dt);
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  // ── Main draw ─────────────────────────────────────────────────────────────

  private draw(dt: number): void {
    const { ctx, W, H } = this;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = this.backgroundColor;
    ctx.fillRect(0, 0, W, H);

    this.drawGrid(ctx, W, H);
    if (this.crossEnabled) this.drawCrosses(ctx);

    if (this.tracerEnabled) {
      switch (this.tracerMode) {
        case 'lines':
          this.updateLineTracers(dt);
          this.drawLineTracers(ctx);
          break;
        case 'random-walk':
          this.updateRandomWalk(dt);
          this.drawRandomWalkTracer(ctx);
          break;
        default:
          this.updatePathTracer(dt);
          this.drawPathTracer(ctx);
      }
    }

    this.drawVignette(ctx, W, H);
  }

  // ── Grid ──────────────────────────────────────────────────────────────────

  private drawGrid(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    ctx.save();
    ctx.strokeStyle = this.lineColor;

    // Minor lines
    ctx.globalAlpha = this.thinOpacity;
    ctx.lineWidth   = this.thinLineWidth;
    ctx.shadowBlur  = 0;
    ctx.beginPath();
    for (let c = 0; c <= this.numMinorCols; c++) {
      if (c % this.minorPerMajor === 0) continue;
      const x = this.snap(c * this.minorW);
      ctx.moveTo(x, 0); ctx.lineTo(x, H);
    }
    for (let r = 0; r <= this.numMinorRows; r++) {
      if (r % this.minorPerMajor === 0) continue;
      const y = this.snap(r * this.minorH);
      ctx.moveTo(0, y); ctx.lineTo(W, y);
    }
    ctx.stroke();

    // Major lines
    ctx.globalAlpha  = this.majorOpacity;
    ctx.lineWidth    = this.majorLineWidth;
    ctx.shadowColor  = this.lineColor;
    ctx.shadowBlur   = this.glowBlur;
    ctx.beginPath();
    for (let c = 0; c <= this.majorCols; c++) {
      const x = this.snap(c * this.majorW);
      ctx.moveTo(x, 0); ctx.lineTo(x, H);
    }
    for (let r = 0; r <= this.numMajorRows; r++) {
      const y = this.snap(r * this.majorH);
      ctx.moveTo(0, y); ctx.lineTo(W, y);
    }
    ctx.stroke();

    ctx.restore();
  }

  // ── Crosses ───────────────────────────────────────────────────────────────

  private drawCrosses(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.strokeStyle = this.lineColor;
    ctx.lineWidth   = this.crossLineWidth;
    ctx.globalAlpha = this.crossOpacity;
    ctx.shadowColor = this.lineColor;
    ctx.shadowBlur  = this.glowBlur * 1.2;
    ctx.lineCap     = 'round';

    const half = this.crossSize / 2;
    ctx.beginPath();
    for (let c = 0; c <= this.majorCols; c += this.crossEveryX) {
      for (let r = 0; r <= this.numMajorRows; r += this.crossEveryY) {
        const x = c * this.majorW;
        const y = r * this.majorH;
        ctx.moveTo(x - half, y); ctx.lineTo(x + half, y);
        ctx.moveTo(x, y - half); ctx.lineTo(x, y + half);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // ── 'lines' mode ──────────────────────────────────────────────────────────

  private updateLineTracers(dt: number): void {
    this.globalTime += dt;

    const advance = (s: TracerInstance) => {
      const active = this.globalTime - s.delay;
      if (active <= 0) return;
      const cycle   = s.lineLength + 2 * s.tailLength;
      s.rawPos      = (active * s.speed) % cycle;
      s.headPos     = s.direction === 1
        ? s.rawPos - s.tailLength
        : (s.lineLength + s.tailLength) - s.rawPos;
    };

    for (const group of this.colInstances) for (const s of group) advance(s);
    for (const group of this.rowInstances) for (const s of group) advance(s);
  }

  private drawLineTracers(ctx: CanvasRenderingContext2D): void {
    for (let c = 0; c < this.colInstances.length; c++) {
      const x = c * this.majorW;
      for (const s of this.colInstances[c]) {
        if (this.globalTime >= s.delay) this.drawVerticalTracer(ctx, x, s);
      }
    }
    for (let r = 0; r < this.rowInstances.length; r++) {
      const y = r * this.majorH;
      for (const s of this.rowInstances[r]) {
        if (this.globalTime >= s.delay) this.drawHorizontalTracer(ctx, y, s);
      }
    }
  }

  /**
   * Vertical tracer — 2 draw calls:
   *  1. LinearGradient fillRect  → fading tail body
   *  2. Glowing stroke           → bright head
   */
  private drawVerticalTracer(ctx: CanvasRenderingContext2D, lineX: number, s: TracerInstance): void {
    const { headPos, direction: dir, lineLength, tailLength, alpha } = s;

    const tailTipY  = dir === 1 ? headPos - tailLength : headPos + tailLength;
    const segTop    = Math.min(headPos, tailTipY);
    const segBottom = Math.max(headPos, tailTipY);

    const visTop    = Math.max(0, segTop);
    const visBottom = Math.min(lineLength, segBottom);
    if (visBottom <= visTop) return;

    const half    = this.tracerThickness / 2;
    const opacity = this.tracerOpacity * alpha;
    const { lcR: r, lcG: g, lcB: b } = this;

    // Brightness at y: 0 at tail tip → 1 at head
    const bri = (y: number) =>
      Math.max(0, Math.min(1, dir === 1
        ? (y - tailTipY) / tailLength
        : (tailTipY - y) / tailLength));

    // ── Body ────────────────────────────────────────────────────────────────
    const aTop    = bri(visTop)    * opacity;
    const aBottom = bri(visBottom) * opacity;

    ctx.save();
    const grad = ctx.createLinearGradient(lineX, visTop, lineX, visBottom);
    grad.addColorStop(0, `rgba(${r},${g},${b},${aTop.toFixed(3)})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},${aBottom.toFixed(3)})`);
    ctx.fillStyle  = grad;
    ctx.globalAlpha = 1;
    ctx.fillRect(lineX - half, visTop, this.tracerThickness, visBottom - visTop);
    ctx.restore();

    // ── Head glow (only while on screen) ────────────────────────────────────
    if (headPos >= 0 && headPos <= lineLength) {
      const glowLen  = Math.min(visBottom - visTop, tailLength * 0.18);
      const glowFrom = dir === 1 ? headPos - glowLen : headPos;
      const glowTo   = dir === 1 ? headPos           : headPos + glowLen;

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = this.lineColor;
      ctx.lineWidth   = this.tracerThickness + 1.5;
      ctx.lineCap     = 'round';
      ctx.shadowColor = this.lineColor;
      ctx.shadowBlur  = this.tracerGlowBlur;
      ctx.beginPath();
      ctx.moveTo(lineX, glowFrom);
      ctx.lineTo(lineX, glowTo);
      ctx.stroke();
      ctx.restore();
    }
  }

  /** Horizontal tracer — same logic as vertical, transposed to x-axis. */
  private drawHorizontalTracer(ctx: CanvasRenderingContext2D, lineY: number, s: TracerInstance): void {
    const { headPos, direction: dir, lineLength, tailLength, alpha } = s;

    const tailTipX  = dir === 1 ? headPos - tailLength : headPos + tailLength;
    const segLeft   = Math.min(headPos, tailTipX);
    const segRight  = Math.max(headPos, tailTipX);

    const visLeft   = Math.max(0, segLeft);
    const visRight  = Math.min(lineLength, segRight);
    if (visRight <= visLeft) return;

    const half    = this.tracerThickness / 2;
    const opacity = this.tracerOpacity * alpha;
    const { lcR: r, lcG: g, lcB: b } = this;

    const bri = (x: number) =>
      Math.max(0, Math.min(1, dir === 1
        ? (x - tailTipX) / tailLength
        : (tailTipX - x) / tailLength));

    // ── Body ────────────────────────────────────────────────────────────────
    const aLeft  = bri(visLeft)  * opacity;
    const aRight = bri(visRight) * opacity;

    ctx.save();
    const grad = ctx.createLinearGradient(visLeft, lineY, visRight, lineY);
    grad.addColorStop(0, `rgba(${r},${g},${b},${aLeft.toFixed(3)})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},${aRight.toFixed(3)})`);
    ctx.fillStyle   = grad;
    ctx.globalAlpha = 1;
    ctx.fillRect(visLeft, lineY - half, visRight - visLeft, this.tracerThickness);
    ctx.restore();

    // ── Head glow ────────────────────────────────────────────────────────────
    if (headPos >= 0 && headPos <= lineLength) {
      const glowLen  = Math.min(visRight - visLeft, tailLength * 0.18);
      const glowFrom = dir === 1 ? headPos - glowLen : headPos;
      const glowTo   = dir === 1 ? headPos           : headPos + glowLen;

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = this.lineColor;
      ctx.lineWidth   = this.tracerThickness + 1.5;
      ctx.lineCap     = 'round';
      ctx.shadowColor = this.lineColor;
      ctx.shadowBlur  = this.tracerGlowBlur;
      ctx.beginPath();
      ctx.moveTo(glowFrom, lineY);
      ctx.lineTo(glowTo,   lineY);
      ctx.stroke();
      ctx.restore();
    }
  }

  // ── 'snake' / 'perimeter' path tracer ────────────────────────────────────

  private updatePathTracer(dt: number): void {
    this.tracerHeadDist += this.tracerSpeed * dt;
    if (this.tracerHeadDist > this.tracerTotalLength) {
      this.tracerHeadDist -= this.tracerTotalLength;
    }
  }

  private drawPathTracer(ctx: CanvasRenderingContext2D): void {
    if (this.tracerPath.length < 2 || this.tracerTotalLength === 0) return;

    const tailLen = this.tracerTailLength;
    const total   = this.tracerTotalLength;
    const head    = this.tracerHeadDist;
    const tail    = ((head - tailLen) % total + total) % total;
    const samples = 80;

    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = this.tracerThickness;

    for (let i = 0; i < samples; i++) {
      const t0 = i / samples;
      const p0 = this.pointAtDist((tail + t0 * tailLen) % total);
      const p1 = this.pointAtDist((tail + (i + 1) / samples * tailLen) % total);

      ctx.globalAlpha = t0 * this.tracerOpacity;
      ctx.strokeStyle = this.lineColor;
      ctx.shadowColor = this.lineColor;
      ctx.shadowBlur  = this.tracerGlowBlur * t0;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  private pointAtDist(dist: number): Point {
    let acc = 0;
    for (let i = 0; i < this.tracerSegLengths.length; i++) {
      const seg = this.tracerSegLengths[i];
      if (acc + seg >= dist) {
        const t = (dist - acc) / seg;
        const a = this.tracerPath[i]; const b = this.tracerPath[i + 1];
        return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
      }
      acc += seg;
    }
    return this.tracerPath[this.tracerPath.length - 1];
  }

  // ── 'random-walk' tracer ──────────────────────────────────────────────────

  private updateRandomWalk(dt: number): void {
    let remaining = this.tracerSpeed * dt;
    while (remaining > 0) {
      const from   = this.majorNodeToPoint(this.rwNode);
      const to     = this.majorNodeToPoint(this.rwTarget);
      const segLen = Math.hypot(to.x - from.x, to.y - from.y);
      const left   = segLen - this.rwDist;

      if (remaining >= left) {
        remaining -= left;
        this.rwDist   = 0;
        this.rwNode   = { ...this.rwTarget };
        this.rwTarget = this.pickNextMajorNode(this.rwNode);
        this.rwTrail.push({ ...to });
      } else {
        this.rwDist += remaining; remaining = 0;
        const t = this.rwDist / segLen;
        this.rwTrail.push({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t });
      }
      if (this.rwTrail.length > this.rwMaxPoints) this.rwTrail.shift();
    }
  }

  private drawRandomWalkTracer(ctx: CanvasRenderingContext2D): void {
    const trail = this.rwTrail;
    if (trail.length < 2) return;

    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = this.tracerThickness;

    const n = trail.length;
    for (let i = 1; i < n; i++) {
      const t = i / n;
      ctx.globalAlpha = t * this.tracerOpacity;
      ctx.strokeStyle = this.lineColor;
      ctx.shadowColor = this.lineColor;
      ctx.shadowBlur  = this.tracerGlowBlur * t;
      ctx.beginPath();
      ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
      ctx.lineTo(trail[i].x,     trail[i].y);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ── Vignette ──────────────────────────────────────────────────────────────

  private drawVignette(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    if (this.vignetteStrength <= 0) return;
    const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.72);
    grad.addColorStop(0,    'rgba(0,0,0,0)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0)');
    grad.addColorStop(1,    `rgba(0,0,0,${this.vignetteStrength})`);
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // ── Utilities ─────────────────────────────────────────────────────────────

  private snap(v: number): number { return Math.round(v) + 0.5; }

  private pick(arr: number[], idx: number, fallback: number): number {
    return arr.length > 0 ? arr[idx % arr.length] : fallback;
  }

  private rnd(min: number, max: number): number {
    return min + Math.random() * (max - min);
  }

  private parseLineColor(): void {
    const hex = this.lineColor.replace('#', '');
    if (hex.length === 6) {
      this.lcR = parseInt(hex.substring(0, 2), 16);
      this.lcG = parseInt(hex.substring(2, 4), 16);
      this.lcB = parseInt(hex.substring(4, 6), 16);
    }
  }
}
