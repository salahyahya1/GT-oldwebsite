import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Footer } from "./footer/footer";
import { GtPerspectiveBox } from '../shared/gt-perspective-box/gt-perspective-box';
import { GtCssPerspectiveBox } from '../shared/gt-css-perspective-box/gt-css-perspective-box';
import { GtGlassCard } from '../shared/gt-glass-card/gt-glass-card';
import { TranslatePipe } from '@ngx-translate/core';
import { SliderIndicatorComponent } from '../shared/slider-indicator/slider-indicator';
import { Ourparteners } from "../ourparteners/ourparteners";
import { GtGridBackground } from "../shared/gt-grid-background/gt-grid-background";
import { OurDivisions } from "../our-divisions/our-divisions";
import { rotate } from 'three/src/nodes/utils/RotateNode.js';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [Footer, GtPerspectiveBox, GtCssPerspectiveBox, GtGlassCard, TranslatePipe, SliderIndicatorComponent, Ourparteners, GtGridBackground, OurDivisions],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'],
})
export class Layout implements AfterViewInit, OnDestroy {
  @ViewChild('boxSection') private boxSection!: ElementRef<HTMLElement>;
  @ViewChild('perspBox')   private perspBox!:   GtPerspectiveBox;
  @ViewChild('cssPerspBox') private cssPerspBox!: GtCssPerspectiveBox;
  private gsap: any;
  private ScrollTrigger: any;
  private SplitText: any;
  private readonly platformId = inject(PLATFORM_ID);
  private scrollTriggerInstance: any;
  private scrollTriggerInstance2: any;
  private scrollTriggerInstance3: any;
  private async loadGsap(): Promise<void> {
    if (this.gsap) return; // لو محمل قبل كده متحملش تاني
    
    const { default: gsap }   = await import('gsap');
    const { ScrollTrigger }   = await import('gsap/ScrollTrigger');
    const { SplitText }       = await import('gsap/SplitText');
    
    gsap.registerPlugin(SplitText, ScrollTrigger);
    
    this.gsap          = gsap;
    this.ScrollTrigger = ScrollTrigger;
    this.SplitText     = SplitText;
  }
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    void this.bootstrapScrollAnimations();
  }

  /** Intro ST أولًا (pin + pinSpacing)، ثم ST داخل المثبّت مع pinnedContainer وRefresh. */
  private async bootstrapScrollAnimations(): Promise<void> {
    await this.initIntroScreen();
    await this.section2Animation();
    this.ScrollTrigger?.refresh(true);
    this.perspBox.setCamera(3, 0, 0);
  }


  private async initIntroScreen(): Promise<void> {
  await this.loadGsap();

  this.gsap.set('#introScreen-counter-section', { autoAlpha: 0 });

  this.gsap.set('.hud-card-anim', { opacity: 0, y: 50 });
  
  this.gsap.set('#hud-center-title', { opacity: 0, y: 20 });

  const introScreen   = document.getElementById('introScreen');
  const splitText1    = new this.SplitText('.introScreen-content .introScreen-text1', { type: 'chars' });

  const partnersLine = document.getElementById('hud-partners-line') as SVGPolylineElement | null;
  if (partnersLine) {
    const len = partnersLine.getTotalLength?.() ?? 400;
    this.gsap.set(partnersLine, { strokeDasharray: len, strokeDashoffset: len });
  }
  const globeRing = document.getElementById('hud-globe-ring') as SVGCircleElement | null;
  if (globeRing) this.gsap.set(globeRing, { strokeDashoffset: 276.46, strokeDasharray: 276.46 });

  const dots = document.querySelectorAll('#hud-dots circle');
  if (dots.length) this.gsap.set(dots, { scale: 0, transformOrigin: 'center', opacity: 0 });

  const bars = document.querySelectorAll<SVGRectElement>('.hud-bar');
  if (bars.length) this.gsap.set(bars, { scaleX: 0, transformOrigin: '0% 50%' });

  // ── Main scrubbed timeline: single ScrollTrigger (initpin trigger / end / markers) ──
  const introScreenTl = this.gsap.timeline({
    scrollTrigger: {
      trigger: this.boxSection.nativeElement,
      start:   'top top',
      end:     '61% bottom',
      scrub:   true,
      id:      'initpin',
      snap:    'labels',
      anticipatePin: 1,
      markers: true,
      pin:     true,
      pinSpacing: true,
      onLeave: () => {
        this.gsap.set('#introScreen-counter-section', { opacity: 1, visibility: 'visible' });
        this.gsap.set(introScreen, { clearProps: 'all' });
      },
    },
  });
  this.scrollTriggerInstance2 = introScreenTl.scrollTrigger;

  // Intro text animations
  introScreenTl.fromTo(splitText1.chars, {
    y: 100, opacity: 0,
  }, {
    y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: 'power2.inOut',
  });
  introScreenTl.addLabel('endfirstText');
  introScreenTl.fromTo('#introScreen .introScreen-indicator', {
    opacity: 0,
  }, {
    opacity: 1, duration: 1, ease: 'power2.inOut',
  }, '<+=0.5');
  introScreenTl.fromTo('.introScreen-content .introScreen-text1', {
    scale: 1,
  }, {
    scale: 10, opacity: 0, filter: 'blur(10px)', duration: 1, ease: 'power2.inOut',
    onStart: () => { this.gsap.to('#introScreen .introScreen-indicator', { opacity: 0, duration: 0.5 }); },
  });
  introScreenTl.fromTo('.introScreen-content .introScreen-text2', { scale: 0 }, {
    scale: 1, duration: 1, ease: 'power2.inOut',
  });
  introScreenTl.addLabel('startfirstText2');
  introScreenTl.fromTo('.introScreen-content .introScreen-text2', { scale: 1 }, {
    scale: 10, opacity: 0, filter: 'blur(10px)', duration: 1, ease: 'power2.inOut',
  });
  introScreenTl.fromTo('.introScreen-content .introScreen-logo', {
    scale: 0, opacity: 0,
  }, {
    scale: 3, opacity: 1, duration: 1, ease: 'power2.inOut',
  });
  introScreenTl.addLabel('logoIn');

  // ── Transition: fade intro overlay → reveal counter section ───────────────
  introScreenTl.to('#introScreen-counter-section', { autoAlpha: 1, duration: 1, ease: 'power2.inOut' });
  introScreenTl.to('#introScreen-content-section', { opacity: 0,background:'transparent',duration: 1, ease: 'power2.inOut' },'>');
  
  // 1) Cards slide in, staggered
  introScreenTl.to('.hud-card-anim', {
    opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out',
  });
  // 2) Center title fade in
  introScreenTl.to('#hud-center-title', {
    opacity: 1, y: 0, duration: 1, ease: 'power2.out',
  });
  introScreenTl.addLabel('counterSectionIn');
  // 3) Number count-up (fires in parallel with card entrance)
  const section = document.getElementById('introScreen-counter-section');
  section?.querySelectorAll<HTMLElement>('[data-target]').forEach((el, i) => {
    const target  = parseInt(el.dataset['target'] ?? '0', 10);
    const prefix  = el.dataset['prefix']  ?? '';
    const suffix  = el.dataset['suffix']  ?? '';
    const counter = { val: 0 };
    introScreenTl.to(counter, {
      val: target, duration: 1.8, ease: 'power2.out',
      onUpdate: () => { el.textContent = prefix + Math.round(counter.val) + suffix; },
    }, `counterSectionIn+=${0.4 + i * 0.1}`);
  });

  // 4) Bar chart grow from left
  if (bars.length) {
    introScreenTl.to(bars, {
      scaleX: 1, duration: 1, stagger: 0.12, ease: 'power2.out',
    }, 'counterSectionIn+=0.6');
  }

  // 5) Partners line chart draw-in
  if (partnersLine) {
    introScreenTl.to(partnersLine, {
      strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut',
    }, 'counterSectionIn+=0.5');
  }

  // 6) Globe ring draw + continent blobs
  if (globeRing) {
    introScreenTl.to(globeRing, {
      strokeDashoffset: 229.4, duration: 1.5, ease: 'power3.out',
    }, 'counterSectionIn+=0.4');
  }
  [document.getElementById('hud-globe-land'), document.getElementById('hud-globe-land2')]
    .forEach((p, i) => {
      if (!p) return;
      introScreenTl.to(p, {
        opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)',
      }, `counterSectionIn+=${0.8 + i * 0.2}`);
    });

  // 7) Dot matrix pop in
  if (dots.length) {
    introScreenTl.to(dots, {
      scale: 1, opacity: 1, duration: 0.5, stagger: 0.03, ease: 'back.out(1.7)',
    }, 'counterSectionIn+=0.5');
  }
  introScreenTl.addLabel('enddots');
