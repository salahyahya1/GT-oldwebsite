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

// function toNumArray(v: number[] | string): number[] {
//   if (Array.isArray(v)) return v;
//   try { return JSON.parse(v as string) as number[]; } catch { return []; }
// }

// @Component({
//   selector: 'app-gt-perspective-box',
//   standalone: true,
//   imports: [],
//   templateUrl: './gt-perspective-box.html',
//   styleUrl:    './gt-perspective-box.css',
// })
// export class GtPerspectiveBox implements AfterViewInit, OnChanges, OnDestroy {
//   @ViewChild('perspCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

//   // ── Back wall ─────────────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) cols = 8;
//   @Input({ transform: numberAttribute }) rows = 0;

//   // ── Floor face ────────────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) floorCols  = 0;
//   @Input({ transform: numberAttribute }) floorDepth = 0;

//   // ── Ceiling face ──────────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) ceilCols   = 0;
//   @Input({ transform: numberAttribute }) ceilDepth  = 0;

//   // ── Left wall face ────────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) leftRows   = 0;
//   @Input({ transform: numberAttribute }) leftDepth  = 0;

//   // ── Right wall face ───────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) rightRows  = 0;
//   @Input({ transform: numberAttribute }) rightDepth = 0;

//   // ── Face visibility ───────────────────────────────────────────────────────
//   @Input({ transform: booleanAttribute }) showFloor = true;
//   @Input({ transform: booleanAttribute }) showCeil  = true;
//   @Input({ transform: booleanAttribute }) showLeft  = true;
//   @Input({ transform: booleanAttribute }) showRight = true;
//   @Input({ transform: booleanAttribute }) showBack  = true;

//   // ── Perspective ───────────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) depthDivs = 10;
//   @Input({ transform: numberAttribute }) backRatio = 0.4;
//   @Input({ transform: numberAttribute }) vpXRatio  = 0.5;
//   @Input({ transform: numberAttribute }) vpYRatio  = 0.5;

//   // ── Lines ─────────────────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) thinLineWidth  = 0.5;
//   @Input({ transform: numberAttribute }) majorLineWidth = 1.2;
//   @Input({ transform: numberAttribute }) thinOpacity    = 0.25;
//   @Input({ transform: numberAttribute }) majorOpacity   = 0.9;

//   // ── Colors ────────────────────────────────────────────────────────────────
//   @Input() backgroundColor = '#0a0a0a';
//   @Input() lineColor        = '#ff8c00';

//   // ── Glow / Vignette ───────────────────────────────────────────────────────
//   @Input({ transform: numberAttribute }) glowBlur         = 8;
//   @Input({ transform: numberAttribute }) vignetteStrength = 0.65;

//   // ── Crosses ───────────────────────────────────────────────────────────────
//   @Input({ transform: booleanAttribute }) crossEnabled   = true;
//   @Input({ transform: numberAttribute  }) crossEveryX    = 1;
//   @Input({ transform: numberAttribute  }) crossEveryY    = 1;
//   @Input({ transform: numberAttribute  }) crossSize      = 14;
//   @Input({ transform: numberAttribute  }) crossLineWidth = 1.5;
//   @Input({ transform: numberAttribute  }) crossOpacity   = 0.8;

//   // ── Tracer ────────────────────────────────────────────────────────────────
//   @Input({ transform: booleanAttribute }) tracerEnabled     = true;
//   @Input({ transform: numberAttribute  }) tracerSpeed       = 220;
//   @Input({ transform: numberAttribute  }) tracerThickness   = 2.0;
//   @Input({ transform: numberAttribute  }) tracerGlowBlur    = 18;
//   @Input({ transform: numberAttribute  }) tracerOpacity     = 1.0;
//   @Input({ transform: numberAttribute  }) tracerTailLength  = 150;
//   @Input({ transform: numberAttribute  }) tracersPerLine     = 2;
//   @Input({ transform: booleanAttribute }) tracerRandomize    = true;
//   @Input({ transform: numberAttribute  }) tracerMinSpeed     = 100;
//   @Input({ transform: numberAttribute  }) tracerMaxSpeed     = 320;
//   @Input({ transform: numberAttribute  }) tracerMinTailRatio = 0.2;
//   @Input({ transform: numberAttribute  }) tracerMaxTailRatio = 0.9;
//   @Input({ transform: booleanAttribute }) tracerFullLine     = false;
//   @Input({ transform: toNumArray }) tracerDelays: number[] = [];

