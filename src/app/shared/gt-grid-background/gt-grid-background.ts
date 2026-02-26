// import {
//   AfterViewInit,
//   Component,
//   ElementRef,
//   Input,
//   OnChanges,
//   OnDestroy,
//   PLATFORM_ID,
//   ViewChild,
//   booleanAttribute,
//   inject,
//   numberAttribute,
// } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';

// export type TracerMode = 'lines' | 'snake' | 'random-walk' | 'perimeter';

// function toNumArray(v: number[] | string): number[] {
//   if (Array.isArray(v)) return v;
//   try { return JSON.parse(v as string) as number[]; } catch { return []; }
// }

// @Component({
//   selector: 'app-gt-grid-background',
//   standalone: true,
//   imports: [],
//   templateUrl: './gt-grid-background.html',
//   styleUrl: './gt-grid-background.css',
// })
// export class GtGridBackground implements AfterViewInit, OnChanges, OnDestroy {
//   @ViewChild('bgCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

//   // ── Grid ──────────────────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) majorCols     = 5;
//   @Input({ transform: numberAttribute }) minorPerMajor = 5;

//   // ── Lines ─────────────────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) thinLineWidth  = 0.5;
//   @Input({ transform: numberAttribute }) majorLineWidth = 1.5;
//   @Input({ transform: numberAttribute }) thinOpacity    = 0.12;
//   @Input({ transform: numberAttribute }) majorOpacity   = 0.55;

//   // ── Colors ────────────────────────────────────────────────────────────────
//   @Input() backgroundColor = '#050505';
//   @Input() lineColor        = '#ff8c00';

//   // ── Glow / Vignette ───────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) glowBlur         = 10;
//   @Input({ transform: numberAttribute }) vignetteStrength = 0.65;

//   // ── Crosses ───────────────────────────────────────────────────────────────
//   @Input({ transform: booleanAttribute }) crossEnabled   = true;
//   @Input({ transform: numberAttribute  }) crossEveryX    = 1;
//   @Input({ transform: numberAttribute  }) crossEveryY    = 1;
//   @Input({ transform: numberAttribute  }) crossSize      = 22;
//   @Input({ transform: numberAttribute  }) crossLineWidth = 1.5;
//   @Input({ transform: numberAttribute  }) crossOpacity   = 0.8;

//   // ── Tracer — global ───────────────────────────────────────────────────────
//   @Input({ transform: booleanAttribute }) tracerEnabled   = true;
//   @Input() tracerMode: TracerMode = 'lines';
//   @Input({ transform: numberAttribute }) tracerSpeed      = 220;
//   @Input({ transform: numberAttribute }) tracerThickness  = 2.5;
//   @Input({ transform: numberAttribute }) tracerGlowBlur   = 22;
//   @Input({ transform: numberAttribute }) tracerOpacity    = 1.0;
//   @Input({ transform: numberAttribute }) tracerTailLength = 300;

//   // ── Tracer — 'lines' mode per-line overrides ──────────────────────────────
//   @Input({ transform: toNumArray }) colTracerSpeeds:     number[] = [];
//   @Input({ transform: toNumArray }) colTracerDelays:     number[] = [];
//   @Input({ transform: toNumArray }) colTracerDirections: number[] = [];
//   @Input({ transform: toNumArray }) rowTracerSpeeds:     number[] = [];
//   @Input({ transform: toNumArray }) rowTracerDelays:     number[] = [];
//   @Input({ transform: toNumArray }) rowTracerDirections: number[] = [];

//   // ── Tracer — multi-instance / random behaviour ────────────────────────────
//   @Input({ transform: numberAttribute  }) tracersPerLine     = 2;
//   @Input({ transform: booleanAttribute }) tracerRandomize    = true;
//   @Input({ transform: numberAttribute  }) tracerMinSpeed     = 120;
//   @Input({ transform: numberAttribute  }) tracerMaxSpeed     = 380;
//   @Input({ transform: numberAttribute  }) tracerMinTailRatio = 0.15;
//   @Input({ transform: numberAttribute  }) tracerMaxTailRatio = 1.0;
//   @Input({ transform: booleanAttribute }) tracerFullLine     = false;

//   /** Cap the device pixel ratio. Default 1 — saves 4× GPU memory vs DPR=2. Set to 0 for native DPR. */
//   @Input({ transform: numberAttribute }) maxDpr = 1;

//   // ── Internals ─────────────────────────────────────────────────────────────
//   private readonly platformId = inject(PLATFORM_ID);
//   private readonly hostRef    = inject(ElementRef<HTMLElement>);

