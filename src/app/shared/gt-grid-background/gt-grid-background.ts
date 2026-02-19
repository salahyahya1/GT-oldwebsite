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

interface Point {
  x: number;
  y: number;
}

interface MajorNode {
  col: number;
  row: number;
}

/**
 * State for a single line tracer (column = vertical, row = horizontal).
 *
 * Coordinate model (direction = 1, forward):
 *   rawPos  : 0 → lineLength + 2·tailLength  (full cycle including off-screen phases)
 *   headPos : rawPos - tailLength              (starts off-screen at −tailLength)
 *   tailTip : headPos − tailLength             (always tailLength behind head)
 *
 * direction = −1 mirrors the motion from the opposite side.
 */
interface LineTracerState {
  rawPos: number;
  headPos: number;
  speed: number;
  delay: number;
  lineLength: number;
  direction: number; // 1 = top→bottom / left→right,  −1 = bottom→top / right→left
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

  // ── Grid definition ────────────────────────────────────────────────────────
  /** Number of major (big) squares across the full viewport width. */
  @Input() majorCols = 5;
  /** Minor subdivisions inside each major cell (same for both axes). */
  @Input() minorPerMajor = 5;

  // ── Line style ─────────────────────────────────────────────────────────────
  @Input() thinLineWidth = 0.5;
  @Input() majorLineWidth = 1.5;
  @Input() thinOpacity = 0.12;
  @Input() majorOpacity = 0.55;

  // ── Colors ─────────────────────────────────────────────────────────────────
  @Input() backgroundColor = '#050505';
  @Input() lineColor = '#ff8c00';

  // ── Glow ───────────────────────────────────────────────────────────────────
  @Input() glowBlur = 10;

  // ── Vignette ───────────────────────────────────────────────────────────────
  @Input() vignetteStrength = 0.65;

  // ── Crosses ────────────────────────────────────────────────────────────────
  @Input() crossEnabled = true;
  /** Show a cross every N major columns (1 = every intersection). */
  @Input() crossEveryX = 1;
  /** Show a cross every N major rows (1 = every intersection). */
  @Input() crossEveryY = 1;
  @Input() crossSize = 14;
  @Input() crossLineWidth = 1.5;
  @Input() crossOpacity = 0.75;

  // ── Tracer — shared ────────────────────────────────────────────────────────
  @Input() tracerEnabled = true;
  @Input() tracerMode: TracerMode = 'lines';

  /** Fallback speed (px/s) used when no per-tracer speed is provided. */
  @Input() tracerSpeed = 220;
  @Input() tracerThickness = 2.5;
  @Input() tracerGlowBlur = 22;
  @Input() tracerOpacity = 1.0;
  @Input() tracerTailLength = 280;

  // ── Tracer — 'lines' mode ──────────────────────────────────────────────────
  /**
   * Speed (px/s) for each COLUMN (vertical) tracer.
   * Index maps to the column line index (0 = leftmost edge).
   * If the array is shorter than the number of lines, values are cycled.
   * Empty = use `tracerSpeed` for all.
   */
  @Input() colTracerSpeeds: number[] = [];

  /**
   * Start delay (seconds) for each COLUMN tracer, relative to t=0.
   * Cycled if shorter than number of column lines.
   * Example: [0, 1, 1.5, 0.5] means line 0 starts immediately,
   * line 1 starts after 1 s, line 2 after 1.5 s, line 3 after 0.5 s.
   */
  @Input() colTracerDelays: number[] = [];

  /** Speed (px/s) for each ROW (horizontal) tracer. Cycled if shorter. */
  @Input() rowTracerSpeeds: number[] = [];

  /** Start delay (seconds) for each ROW tracer. Cycled if shorter. */
  @Input() rowTracerDelays: number[] = [];

  /**
   * Direction for each COLUMN (vertical) tracer.
   *  1 = top → bottom (default)
   * -1 = bottom → top
   * Cycled if shorter than the number of column lines.
   */
  @Input() colTracerDirections: number[] = [];

  /**
   * Direction for each ROW (horizontal) tracer.
   *  1 = left → right (default)
   * -1 = right → left
   * Cycled if shorter than the number of row lines.
   */
  @Input() rowTracerDirections: number[] = [];

  // ── Internals ──────────────────────────────────────────────────────────────
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private dpr = 1;

  /** Cached RGB components of `lineColor` to avoid re-parsing every frame. */
  private lcR = 255;
  private lcG = 140;
  private lcB = 0;

  private W = 0;
  private H = 0;