//   /**
//    * Cap the device pixel ratio used for the canvas.
//    * Default 1 — saves 4× GPU memory vs DPR=2 with no visible difference behind content.
//    * Set to 0 to use the native DPR.
//    */
//   @Input({ transform: numberAttribute }) maxDpr = 1;

//   // ── Internals ─────────────────────────────────────────────────────────────
//   private readonly platformId = inject(PLATFORM_ID);
//   private readonly hostRef    = inject(ElementRef<HTMLElement>);

//   private worker?: Worker;
//   private resizeObs?:       ResizeObserver;
//   private intersectionObs?: IntersectionObserver;
//   private workerReady = false;

//   // Stops the worker loop when the browser tab is hidden; restores when visible again.
//   private readonly onVisibilityChange = () =>
//     this.worker?.postMessage({ type: document.hidden ? 'hide' : 'show' });

//   // ── Lifecycle ─────────────────────────────────────────────────────────────

//   ngAfterViewInit(): void {
//     if (!isPlatformBrowser(this.platformId)) return;

//     const canvas    = this.canvasRef.nativeElement;
//     const offscreen = canvas.transferControlToOffscreen();

//     this.worker = new Worker(
//       new URL('./gt-perspective-box.worker', import.meta.url),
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
//       [offscreen],  // transfer ownership — canvas control moves to worker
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
//       cols: this.cols, rows: this.rows,
//       floorCols: this.floorCols, floorDepth: this.floorDepth,
//       ceilCols:  this.ceilCols,  ceilDepth:  this.ceilDepth,
//       leftRows:  this.leftRows,  leftDepth:  this.leftDepth,
//       rightRows: this.rightRows, rightDepth: this.rightDepth,
//       showFloor: this.showFloor, showCeil:  this.showCeil,
//       showLeft:  this.showLeft,  showRight: this.showRight, showBack: this.showBack,
//       depthDivs: this.depthDivs,
//       backRatio: this.backRatio, vpXRatio: this.vpXRatio, vpYRatio: this.vpYRatio,
//       thinLineWidth:  this.thinLineWidth,  majorLineWidth: this.majorLineWidth,
//       thinOpacity:    this.thinOpacity,    majorOpacity:   this.majorOpacity,
//       backgroundColor: this.backgroundColor, lineColor: this.lineColor,
//       glowBlur: this.glowBlur, vignetteStrength: this.vignetteStrength,
//       crossEnabled:   this.crossEnabled,   crossEveryX:    this.crossEveryX,
//       crossEveryY:    this.crossEveryY,    crossSize:      this.crossSize,
//       crossLineWidth: this.crossLineWidth, crossOpacity:   this.crossOpacity,
//       tracerEnabled:     this.tracerEnabled,     tracerSpeed:      this.tracerSpeed,
//       tracerThickness:   this.tracerThickness,   tracerGlowBlur:   this.tracerGlowBlur,
//       tracerOpacity:     this.tracerOpacity,     tracerTailLength: this.tracerTailLength,
//       tracersPerLine:    this.tracersPerLine,     tracerRandomize:  this.tracerRandomize,
//       tracerMinSpeed:    this.tracerMinSpeed,     tracerMaxSpeed:   this.tracerMaxSpeed,
//       tracerMinTailRatio: this.tracerMinTailRatio, tracerMaxTailRatio: this.tracerMaxTailRatio,
//       tracerFullLine:    this.tracerFullLine,     tracerDelays:     this.tracerDelays,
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