introScreenTl.set('#introScreen-counter-section', {
  position: 'absolute',
  top: 0,
  width: '100%',
});
  }
//--------------------------------------------------------//
private async section2Animation(): Promise<void> {
  await this.loadGsap();
  const splitText2    = new this.SplitText('.section2-content-text-left-text1', { type: 'chars' });
  const splitText3    = new this.SplitText('.section2-content-text-left-text2', { type: 'chars' });
  const splitText4    = new this.SplitText('.section2-content-text-right > p', { type: 'chars' });
console.log(splitText2.chars);
console.log(splitText3.chars);
console.log(splitText4.chars);

  const section2tl =  this.gsap.timeline({
    scrollTrigger: {
      trigger: this.boxSection.nativeElement,
      // pinnedContainer: this.boxSection.nativeElement,
      start:   '10% top',
      markers: true,
      id:      'section2pin',
      end:     '80% bottom',
      // id:'section2tl',
      anticipatePin: 1,
      pin:     true,
      scrub:   true,
      pinSpacing: true,
      invalidateOnRefresh: true,
    },
  });
  this.scrollTriggerInstance3 = section2tl.scrollTrigger;
  section2tl.fromTo(splitText2.chars, {
   x:-50,  y: 100, opacity: 0,
  }, {
   x:-120, y: -70, opacity: 1, duration: 1, stagger: 0.05, ease: 'power2.inOut',
  });
  section2tl.fromTo(splitText3.chars, {
    y: 100, opacity: 0, x:70,
  }, {
    y: -60, opacity: 1, x:-10, duration: 1, stagger: 0.05, ease: 'power2.inOut',
  });
  this.gsap.set('#moc1-container img', { scale: 1.7 ,x:-30});
  section2tl.fromTo('#moc1-container img', {
    y: 100, opacity: 0, rotate: 0,
  }, {
    y: -20, opacity: 1, rotate: 20, duration: 2, ease: 'power2.inOut',
  oncomplete:()=>{
    this.gsap.fromTo('#moc1-container', {
      // y: 100, opacity: 0, rotate: 0,
      y: 20,
    }, {
      y: -20,
      duration: 0.3,
      yoyo: true,
      repeat: 5,
      ease: 'power1.inOut'
      // y: 30, opacity: 1, rotate: 20, duration: 2, ease: 'power2.inOut',
    });
  }
  },'<+=0.5');
  
  section2tl.fromTo(splitText4.chars, {
    y: 200, x:0, opacity: 0,
  }, {
    y: 100, x:80, opacity: 1, duration: 1, stagger: 0.05, ease: 'power2.inOut',
  });
}
//--------------------------------------------------------//
  private async initScrollZoom(): Promise<void> {
    await this.loadGsap();
    const ZOOM_START = 3.0;
    const ZOOM_END   = 1.0;

    this.scrollTriggerInstance = this.ScrollTrigger.create({
      trigger: this.boxSection.nativeElement,
      start:   '80% top',
      // markers: true,
      end:     'bottom 100%',
      scrub:   0.5,
      onUpdate: (self: any) => {
        const zoom = ZOOM_START + (ZOOM_END - ZOOM_START) * self.progress;
        this.perspBox.setCamera(zoom, 0, 0);
      },
    });
  }

  ngOnDestroy(): void {
    this.scrollTriggerInstance?.kill();
    this.scrollTriggerInstance2?.kill();
    this.scrollTriggerInstance3?.kill();
  }
}