  // Derived grid metrics
  private majorW = 0;
  private majorH = 0;
  private minorW = 0;
  private minorH = 0;
  private numMajorRows = 0;
  private numMinorCols = 0;
  private numMinorRows = 0;

  private rafId = 0;
  private lastTime = 0;
  private resizeObs?: ResizeObserver;

  // ── 'lines' mode state ────────────────────────────────────────────────────
  private colTracerStates: LineTracerState[] = [];
  private rowTracerStates: LineTracerState[] = [];
  /** Monotonically increasing time (seconds) — never reset on resize. */
  private globalTime = 0;

  // ── 'snake' / 'perimeter' mode state ──────────────────────────────────────
  private tracerPath: Point[] = [];
  private tracerSegLengths: number[] = [];
  private tracerTotalLength = 0;
  private tracerHeadDist = 0;

  // ── 'random-walk' mode state ───────────────────────────────────────────────
  private rwNode: MajorNode = { col: 0, row: 0 };
  private rwTarget: MajorNode = { col: 1, row: 0 };
  private rwDist = 0;
  private rwTrail: Point[] = [];
  private readonly rwMaxPoints = 300;

  // ── Lifecycle ─────────────────────────────────────────────────────────────

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.canvas = this.canvasRef.nativeElement;
    const ctx = this.canvas.getContext('2d');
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

  // ── Resize / metrics ──────────────────────────────────────────────────────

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
    this.majorH = this.majorW; // square major cells

    this.minorW = this.majorW / this.minorPerMajor;
    this.minorH = this.majorH / this.minorPerMajor;

    this.numMajorRows = Math.ceil(this.H / this.majorH);
    this.numMinorCols = this.majorCols * this.minorPerMajor;
    this.numMinorRows = Math.ceil(this.H / this.minorH);

