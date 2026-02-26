import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [],
  templateUrl: './gt-loader.html',
  styleUrl:    './gt-loader.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GtLoader implements AfterViewInit, OnDestroy {

  /** Fires once the counter reaches 100 and the exit animation completes. */
  @Output() done = new EventEmitter<void>();

  /** Website tagline shown at the top of the loader. */
  @Input() tagline = 'INNOVATING THE FUTURE, TODAY!';

  /**
   * Phrases cycled through the typing effect.
   * Each phrase types out letter-by-letter, then slides up before the next begins.
   */
  @Input() phrases: string[] = [
    'INITIALIZING SYSTEMS',
    'LOADING ASSETS',
    'BUILDING INTERFACE',
    'CREATING VISUALS',
    'PREPARING ENVIRONMENT',
    'ALMOST READY',
  ];

  // ── Reactive state (drive the template via signals — no manual CD needed) ──
  readonly counter       = signal(0);
  readonly displayedText = signal('');
  readonly cursorOn      = signal(true);
  readonly phraseOut     = signal(false);   // triggers slide-up CSS class
  readonly loaderOut     = signal(false);   // triggers full-screen exit animation

  private readonly platformId = inject(PLATFORM_ID);

  private phraseIdx    = 0;
  private charIdx      = 0;
  private targetProg   = 0;   // where the counter should smoothly reach
  private rafId        = 0;

  private typeTimer?:     ReturnType<typeof setTimeout>;
  private progressTimer?: ReturnType<typeof setInterval>;
  private cursorTimer?:   ReturnType<typeof setInterval>;

  // ── Lifecycle ─────────────────────────────────────────────────────────────

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.startCursorBlink();
    this.typeNextPhrase();
    this.trackRealProgress();
    this.runSmoothCounter();
  }

  ngOnDestroy(): void {
    clearTimeout(this.typeTimer);
    clearInterval(this.progressTimer);
    clearInterval(this.cursorTimer);
    cancelAnimationFrame(this.rafId);
  }

  // ── Cursor blink (500 ms toggle) ──────────────────────────────────────────

  private startCursorBlink(): void {
    this.cursorTimer = setInterval(() => this.cursorOn.update(v => !v), 530);
  }

  // ── Typing animation ──────────────────────────────────────────────────────

  private typeNextPhrase(): void {
    this.phraseOut.set(false);
    this.displayedText.set('');
    this.charIdx = 0;
    this.typeChar(this.phrases[this.phraseIdx % this.phrases.length]);
  }

  private typeChar(phrase: string): void {
    if (this.charIdx <= phrase.length) {
      this.displayedText.set(phrase.slice(0, this.charIdx++));
      this.typeTimer = setTimeout(() => this.typeChar(phrase), 75);
    } else {
      // Phrase fully typed — pause then slide it up
      this.typeTimer = setTimeout(() => {
        this.phraseOut.set(true);              // starts CSS slide-up
        this.typeTimer = setTimeout(() => {
          this.phraseIdx++;
          this.typeNextPhrase();               // reset & start next phrase
        }, 380);                               // must match CSS animation duration
      }, 950);                                 // reading pause after typing completes
    }
  }

  // ── Progress tracking (real assets + smooth animation) ────────────────────

  private trackRealProgress(): void {
    // Slow random advance while page resources are loading
    this.progressTimer = setInterval(() => {
      if (this.targetProg < 88) {
        this.targetProg = Math.min(88, this.targetProg + Math.random() * 2.5 + 0.3);
      }
    }, 120);

    const onLoad = () => {
      clearInterval(this.progressTimer);
      this.targetProg = 100;
    };

    if (document.readyState === 'complete') {
      onLoad();
    } else {
      window.addEventListener('load', onLoad, { once: true });
    }
  }

  // ── Counter smoothly follows targetProg ───────────────────────────────────

  private runSmoothCounter(): void {
    // Advance at most 1 count per RAF frame so movement is smooth
    const tick = () => {
      const cur = this.counter();
      const target = Math.floor(this.targetProg);

      if (cur < target) {
        this.counter.update(v => v + 1);
      }

      if (cur < 100) {
        // Throttle: only advance one increment every ~30ms to make it readable
        this.rafId = requestAnimationFrame(() =>
          setTimeout(() => { this.rafId = requestAnimationFrame(tick); }, 28),
        );
      } else {
        this.onLoadComplete();
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private onLoadComplete(): void {
    // Brief hold at 100 then animate the whole loader out
    setTimeout(() => {
      this.loaderOut.set(true);
      setTimeout(() => this.done.emit(), 750);   // after exit animation
    }, 700);
  }
}
