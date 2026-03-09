import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  PLATFORM_ID,
  SimpleChanges,
  ViewChild,
  booleanAttribute,
  inject,
  numberAttribute,
} from '@angular/core';
import { isPlatformBrowser, NgFor, NgIf } from '@angular/common';

function toNumArray(v: number[] | string): number[] {
  if (Array.isArray(v)) return v;
  try { return JSON.parse(v as string) as number[]; } catch { return []; }
}

interface CrossPos { x: number; y: number; }
interface TracerRef { el: HTMLElement; tween: any; }

@Component({
  selector: 'app-gt-css-perspective-box',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './gt-css-perspective-box.html',
  styleUrl: './gt-css-perspective-box.css',
})
export class GtCssPerspectiveBox implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('scene') sceneRef!: ElementRef<HTMLElement>;
  @ViewChild('room') roomRef!: ElementRef<HTMLElement>;
  @ViewChild('faceBack') faceBackRef!: ElementRef<HTMLElement>;
  @ViewChild('faceFloor') faceFloorRef!: ElementRef<HTMLElement>;
  @ViewChild('faceCeil') faceCeilRef!: ElementRef<HTMLElement>;
  @ViewChild('faceLeft') faceLeftRef!: ElementRef<HTMLElement>;
  @ViewChild('faceRight') faceRightRef!: ElementRef<HTMLElement>;

  // ── Back wall ─────────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) minorPerMajor = 3;
  @Input({ transform: numberAttribute }) cols = 8;
  @Input({ transform: numberAttribute }) rows = 0;

  // ── Floor face ────────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) floorCols  = 0;
  @Input({ transform: numberAttribute }) floorDepth = 0;
  @Input({ transform: numberAttribute }) ceilCols   = 0;
  @Input({ transform: numberAttribute }) ceilDepth  = 0;

  // ── Left / Right ──────────────────────────────────────────────────────────
  @Input({ transform: numberAttribute }) leftRows   = 0;
  @Input({ transform: numberAttribute }) leftCols   = 0;
  @Input({ transform: numberAttribute }) leftDepth  = 0;
  @Input({ transform: numberAttribute }) rightRows  = 0;
  @Input({ transform: numberAttribute }) rightCols  = 0;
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
  @Input() lineColor       = '#ff8c00';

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
  @Input({ transform: numberAttribute  }) crossColFrom   = 0;
  @Input({ transform: numberAttribute  }) crossColTo     = -1;
  @Input({ transform: numberAttribute  }) crossRowFrom   = 0;
  @Input({ transform: numberAttribute  }) crossRowTo     = -1;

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
  @Input({ transform: numberAttribute }) maxDpr = 1;

  // ── Internal state ────────────────────────────────────────────────────────
  private readonly platformId = inject(PLATFORM_ID);
  private readonly hostRef    = inject(ElementRef<HTMLElement>);
  private readonly cdr        = inject(ChangeDetectorRef);
  private resizeObs?: ResizeObserver;

  crosses: CrossPos[] = [];
  _rows = 4;

  private bw = 0;
  private bh = 0;
  private depth = 0;
  private cellSize = 0;
  private camZValue = 800;
  private W = 0;
  private H = 0;

  private tracerRefs: TracerRef[] = [];
  private gsapModule: any;
  private ready = false;

  // ── Lifecycle ─────────────────────────────────────────────────────────────
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.ready = true;
    this.measureAndBuild();
    this.setupResize();
  }

  ngOnChanges(_changes: SimpleChanges): void {
    if (!this.ready) return;
    this.measureAndBuild();
  }

  ngOnDestroy(): void {
    this.resizeObs?.disconnect();
    this.killTracers();
  }

  setCamera(zoom: number, panX = 0, panY = 0): void {
    if (!this.roomRef) return;
    const el = this.roomRef.nativeElement;
    el.style.transform =
      `translate(-50%, -50%) translate3d(${panX}px, ${panY}px, 0) scale3d(${zoom}, ${zoom}, ${zoom})`;
  }

  // ── Resize observer ───────────────────────────────────────────────────────
  private setupResize(): void {
    this.resizeObs = new ResizeObserver(() => this.measureAndBuild());
    this.resizeObs.observe(this.hostRef.nativeElement);
  }

  // ── Core layout computation ───────────────────────────────────────────────
  private measureAndBuild(): void {
    const el = this.hostRef.nativeElement;
    this.W = el.clientWidth || 1;
    this.H = el.clientHeight || 1;

    this.bw = Math.max(1, this.W * this.backRatio);
    this.cellSize = this.cols > 0 ? this.bw / this.cols : this.bw;
    this._rows = this.rows > 0 ? this.rows : Math.max(1, Math.round(this.H / this.cellSize) - 4);
    this.bh = this._rows * this.cellSize;
    this.depth = this.bh;
    this.camZValue = Math.max(this.depth * 2, 400);

    this.applyCssVars();
    this.buildCrosses();
    this.cdr.detectChanges();
    this.buildTracers();
  }

  // ── CSS custom properties ─────────────────────────────────────────────────
  private applyCssVars(): void {
    const s = this.hostRef.nativeElement.style;
    const lc = this.lineColor;
    const mpm = Math.max(1, this.minorPerMajor);
    const cs = this.cellSize;
    const minorSpacing = cs / mpm;

    s.setProperty('--bg', this.backgroundColor);
    s.setProperty('--line-color', lc);
    s.setProperty('--camZ', `${this.camZValue}px`);
    s.setProperty('--vpX', `${this.vpXRatio * 100}%`);
    s.setProperty('--vpY', `${this.vpYRatio * 100}%`);
    s.setProperty('--bw', `${this.bw}px`);
    s.setProperty('--bh', `${this.bh}px`);
    s.setProperty('--depth', `${this.depth}px`);
    s.setProperty('--glow-blur', `${this.glowBlur}px`);
    s.setProperty('--vignette-strength', `${this.vignetteStrength}`);

    this.setFaceGrid(this.faceBackRef?.nativeElement, cs, cs, mpm, lc);

    const fc = this.floorCols > 0 ? this.floorCols : this.cols;
    const fCellX = this.bw / Math.max(1, fc);
    const fRings = this.floorDepth > 0 ? this.floorDepth : Math.ceil(this.depth / cs);
    const fCellY = this.depth / Math.max(1, fRings);
    this.setFaceGrid(this.faceFloorRef?.nativeElement, fCellX, fCellY, mpm, lc);

    const cc = this.ceilCols > 0 ? this.ceilCols : this.cols;
    const cCellX = this.bw / Math.max(1, cc);
    const cRings = this.ceilDepth > 0 ? this.ceilDepth : Math.ceil(this.depth / cs);
    const cCellY = this.depth / Math.max(1, cRings);
    this.setFaceGrid(this.faceCeilRef?.nativeElement, cCellX, cCellY, mpm, lc);

    const lr = this.leftRows > 0 ? this.leftRows : this._rows;
    const lc2 = this.leftCols > 0 ? this.leftCols : (this.leftDepth > 0 ? this.leftDepth : 2);
    const lCellX = this.depth / Math.max(1, lc2);
    const lCellY = this.bh / Math.max(1, lr);
    this.setFaceGrid(this.faceLeftRef?.nativeElement, lCellX, lCellY, mpm, lc);

    const rr = this.rightRows > 0 ? this.rightRows : this._rows;
    const rc2 = this.rightCols > 0 ? this.rightCols : (this.rightDepth > 0 ? this.rightDepth : 2);
    const rCellX = this.depth / Math.max(1, rc2);
    const rCellY = this.bh / Math.max(1, rr);
    this.setFaceGrid(this.faceRightRef?.nativeElement, rCellX, rCellY, mpm, lc);
  }

  private setFaceGrid(el: HTMLElement | undefined, cellX: number, cellY: number, mpm: number, lc: string): void {
    if (!el) return;
    const minorX = cellX / mpm;
    const minorY = cellY / mpm;
    const majorW = this.majorLineWidth;
    const thinW  = this.thinLineWidth;

    const majorA = this.majorOpacity;
    const thinA  = this.thinOpacity;

    const layers = [
      `repeating-linear-gradient(90deg, ${lc} 0 ${majorW}px, transparent ${majorW}px ${cellX}px)`,
      `repeating-linear-gradient(0deg, ${lc} 0 ${majorW}px, transparent ${majorW}px ${cellY}px)`,
    ];
    const opacLayers = [majorA, majorA];

    if (mpm > 1) {
      layers.push(
        `repeating-linear-gradient(90deg, ${lc} 0 ${thinW}px, transparent ${thinW}px ${minorX}px)`,
        `repeating-linear-gradient(0deg, ${lc} 0 ${thinW}px, transparent ${thinW}px ${minorY}px)`,
      );
      opacLayers.push(thinA, thinA);
    }

    el.style.backgroundImage = layers.join(', ');

    const sizes = layers.map((_, i) =>
      i < 2 ? `${cellX}px ${cellY}px` : `${minorX}px ${minorY}px`
    );
    el.style.backgroundSize = sizes.join(', ');

    el.style.filter = this.glowBlur > 0
      ? `drop-shadow(0 0 ${this.glowBlur * 0.4}px ${lc})`
      : 'none';
  }

  // ── Crosses ───────────────────────────────────────────────────────────────
  private buildCrosses(): void {
    if (!this.crossEnabled || !this.showBack) { this.crosses = []; return; }
    const resolve = (val: number, max: number) =>
      val >= 0 ? Math.min(val, max) : Math.max(0, max + 1 + val);
    const cFrom = resolve(this.crossColFrom, this.cols);
    const cTo   = resolve(this.crossColTo, this.cols);
    const rFrom = resolve(this.crossRowFrom, this._rows);
    const rTo   = resolve(this.crossRowTo, this._rows);
    const stepX = Math.max(1, this.crossEveryX);
    const stepY = Math.max(1, this.crossEveryY);

    const out: CrossPos[] = [];
    for (let col = cFrom; col <= cTo; col += stepX) {
      for (let row = rFrom; row <= rTo; row += stepY) {
        out.push({
          x: (col / this.cols) * this.bw,
          y: (row / this._rows) * this.bh,
        });
      }
    }
    this.crosses = out;
  }

  // ── Tracers ───────────────────────────────────────────────────────────────
  private async buildTracers(): Promise<void> {
    this.killTracers();
    if (!this.tracerEnabled) return;
    if (!this.gsapModule) {
      this.gsapModule = (await import('gsap')).default;
    }
    const gsap = this.gsapModule;

    const faces: { el: HTMLElement | undefined; w: number; h: number; cols: number; rows: number; show: boolean }[] = [
      { el: this.faceFloorRef?.nativeElement, w: this.bw, h: this.depth, cols: this.floorCols > 0 ? this.floorCols : this.cols, rows: this.floorDepth > 0 ? this.floorDepth : Math.ceil(this.depth / this.cellSize), show: this.showFloor },
      { el: this.faceCeilRef?.nativeElement, w: this.bw, h: this.depth, cols: this.ceilCols > 0 ? this.ceilCols : this.cols, rows: this.ceilDepth > 0 ? this.ceilDepth : Math.ceil(this.depth / this.cellSize), show: this.showCeil },
      { el: this.faceLeftRef?.nativeElement, w: this.depth, h: this.bh, cols: this.leftCols > 0 ? this.leftCols : 2, rows: this.leftRows > 0 ? this.leftRows : this._rows, show: this.showLeft },
      { el: this.faceRightRef?.nativeElement, w: this.depth, h: this.bh, cols: this.rightCols > 0 ? this.rightCols : 2, rows: this.rightRows > 0 ? this.rightRows : this._rows, show: this.showRight },
      { el: this.faceBackRef?.nativeElement, w: this.bw, h: this.bh, cols: this.cols, rows: this._rows, show: this.showBack },
    ];

    const lc = this.lineColor;
    let segIdx = 0;

    for (const face of faces) {
      if (!face.show || !face.el) continue;

      for (let c = 0; c <= face.cols; c++) {
        const x = (c / face.cols) * face.w;
        this.spawnTracersOnLine(gsap, face.el, x, 0, x, face.h, face.h, lc, 'vertical', segIdx++);
      }

      for (let r = 0; r <= face.rows; r++) {
        const y = (r / face.rows) * face.h;
        this.spawnTracersOnLine(gsap, face.el, 0, y, face.w, y, face.w, lc, 'horizontal', segIdx++);
      }
    }
  }

  private spawnTracersOnLine(
    gsap: any, parent: HTMLElement,
    _x1: number, _y1: number, _x2: number, _y2: number,
    lineLen: number, lc: string, dir: 'horizontal' | 'vertical', segIdx: number,
  ): void {
    for (let k = 0; k < this.tracersPerLine; k++) {
      const el = document.createElement('div');
      el.className = 'tracer';
      const rnd = (a: number, b: number) => a + Math.random() * (b - a);

      let speed: number, tailLen: number, alpha: number, delay: number, direction: number;
      if (this.tracerRandomize) {
        speed     = rnd(this.tracerMinSpeed, this.tracerMaxSpeed);
        tailLen   = this.tracerFullLine ? lineLen : lineLen * rnd(this.tracerMinTailRatio, this.tracerMaxTailRatio);
        alpha     = rnd(0.45, 1.0);
        delay     = (this.tracerDelays.length > 0 ? this.tracerDelays[segIdx % this.tracerDelays.length] : 0) + (k === 0 ? 0 : rnd(0.3, 5.0));
        direction = Math.random() < 0.5 ? 1 : -1;
      } else {
        speed     = this.tracerSpeed;
        tailLen   = this.tracerFullLine ? lineLen : Math.min(this.tracerTailLength, lineLen);
        alpha     = 1.0;
        delay     = this.tracerDelays.length > 0 ? this.tracerDelays[segIdx % this.tracerDelays.length] : 0;
        direction = 1;
      }

      const duration = lineLen / Math.max(1, speed);
      const thickness = this.tracerThickness;
      const glow = this.tracerGlowBlur;

      if (dir === 'vertical') {
        el.style.width = `${thickness}px`;
        el.style.height = `${tailLen}px`;
        el.style.left = `${_x1 - thickness / 2}px`;
        el.style.top = '0px';
        el.style.background = direction === 1
          ? `linear-gradient(to bottom, transparent, ${lc})`
          : `linear-gradient(to top, transparent, ${lc})`;
      } else {
        el.style.height = `${thickness}px`;
        el.style.width = `${tailLen}px`;
        el.style.top = `${_y1 - thickness / 2}px`;
        el.style.left = '0px';
        el.style.background = direction === 1
          ? `linear-gradient(to right, transparent, ${lc})`
          : `linear-gradient(to left, transparent, ${lc})`;
      }

      el.style.opacity = `${this.tracerOpacity * alpha}`;
      if (glow > 0) {
        el.style.boxShadow = `0 0 ${glow}px ${lc}`;
      }

      parent.appendChild(el);

      const startVal = direction === 1 ? -tailLen : lineLen;
      const endVal   = direction === 1 ? lineLen : -tailLen;
      const prop = dir === 'vertical' ? 'top' : 'left';

      const tween = gsap.fromTo(el,
        { [prop]: startVal },
        {
          [prop]: endVal,
          duration,
          ease: 'none',
          repeat: -1,
          delay,
        },
      );

      this.tracerRefs.push({ el, tween });
    }
  }

  private killTracers(): void {
    for (const ref of this.tracerRefs) {
      ref.tween?.kill();
      ref.el.remove();
    }
    this.tracerRefs = [];
  }
}