    this.canvas.style.width = `${this.W}px`;
    this.canvas.style.height = `${this.H}px`;
    this.canvas.width = Math.round(this.W * this.dpr);
    this.canvas.height = Math.round(this.H * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  /**
   * Called on resize: update line lengths and add/remove tracers if
   * numMajorRows changed — without resetting globalTime or existing positions.
   */
  private onResizeUpdateTracers(): void {
    if (this.tracerMode !== 'lines') {
      this.initTracer();
      return;
    }

    const numCols = this.majorCols + 1;
    const numRows = this.numMajorRows + 1;

    // Grow col tracers if new lines appeared
    while (this.colTracerStates.length < numCols) {
      const i = this.colTracerStates.length;
      this.colTracerStates.push({
        rawPos:     0,
        headPos:    -this.tracerTailLength,
        speed:      this.pick(this.colTracerSpeeds,     i, this.tracerSpeed),
        delay:      this.pick(this.colTracerDelays,     i, 0),
        lineLength: this.H,
        direction:  this.pick(this.colTracerDirections, i, 1),
      });
    }
    this.colTracerStates.length = numCols;
    for (const s of this.colTracerStates) s.lineLength = this.H;

    // Grow row tracers
    while (this.rowTracerStates.length < numRows) {
      const i = this.rowTracerStates.length;
      this.rowTracerStates.push({
        rawPos:     0,
        headPos:    -this.tracerTailLength,
        speed:      this.pick(this.rowTracerSpeeds,     i, this.tracerSpeed),
        delay:      this.pick(this.rowTracerDelays,     i, 0),
        lineLength: this.W,
        direction:  this.pick(this.rowTracerDirections, i, 1),
      });
    }
    this.rowTracerStates.length = numRows;
    for (const s of this.rowTracerStates) s.lineLength = this.W;
  }

  // ── Tracer initialisation ─────────────────────────────────────────────────

  private initTracer(): void {
    switch (this.tracerMode) {
      case 'lines':
        this.initLineTracers();
        break;
      case 'snake':
        this.buildSnakePath();
        this.computePathMetrics();
        this.tracerHeadDist = 0;
        break;
      case 'perimeter':
        this.buildPerimeterPath();
        this.computePathMetrics();
        this.tracerHeadDist = 0;
        break;
      default: // random-walk
        this.rwNode = { col: 0, row: 0 };
        this.rwTarget = this.pickNextMajorNode(this.rwNode);
        this.rwDist = 0;
        this.rwTrail = [];
    }
  }

  private initLineTracers(): void {
    const numCols = this.majorCols + 1;
    const numRows = this.numMajorRows + 1;

    this.colTracerStates = Array.from({ length: numCols }, (_, i) => ({
      rawPos:     0,
      headPos:    -this.tracerTailLength,
      speed:      this.pick(this.colTracerSpeeds,      i, this.tracerSpeed),
      delay:      this.pick(this.colTracerDelays,      i, 0),
      lineLength: this.H,
      direction:  this.pick(this.colTracerDirections,  i, 1),
    }));

    this.rowTracerStates = Array.from({ length: numRows }, (_, i) => ({
      rawPos:     0,
      headPos:    -this.tracerTailLength,
      speed:      this.pick(this.rowTracerSpeeds,      i, this.tracerSpeed),
      delay:      this.pick(this.rowTracerDelays,      i, 0),
      lineLength: this.W,
      direction:  this.pick(this.rowTracerDirections,  i, 1),
    }));
  }

  // ── Snake / Perimeter paths ────────────────────────────────────────────────

  private buildSnakePath(): void {
    const pts: Point[] = [];
    const cols = Array.from({ length: this.majorCols + 1 }, (_, i) => i);
    const rows = Array.from({ length: this.numMajorRows + 1 }, (_, i) => i);

    for (let ri = 0; ri < rows.length; ri++) {
      const y = rows[ri] * this.majorH;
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

  // ── Grid drawing ──────────────────────────────────────────────────────────

  private drawGrid(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    ctx.save();
    ctx.strokeStyle = this.lineColor;

    // Minor lines — no glow
    ctx.globalAlpha = this.thinOpacity;
    ctx.lineWidth = this.thinLineWidth;
    ctx.shadowBlur = 0;
    ctx.beginPath();
    for (let c = 0; c <= this.numMinorCols; c++) {
      if (c % this.minorPerMajor === 0) continue;
      const x = this.snap(c * this.minorW);
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
    }
    for (let r = 0; r <= this.numMinorRows; r++) {
      if (r % this.minorPerMajor === 0) continue;
      const y = this.snap(r * this.minorH);
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();

    // Major lines — with glow
    ctx.globalAlpha = this.majorOpacity;
    ctx.lineWidth = this.majorLineWidth;
    ctx.shadowColor = this.lineColor;
    ctx.shadowBlur = this.glowBlur;
    ctx.beginPath();
    for (let c = 0; c <= this.majorCols; c++) {
      const x = this.snap(c * this.majorW);
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
    }
    for (let r = 0; r <= this.numMajorRows; r++) {
      const y = this.snap(r * this.majorH);
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();

    ctx.restore();
  }

  // ── Cross markers ─────────────────────────────────────────────────────────

  private drawCrosses(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.strokeStyle = this.lineColor;
    ctx.lineWidth = this.crossLineWidth;
    ctx.globalAlpha = this.crossOpacity;
    ctx.shadowColor = this.lineColor;
    ctx.shadowBlur = this.glowBlur * 0.8;
    ctx.lineCap = 'round';

    const half = this.crossSize / 2;
    ctx.beginPath();
    for (let c = 0; c <= this.majorCols; c += this.crossEveryX) {
      for (let r = 0; r <= this.numMajorRows; r += this.crossEveryY) {
        const x = c * this.majorW;
        const y = r * this.majorH;
        ctx.moveTo(x - half, y);
        ctx.lineTo(x + half, y);
        ctx.moveTo(x, y - half);
        ctx.lineTo(x, y + half);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // ── 'lines' mode: per-line tracers ────────────────────────────────────────

  private updateLineTracers(dt: number): void {
    this.globalTime += dt;

    for (const state of this.colTracerStates) {
      const active = this.globalTime - state.delay;
      if (active <= 0) continue;
      // Full cycle: enters from off-screen, traverses, exits off-screen
      const cycle = state.lineLength + 2 * this.tracerTailLength;
      state.rawPos = (active * state.speed) % cycle;
      state.headPos = state.direction === 1
        // forward: head starts at -tailLength (off-screen entry), exits at lineLength
        ? state.rawPos - this.tracerTailLength
        // reverse: head starts at lineLength+tailLength (off-screen), exits at -tailLength
        : (state.lineLength + this.tracerTailLength) - state.rawPos;
    }

    for (const state of this.rowTracerStates) {
      const active = this.globalTime - state.delay;
      if (active <= 0) continue;
      const cycle = state.lineLength + 2 * this.tracerTailLength;
      state.rawPos = (active * state.speed) % cycle;
      state.headPos = state.direction === 1
        ? state.rawPos - this.tracerTailLength
        : (state.lineLength + this.tracerTailLength) - state.rawPos;
    }
  }

  private drawLineTracers(ctx: CanvasRenderingContext2D): void {
    // Column (vertical) tracers
    for (let c = 0; c < this.colTracerStates.length; c++) {
      const state = this.colTracerStates[c];
      if (this.globalTime < state.delay) continue;
      this.drawVerticalTracer(ctx, c * this.majorW, state);
    }

    // Row (horizontal) tracers
    for (let r = 0; r < this.rowTracerStates.length; r++) {
      const state = this.rowTracerStates[r];
      if (this.globalTime < state.delay) continue;
      this.drawHorizontalTracer(ctx, r * this.majorH, state);
    }
  }

  /**
   * Draw one VERTICAL tracer on the column line at x = `lineX`.
   *
   * `state.headPos` can be < 0 (off-screen top) or > lineLength (off-screen bottom).
   * The tail tip is always `tracerTailLength` behind the head in the travel direction.
   *
   * Gradient: transparent at tail tip → bright at head  (always in travel direction).
   * 2 draw calls: fillRect for the body gradient + stroke for the bright head glow.
   */
  private drawVerticalTracer(
    ctx: CanvasRenderingContext2D,
    lineX: number,
    state: LineTracerState,
  ): void {
    const { headPos, direction: dir, lineLength } = state;
    const tailLen = this.tracerTailLength;

    // Tail tip is BEHIND the head in the direction of travel
    const tailTipY = dir === 1 ? headPos - tailLen : headPos + tailLen;

    // The segment occupies [min(headPos,tailTipY), max(headPos,tailTipY)]
    // For dir=1:  upper = tailTipY (dim),  lower = headPos (bright)
    // For dir=-1: upper = headPos  (bright), lower = tailTipY (dim)
    const segTop    = Math.min(headPos, tailTipY);
    const segBottom = Math.max(headPos, tailTipY);

    // Clip to viewport
    const visTop    = Math.max(0, segTop);
    const visBottom = Math.min(lineLength, segBottom);
    if (visBottom <= visTop) return;

    const half = this.tracerThickness / 2;
    const { lcR: r, lcG: g, lcB: b } = this;

    // Brightness at any y: distance ratio from tail tip toward head (0 → 1)
    const brightness = (y: number) =>
      Math.max(0, Math.min(1, dir === 1
        ? (y - tailTipY) / tailLen   // dir=1: 0 at tail tip (top), 1 at head (bottom)
        : (tailTipY - y) / tailLen,  // dir=-1: 0 at tail tip (bottom), 1 at head (top)
      ));

    const aTop    = brightness(visTop)    * this.tracerOpacity;
    const aBottom = brightness(visBottom) * this.tracerOpacity;

    // ── 1. Gradient body ─────────────────────────────────────────────────────
    ctx.save();
    const grad = ctx.createLinearGradient(lineX, visTop, lineX, visBottom);
    grad.addColorStop(0, `rgba(${r},${g},${b},${aTop.toFixed(3)})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},${aBottom.toFixed(3)})`);
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.fillRect(lineX - half, visTop, this.tracerThickness, visBottom - visTop);
    ctx.restore();

    // ── 2. Bright glowing head (only while head is on-screen) ─────────────────
    if (headPos >= 0 && headPos <= lineLength) {
      const glowLen  = Math.min(visBottom - visTop, tailLen * 0.22);
      // Head is at the BOTTOM for dir=1, at the TOP for dir=-1
      const glowFrom = dir === 1 ? headPos - glowLen : headPos;
      const glowTo   = dir === 1 ? headPos           : headPos + glowLen;

      ctx.save();
      ctx.globalAlpha = this.tracerOpacity;
      ctx.strokeStyle = this.lineColor;
      ctx.lineWidth   = this.tracerThickness + 1;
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

  /**
   * Draw one HORIZONTAL tracer on the row line at y = `lineY`.
   * Identical logic to `drawVerticalTracer`, transposed to the x axis.
   */
  private drawHorizontalTracer(
    ctx: CanvasRenderingContext2D,
    lineY: number,
    state: LineTracerState,
  ): void {
    const { headPos, direction: dir, lineLength } = state;
    const tailLen = this.tracerTailLength;

    const tailTipX = dir === 1 ? headPos - tailLen : headPos + tailLen;

    const segLeft  = Math.min(headPos, tailTipX);
    const segRight = Math.max(headPos, tailTipX);

    const visLeft  = Math.max(0, segLeft);
    const visRight = Math.min(lineLength, segRight);
    if (visRight <= visLeft) return;

    const half = this.tracerThickness / 2;
    const { lcR: r, lcG: g, lcB: b } = this;

    const brightness = (x: number) =>
      Math.max(0, Math.min(1, dir === 1
        ? (x - tailTipX) / tailLen
        : (tailTipX - x) / tailLen,
      ));

    const aLeft  = brightness(visLeft)  * this.tracerOpacity;
    const aRight = brightness(visRight) * this.tracerOpacity;

    // ── 1. Gradient body ─────────────────────────────────────────────────────
    ctx.save();
    const grad = ctx.createLinearGradient(visLeft, lineY, visRight, lineY);
    grad.addColorStop(0, `rgba(${r},${g},${b},${aLeft.toFixed(3)})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},${aRight.toFixed(3)})`);
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.fillRect(visLeft, lineY - half, visRight - visLeft, this.tracerThickness);
    ctx.restore();

    // ── 2. Bright glowing head ────────────────────────────────────────────────
    if (headPos >= 0 && headPos <= lineLength) {
      const glowLen  = Math.min(visRight - visLeft, tailLen * 0.22);
      const glowFrom = dir === 1 ? headPos - glowLen : headPos;
      const glowTo   = dir === 1 ? headPos           : headPos + glowLen;

      ctx.save();
      ctx.globalAlpha = this.tracerOpacity;
      ctx.strokeStyle = this.lineColor;
      ctx.lineWidth   = this.tracerThickness + 1;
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
    const total = this.tracerTotalLength;
    const head = this.tracerHeadDist;
    const tail = ((head - tailLen) % total + total) % total;

    const samples = 80;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = this.tracerThickness;

    for (let i = 0; i < samples; i++) {
      const t0 = i / samples;
      const p0 = this.pointAtDist((tail + t0 * tailLen) % total);
      const p1 = this.pointAtDist((tail + (i + 1) / samples * tailLen) % total);

      ctx.globalAlpha = t0 * this.tracerOpacity;
      ctx.strokeStyle = this.lineColor;
      ctx.shadowColor = this.lineColor;
      ctx.shadowBlur = this.tracerGlowBlur * t0;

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
        const a = this.tracerPath[i];
        const b = this.tracerPath[i + 1];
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
      const from = this.majorNodeToPoint(this.rwNode);
      const to = this.majorNodeToPoint(this.rwTarget);
      const segLen = Math.hypot(to.x - from.x, to.y - from.y);
      const leftInSeg = segLen - this.rwDist;

      if (remaining >= leftInSeg) {
        remaining -= leftInSeg;
        this.rwDist = 0;
        this.rwNode = { ...this.rwTarget };
        this.rwTarget = this.pickNextMajorNode(this.rwNode);
        this.rwTrail.push({ ...to });
      } else {
        this.rwDist += remaining;
        remaining = 0;
        const t = this.rwDist / segLen;
        this.rwTrail.push({
          x: from.x + (to.x - from.x) * t,
          y: from.y + (to.y - from.y) * t,
        });
      }

      if (this.rwTrail.length > this.rwMaxPoints) this.rwTrail.shift();
    }
  }

  private drawRandomWalkTracer(ctx: CanvasRenderingContext2D): void {
    const trail = this.rwTrail;
    if (trail.length < 2) return;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = this.tracerThickness;

    const n = trail.length;
    for (let i = 1; i < n; i++) {
      const t = i / n;
      ctx.globalAlpha = t * this.tracerOpacity;
      ctx.strokeStyle = this.lineColor;
      ctx.shadowColor = this.lineColor;
      ctx.shadowBlur = this.tracerGlowBlur * t;

      ctx.beginPath();
      ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
      ctx.lineTo(trail[i].x, trail[i].y);
      ctx.stroke();
    }

    ctx.restore();
  }

  // ── Vignette ──────────────────────────────────────────────────────────────

  private drawVignette(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    if (this.vignetteStrength <= 0) return;

    const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.72);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0)');
    grad.addColorStop(1, `rgba(0,0,0,${this.vignetteStrength})`);

    ctx.save();
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // ── Utilities ─────────────────────────────────────────────────────────────

  /** Half-pixel snap for crisp 1-px lines. */
  private snap(v: number): number {
    return Math.round(v) + 0.5;
  }

  /**
   * Pick value from an array by index with cycling and fallback.
   * If arr is empty → fallback. Otherwise → arr[index % arr.length].
   */
  private pick(arr: number[], index: number, fallback: number): number {
    return arr.length > 0 ? arr[index % arr.length] : fallback;
  }

  /**
   * Parse `lineColor` hex string into r/g/b integers and cache them.
   * Called once on init (and could be called again if lineColor changes).
   */
  private parseLineColor(): void {
    const hex = this.lineColor.replace('#', '');
    if (hex.length === 6) {
      this.lcR = parseInt(hex.substring(0, 2), 16);
      this.lcG = parseInt(hex.substring(2, 4), 16);
      this.lcB = parseInt(hex.substring(4, 6), 16);
    }
  }
}