//   private worker?: Worker;
//   private resizeObs?:       ResizeObserver;
//   private intersectionObs?: IntersectionObserver;
//   private workerReady = false;

//   private readonly onVisibilityChange = () =>
//     this.worker?.postMessage({ type: document.hidden ? 'hide' : 'show' });

//   // ── Lifecycle ─────────────────────────────────────────────────────────────

//   ngAfterViewInit(): void {
//     if (!isPlatformBrowser(this.platformId)) return;

//     const canvas    = this.canvasRef.nativeElement;
//     const offscreen = canvas.transferControlToOffscreen();

//     this.worker = new Worker(
//       new URL('./gt-grid-background.worker', import.meta.url),
//       { type: 'module' },
//     );

//     const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//     const r = this.hostRef.nativeElement.getBoundingClientRect();

//     this.worker.postMessage(
//       {
//         type: 'init',
//         canvas: offscreen,
//         config: { ...this.getConfig(), tracerEnabled: this.tracerEnabled && !reducedMotion },
//         W: r.width,
//         H: r.height,
//         dpr: window.devicePixelRatio || 1,
//       },
//       [offscreen],
//     );

//     this.workerReady = true;
//     this.setupResize();
//     this.setupVisibility();
//     document.addEventListener('visibilitychange', this.onVisibilityChange);
//   }

//   ngOnChanges(): void {
//     if (!this.workerReady) return;
//     this.worker?.postMessage({ type: 'config', config: this.getConfig() });
//   }

//   ngOnDestroy(): void {
//     if (!isPlatformBrowser(this.platformId)) return;
//     this.worker?.terminate();
//     this.resizeObs?.disconnect();
//     this.intersectionObs?.disconnect();
//     document.removeEventListener('visibilitychange', this.onVisibilityChange);
//   }

//   // ── Observers ─────────────────────────────────────────────────────────────

//   private setupResize(): void {
//     this.resizeObs = new ResizeObserver(() => {
//       const r = this.hostRef.nativeElement.getBoundingClientRect();
//       this.worker?.postMessage({
//         type: 'resize',
//         W: r.width,
//         H: r.height,
//         dpr: window.devicePixelRatio || 1,
//       });
//     });
//     this.resizeObs.observe(this.hostRef.nativeElement);
//   }

//   private setupVisibility(): void {
//     this.intersectionObs = new IntersectionObserver(([entry]) => {
//       this.worker?.postMessage({ type: entry.isIntersecting ? 'resume' : 'pause' });
//     });
//     this.intersectionObs.observe(this.hostRef.nativeElement);
//   }

//   // ── Config snapshot ───────────────────────────────────────────────────────

//   private getConfig() {
//     return {
//       majorCols:     this.majorCols,
//       minorPerMajor: this.minorPerMajor,
//       thinLineWidth:  this.thinLineWidth,  majorLineWidth: this.majorLineWidth,
//       thinOpacity:    this.thinOpacity,    majorOpacity:   this.majorOpacity,
//       backgroundColor: this.backgroundColor, lineColor: this.lineColor,
//       glowBlur: this.glowBlur, vignetteStrength: this.vignetteStrength,
//       crossEnabled:   this.crossEnabled,   crossEveryX:    this.crossEveryX,
//       crossEveryY:    this.crossEveryY,    crossSize:      this.crossSize,
//       crossLineWidth: this.crossLineWidth, crossOpacity:   this.crossOpacity,
//       tracerEnabled:   this.tracerEnabled, tracerMode:     this.tracerMode,
//       tracerSpeed:     this.tracerSpeed,   tracerThickness: this.tracerThickness,
//       tracerGlowBlur:  this.tracerGlowBlur, tracerOpacity:  this.tracerOpacity,
//       tracerTailLength: this.tracerTailLength,
//       colTracerSpeeds:     this.colTracerSpeeds,
//       colTracerDelays:     this.colTracerDelays,
//       colTracerDirections: this.colTracerDirections,
//       rowTracerSpeeds:     this.rowTracerSpeeds,
//       rowTracerDelays:     this.rowTracerDelays,
//       rowTracerDirections: this.rowTracerDirections,
//       tracersPerLine:    this.tracersPerLine,  tracerRandomize:  this.tracerRandomize,
//       tracerMinSpeed:    this.tracerMinSpeed,  tracerMaxSpeed:   this.tracerMaxSpeed,
//       tracerMinTailRatio: this.tracerMinTailRatio, tracerMaxTailRatio: this.tracerMaxTailRatio,
//       tracerFullLine:    this.tracerFullLine,
//       maxDpr:            this.maxDpr,
//     };
//   }
// }
import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  booleanAttribute,
  inject,
  numberAttribute,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type TracerMode = 'lines' | 'snake' | 'random-walk' | 'perimeter';

