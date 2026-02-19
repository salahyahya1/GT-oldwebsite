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

export type TracerMode = 'snake' | 'random-walk' | 'perimeter';

interface Point {
  x: number;
  y: number;
}

interface MajorNode {
  col: number; // index in major-cell units  [0 .. majorCols]
  row: number; // index in major-cell units  [0 .. numMajorRows]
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
  /** How many big (major) squares across the full viewport width. */
  @Input() majorCols = 5;
  /** How many minor cells subdivide each major cell (same in both axes). */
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

  // ── Crosses (at major-cell intersections) ──────────────────────────────────
  /** Show (+) markers at major-grid intersections. */
  @Input() crossEnabled = true;
  /** Show a cross every N major columns (1 = every intersection). */
  @Input() crossEveryX = 1;
  /** Show a cross every N major rows (1 = every intersection). */
  @Input() crossEveryY = 1;
  @Input() crossSize = 14;
  @Input() crossLineWidth = 1.5;
  @Input() crossOpacity = 0.75;

  // ── Tracer (moves ONLY on major-grid lines) ────────────────────────────────
  @Input() tracerEnabled = true;
  @Input() tracerSpeed = 220;        // px / second
  @Input() tracerThickness = 2.5;
  @Input() tracerGlowBlur = 22;
  @Input() tracerOpacity = 1.0;
  @Input() tracerTailLength = 280;   // tail length in px
  @Input() tracerMode: TracerMode = 'random-walk';

  // ── Internals ──────────────────────────────────────────────────────────────
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private dpr = 1;

  // Viewport size (CSS pixels)
  private W = 0;
  private H = 0;

  // Major cell dimensions (square: majorH == majorW)
  private majorW = 0;
  private majorH = 0;

  // Minor cell dimensions
  private minorW = 0;
  private minorH = 0;

  // Derived counts
  private numMajorRows = 0;   // ceil(H / majorH) – last row may be clipped
  private numMinorCols = 0;   // majorCols * minorPerMajor
  private numMinorRows = 0;   // ceil(H / minorH)

  private rafId = 0;
  private lastTime = 0;
  private resizeObs?: ResizeObserver;

  // ── Snake / perimeter path state ───────────────────────────────────────────
  private tracerPath: Point[] = [];
  private tracerSegLengths: number[] = [];
  private tracerTotalLength = 0;
  private tracerHeadDist = 0;

  // ── Random-walk state (major-grid nodes) ───────────────────────────────────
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
      this.initTracer();
    });
    this.resizeObs.observe(document.documentElement);
  }

  private resize(): void {
    this.W = window.innerWidth;
    this.H = window.innerHeight;

    // Major cell is a SQUARE whose width = W / majorCols
    this.majorW = this.W / this.majorCols;
    this.majorH = this.majorW; // ← square

    this.minorW = this.majorW / this.minorPerMajor;
    this.minorH = this.majorH / this.minorPerMajor;

    // How many major rows fit (last one might be clipped by the canvas edge)
    this.numMajorRows = Math.ceil(this.H / this.majorH);

    // Total minor-cell counts (go a bit beyond viewport so bottom edge is drawn)
    this.numMinorCols = this.majorCols * this.minorPerMajor;
    this.numMinorRows = Math.ceil(this.H / this.minorH);

    // Resize canvas
    this.canvas.style.width = `${this.W}px`;
    this.canvas.style.height = `${this.H}px`;
    this.canvas.width = Math.round(this.W * this.dpr);
    this.canvas.height = Math.round(this.H * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  // ── Tracer initialisation ─────────────────────────────────────────────────

  private initTracer(): void {
    if (this.tracerMode === 'snake') {
      this.buildSnakePath();
      this.computePathMetrics();
      this.tracerHeadDist = 0;
    } else if (this.tracerMode === 'perimeter') {
      this.buildPerimeterPath();
      this.computePathMetrics();
      this.tracerHeadDist = 0;
    } else {
      // random-walk: reset walker to origin
      this.rwNode = { col: 0, row: 0 };
      this.rwTarget = this.pickNextMajorNode(this.rwNode);
      this.rwDist = 0;
      this.rwTrail = [];
    }
  }

  // ── Snake path (along major grid) ─────────────────────────────────────────

  private buildSnakePath(): void {
    const pts: Point[] = [];
    const cols = Array.from({ length: this.majorCols + 1 }, (_, i) => i);
    const rows = Array.from({ length: this.numMajorRows + 1 }, (_, i) => i);

    for (let ri = 0; ri < rows.length; ri++) {
      const y = rows[ri] * this.majorH;
      const cArr = ri % 2 === 0 ? cols : [...cols].reverse();

      for (const c of cArr) {
        pts.push({ x: c * this.majorW, y });
      }

      if (ri < rows.length - 1) {
        const lastX = cArr[cArr.length - 1] * this.majorW;
        pts.push({ x: lastX, y: rows[ri + 1] * this.majorH });
      }
    }

    this.tracerPath = pts;
  }

  // ── Perimeter path (along major grid boundary) ────────────────────────────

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

  // ── Random-walk on MAJOR nodes only ───────────────────────────────────────

  private pickNextMajorNode(from: MajorNode): MajorNode {
    const dirs: MajorNode[] = [];
    if (from.col > 0)               dirs.push({ col: from.col - 1, row: from.row });
    if (from.col < this.majorCols)  dirs.push({ col: from.col + 1, row: from.row });
    if (from.row > 0)               dirs.push({ col: from.col, row: from.row - 1 });
    if (from.row < this.numMajorRows) dirs.push({ col: from.col, row: from.row + 1 });
    return dirs[Math.floor(Math.random() * dirs.length)];
  }

  /** Map a major-grid node index → canvas coordinates. */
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
      if (this.tracerMode === 'random-walk') {
        this.updateRandomWalk(dt);
        this.drawRandomWalkTracer(ctx);
      } else {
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

    // ── Minor lines (no glow) ─────────────────────────────────────────────────
    ctx.globalAlpha = this.thinOpacity;
    ctx.lineWidth = this.thinLineWidth;
    ctx.shadowBlur = 0;

    ctx.beginPath();
    for (let c = 0; c <= this.numMinorCols; c++) {
      // skip positions that land exactly on a major line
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

    // ── Major lines (with glow) ───────────────────────────────────────────────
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

  // ── Cross markers at major intersections ──────────────────────────────────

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

  // ── Path tracer (snake / perimeter) ───────────────────────────────────────

  private updatePathTracer(dt: number): void {
    this.tracerHeadDist += this.tracerSpeed * dt;
    if (this.tracerHeadDist > this.tracerTotalLength) {
      this.tracerHeadDist -= this.tracerTotalLength;
    }
  }

  private drawPathTracer(ctx: CanvasRenderingContext2D): void {
    if (this.tracerPath.length < 2 || this.tracerTotalLength === 0) return;

    const tailLen = this.tracerTailLength;
    const head = this.tracerHeadDist;
    const total = this.tracerTotalLength;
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

  // ── Random-walk tracer on major grid ──────────────────────────────────────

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
      const t = i / n; // 0 = oldest (tail), 1 = newest (head)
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

  // ── Utility ───────────────────────────────────────────────────────────────

  /** Half-pixel snap for crisp 1-px lines. */
  private snap(v: number): number {
    return Math.round(v) + 0.5;
  }
}