function toNumArray(v: number[] | string): number[] {
  if (Array.isArray(v)) return v;
  try { return JSON.parse(v as string) as number[]; } catch { return []; }
}

@Component({
  selector: 'app-gt-perspective-box',
  standalone: true,
  imports: [],
  templateUrl: './gt-perspective-box.html',
  styleUrl:    './gt-perspective-box.css',
})
export class GtPerspectiveBox implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('perspCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  // ── Back wall ─────────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) cols = 8;
  @Input({ transform: numberAttribute }) rows = 0;

  // ── Floor face ────────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) floorCols  = 0;
  @Input({ transform: numberAttribute }) floorDepth = 0;

  // ── Ceiling face ──────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) ceilCols   = 0;
  @Input({ transform: numberAttribute }) ceilDepth  = 0;

  // ── Left wall face ────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) leftRows   = 0;
  @Input({ transform: numberAttribute }) leftDepth  = 0;

  // ── Right wall face ───────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) rightRows  = 0;
  @Input({ transform: numberAttribute }) rightDepth = 0;

  // ── Face visibility ───────────────────────────────────────────────────────
  @Input({ transform: booleanAttribute }) showFloor = true;
  @Input({ transform: booleanAttribute }) showCeil  = true;
  @Input({ transform: booleanAttribute }) showLeft  = true;
  @Input({ transform: booleanAttribute }) showRight = true;
  @Input({ transform: booleanAttribute }) showBack  = true;

  // ── Perspective ───────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) depthDivs = 10;
  @Input({ transform: numberAttribute }) backRatio = 0.4;
  @Input({ transform: numberAttribute }) vpXRatio  = 0.5;
  @Input({ transform: numberAttribute }) vpYRatio  = 0.5;

  // ── Lines ─────────────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) thinLineWidth  = 0.5;
  @Input({ transform: numberAttribute }) majorLineWidth = 1.2;
  @Input({ transform: numberAttribute }) thinOpacity    = 0.25;
  @Input({ transform: numberAttribute }) majorOpacity   = 0.9;

  // ── Colors ────────────────────────────────────────────────────────────────
  @Input() backgroundColor = '#0a0a0a';
  @Input() lineColor        = '#ff8c00';

  // ── Glow / Vignette ───────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) glowBlur         = 8;
  @Input({ transform: numberAttribute }) vignetteStrength = 0.65;

  // ── Crosses ───────────────────────────────────────────────────────────────
  @Input({ transform: booleanAttribute }) crossEnabled   = true;
  @Input({ transform: numberAttribute  }) crossEveryX    = 1;
  @Input({ transform: numberAttribute  }) crossEveryY    = 1;
  @Input({ transform: numberAttribute  }) crossSize      = 14;
  @Input({ transform: numberAttribute  }) crossLineWidth = 1.5;
  @Input({ transform: numberAttribute  }) crossOpacity   = 0.8;

  // ── Tracer ────────────────────────────────────────────────────────────────
  @Input({ transform: booleanAttribute }) tracerEnabled     = true;
  @Input({ transform: numberAttribute  }) tracerSpeed       = 220;
  @Input({ transform: numberAttribute  }) tracerThickness   = 2.0;
  @Input({ transform: numberAttribute  }) tracerGlowBlur    = 18;
  @Input({ transform: numberAttribute  }) tracerOpacity     = 1.0;
  @Input({ transform: numberAttribute  }) tracerTailLength  = 150;
  @Input({ transform: numberAttribute  }) tracersPerLine     = 2;
  @Input({ transform: booleanAttribute }) tracerRandomize    = true;
  @Input({ transform: numberAttribute  }) tracerMinSpeed     = 100;
  @Input({ transform: numberAttribute  }) tracerMaxSpeed     = 320;
  @Input({ transform: numberAttribute  }) tracerMinTailRatio = 0.2;
  @Input({ transform: numberAttribute  }) tracerMaxTailRatio = 0.9;
  @Input({ transform: booleanAttribute }) tracerFullLine     = false;
  @Input({ transform: toNumArray }) tracerDelays: number[] = [];

  /**
   * Cap the device pixel ratio used for the canvas.
   * Default 1 — saves 4× GPU memory vs DPR=2 with no visible difference behind content.
   * Set to 0 to use the native DPR.
   */
  @Input({ transform: numberAttribute }) maxDpr = 1;

  // ── Internals ─────────────────────────────────────────────────────────────
  private readonly platformId = inject(PLATFORM_ID);
  private readonly hostRef    = inject(ElementRef<HTMLElement>);

  private worker?: Worker;
  private resizeObs?:       ResizeObserver;
  private intersectionObs?: IntersectionObserver;
  private workerReady = false;

  // Stops the worker loop when the browser tab is hidden; restores when visible again.
  private readonly onVisibilityChange = () =>
    this.worker?.postMessage({ type: document.hidden ? 'hide' : 'show' });

  // ✅ measure size in a way that is NOT affected by transforms/perspective
  private measureHost(): { W: number; H: number } {
    const el = this.hostRef.nativeElement;

    // layout size (stable)
    let W = el.clientWidth;
    let H = el.clientHeight;

    // fallback
    if (!W || !H) {
      W = el.offsetWidth;
      H = el.offsetHeight;
    }

    // last resort (rare)
    if (!W || !H) {
      const r = el.getBoundingClientRect();
      W = r.width;
      H = r.height;
    }

    return { W: Math.max(1, W), H: Math.max(1, H) };
  }

  // ── Lifecycle ─────────────────────────────────────────────────────────────
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const canvas    = this.canvasRef.nativeElement;
    const offscreen = canvas.transferControlToOffscreen();

    this.worker = new Worker(
      new URL('./gt-perspective-box.worker', import.meta.url),
      { type: 'module' },
    );

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ✅ IMPORTANT: do NOT use getBoundingClientRect() here (projected size under 3D)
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
      [offscreen], // transfer ownership — canvas control moves to worker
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

      // ✅ contentRect = layout size (stable, not projected)
      const W = Math.max(1, entry?.contentRect?.width  ?? this.hostRef.nativeElement.clientWidth ?? 1);
      const H = Math.max(1, entry?.contentRect?.height ?? this.hostRef.nativeElement.clientHeight ?? 1);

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
      cols: this.cols, rows: this.rows,
      floorCols: this.floorCols, floorDepth: this.floorDepth,
      ceilCols:  this.ceilCols,  ceilDepth:  this.ceilDepth,
      leftRows:  this.leftRows,  leftDepth:  this.leftDepth,
      rightRows: this.rightRows, rightDepth: this.rightDepth,

      showFloor: this.showFloor,
      showCeil:  this.showCeil,
      showLeft:  this.showLeft,
      showRight: this.showRight,
      showBack:  this.showBack,

      depthDivs: this.depthDivs,
      backRatio: this.backRatio,
      vpXRatio:  this.vpXRatio,
      vpYRatio:  this.vpYRatio,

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

      tracerEnabled:      this.tracerEnabled,
      tracerSpeed:        this.tracerSpeed,
      tracerThickness:    this.tracerThickness,
      tracerGlowBlur:     this.tracerGlowBlur,
      tracerOpacity:      this.tracerOpacity,
      tracerTailLength:   this.tracerTailLength,

      tracersPerLine:     this.tracersPerLine,
      tracerRandomize:    this.tracerRandomize,
      tracerMinSpeed:     this.tracerMinSpeed,
      tracerMaxSpeed:     this.tracerMaxSpeed,
      tracerMinTailRatio: this.tracerMinTailRatio,
      tracerMaxTailRatio: this.tracerMaxTailRatio,
      tracerFullLine:     this.tracerFullLine,
      tracerDelays:       this.tracerDelays,

      maxDpr: this.maxDpr,
    };
  }
}