function toNumArray(v: number[] | string): number[] {
  if (Array.isArray(v)) return v;
  try { return JSON.parse(v as string) as number[]; } catch { return []; }
}

@Component({
  selector: 'app-gt-grid-background',
  standalone: true,
  imports: [],
  templateUrl: './gt-grid-background.html',
  styleUrl: './gt-grid-background.css',
})
export class GtGridBackground implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('bgCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  // ── Grid ──────────────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) majorCols     = 5;
  @Input({ transform: numberAttribute }) minorPerMajor = 5;

  // ── Lines ─────────────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) thinLineWidth  = 0.5;
  @Input({ transform: numberAttribute }) majorLineWidth = 1.5;
  @Input({ transform: numberAttribute }) thinOpacity    = 0.12;
  @Input({ transform: numberAttribute }) majorOpacity   = 0.55;

  // ── Colors ────────────────────────────────────────────────────────────────
  @Input() backgroundColor = '#050505';
  @Input() lineColor        = '#ff8c00';

  // ── Glow / Vignette ───────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) glowBlur         = 10;
  @Input({ transform: numberAttribute }) vignetteStrength = 0.65;

  // ── Crosses ───────────────────────────────────────────────────────────────
  @Input({ transform: booleanAttribute }) crossEnabled   = true;
  @Input({ transform: numberAttribute  }) crossEveryX    = 1;
  @Input({ transform: numberAttribute  }) crossEveryY    = 1;
  @Input({ transform: numberAttribute  }) crossSize      = 22;
  @Input({ transform: numberAttribute  }) crossLineWidth = 1.5;
  @Input({ transform: numberAttribute  }) crossOpacity   = 0.8;

  // ── Tracer — global ───────────────────────────────────────────────────────
  @Input({ transform: booleanAttribute }) tracerEnabled   = true;
  @Input() tracerMode: TracerMode = 'lines';
  @Input({ transform: numberAttribute }) tracerSpeed      = 220;
  @Input({ transform: numberAttribute }) tracerThickness  = 2.5;
  @Input({ transform: numberAttribute }) tracerGlowBlur   = 22;
  @Input({ transform: numberAttribute }) tracerOpacity    = 1.0;
  @Input({ transform: numberAttribute }) tracerTailLength = 300;

  // ── Tracer — 'lines' mode per-line overrides ──────────────────────────────
  @Input({ transform: toNumArray }) colTracerSpeeds:     number[] = [];
  @Input({ transform: toNumArray }) colTracerDelays:     number[] = [];
  @Input({ transform: toNumArray }) colTracerDirections: number[] = [];
  @Input({ transform: toNumArray }) rowTracerSpeeds:     number[] = [];
  @Input({ transform: toNumArray }) rowTracerDelays:     number[] = [];
  @Input({ transform: toNumArray }) rowTracerDirections: number[] = [];

  // ── Tracer — multi-instance / random behaviour ────────────────────────────
  @Input({ transform: numberAttribute  }) tracersPerLine     = 2;
  @Input({ transform: booleanAttribute }) tracerRandomize    = true;
  @Input({ transform: numberAttribute  }) tracerMinSpeed     = 120;
  @Input({ transform: numberAttribute  }) tracerMaxSpeed     = 380;
  @Input({ transform: numberAttribute  }) tracerMinTailRatio = 0.15;
  @Input({ transform: numberAttribute  }) tracerMaxTailRatio = 1.0;
  @Input({ transform: booleanAttribute }) tracerFullLine     = false;

  /** Cap the device pixel ratio. Default 1 — saves 4× GPU memory vs DPR=2. Set to 0 for native DPR. */
  @Input({ transform: numberAttribute }) maxDpr = 1;

  // ── Internals ─────────────────────────────────────────────────────────────
  private readonly platformId = inject(PLATFORM_ID);
  private readonly hostRef    = inject(ElementRef<HTMLElement>);

  private worker?: Worker;
  private resizeObs?:       ResizeObserver;
  private intersectionObs?: IntersectionObserver;
  private workerReady = false;

  private readonly onVisibilityChange = () =>
    this.worker?.postMessage({ type: document.hidden ? 'hide' : 'show' });

  // ✅ helper: قياس ثابت غير متأثر بالـ transforms
  private measureHost(): { W: number; H: number } {
    const el = this.hostRef.nativeElement;

    // clientWidth/clientHeight = layout size (مش projected size)
    let W = el.clientWidth;
    let H = el.clientHeight;

    // fallback
    if (!W || !H) {
      W = el.offsetWidth;
      H = el.offsetHeight;
    }

    // آخر حل (لو لسه 0) — نادرًا
    if (!W || !H) {
      const r = el.getBoundingClientRect();
      W = r.width;
      H = r.height;
    }

    return { W, H };
  }

  // ── Lifecycle ─────────────────────────────────────────────────────────────
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const canvas    = this.canvasRef.nativeElement;
    const offscreen = canvas.transferControlToOffscreen();

    this.worker = new Worker(
      new URL('./gt-grid-background.worker', import.meta.url),
      { type: 'module' },
    );

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ✅ ثابت (غير متأثر بالـ 3D/perspective)
    const { W, H } = this.measureHost();

    this.worker.postMessage(
      {
        type: 'init',
        canvas: offscreen,
        config: { ...this.getConfig(), tracerEnabled: this.tracerEnabled && !reducedMotion },
        W,
        H,
        dpr: window.devicePixelRatio || 1,
      },
      [offscreen],
    );

    this.workerReady = true;
    this.setupResize();
    this.setupVisibility();
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  ngOnChanges(): void {
    if (!this.workerReady) return;
    this.worker?.postMessage({ type: 'config', config: this.getConfig() });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.worker?.terminate();
    this.resizeObs?.disconnect();
    this.intersectionObs?.disconnect();
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
  }

  // ── Observers ─────────────────────────────────────────────────────────────
  private setupResize(): void {
    this.resizeObs = new ResizeObserver((entries) => {
      const entry = entries[0];
      // ✅ contentRect برضه layout size ومش بيتأثر بالـ transform
      const W = entry?.contentRect?.width  ?? this.hostRef.nativeElement.clientWidth;
      const H = entry?.contentRect?.height ?? this.hostRef.nativeElement.clientHeight;

      this.worker?.postMessage({
        type: 'resize',
        W,
        H,
        dpr: window.devicePixelRatio || 1,
      });
    });

    this.resizeObs.observe(this.hostRef.nativeElement);
  }

  private setupVisibility(): void {
    this.intersectionObs = new IntersectionObserver(([entry]) => {
      this.worker?.postMessage({ type: entry.isIntersecting ? 'resume' : 'pause' });
    });
    this.intersectionObs.observe(this.hostRef.nativeElement);
  }

  // ── Config snapshot ───────────────────────────────────────────────────────
  private getConfig() {
    return {
      majorCols:     this.majorCols,
      minorPerMajor: this.minorPerMajor,

      thinLineWidth:  this.thinLineWidth,
      majorLineWidth: this.majorLineWidth,
      thinOpacity:    this.thinOpacity,
      majorOpacity:   this.majorOpacity,

      backgroundColor: this.backgroundColor,
      lineColor:       this.lineColor,

      glowBlur:         this.glowBlur,
      vignetteStrength: this.vignetteStrength,

      crossEnabled:   this.crossEnabled,
      crossEveryX:    this.crossEveryX,
      crossEveryY:    this.crossEveryY,
      crossSize:      this.crossSize,
      crossLineWidth: this.crossLineWidth,
      crossOpacity:   this.crossOpacity,

      tracerEnabled:    this.tracerEnabled,
      tracerMode:       this.tracerMode,
      tracerSpeed:      this.tracerSpeed,
      tracerThickness:  this.tracerThickness,
      tracerGlowBlur:   this.tracerGlowBlur,
      tracerOpacity:    this.tracerOpacity,
      tracerTailLength: this.tracerTailLength,

      colTracerSpeeds:     this.colTracerSpeeds,
      colTracerDelays:     this.colTracerDelays,
      colTracerDirections: this.colTracerDirections,

      rowTracerSpeeds:     this.rowTracerSpeeds,
      rowTracerDelays:     this.rowTracerDelays,
      rowTracerDirections: this.rowTracerDirections,

      tracersPerLine:     this.tracersPerLine,
      tracerRandomize:    this.tracerRandomize,
      tracerMinSpeed:     this.tracerMinSpeed,
      tracerMaxSpeed:     this.tracerMaxSpeed,
      tracerMinTailRatio: this.tracerMinTailRatio,
      tracerMaxTailRatio: this.tracerMaxTailRatio,
      tracerFullLine:     this.tracerFullLine,

      maxDpr: this.maxDpr,
    };
  }
}
