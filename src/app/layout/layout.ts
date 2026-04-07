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
  imports: [Footer, GtPerspectiveBox, GtGlassCard, TranslatePipe, SliderIndicatorComponent, Ourparteners, GtGridBackground, OurDivisions],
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
  private scrollTriggerInstance4: any;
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
    await this.section3Animation();
    await this.section4Animation();
    // this.ScrollTrigger?.refresh(true);
    this.initScrollZoom();
    this.perspBox.setCamera(1.2, 0, 0);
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
      end:     '70% bottom',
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
      scale: 1, opacity: 1, duration: 0.5, stagger: 0.03, ease: 'back.out(1.3)',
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
      start:   '14.3% top',
      markers: true,
      id:      'section2pin',
      end:     '40% bottom',
      // id:'section2tl',
      anticipatePin: 1,
      pin:     true,
      scrub:   true,
      snap:    'labels',
      pinSpacing: true,
      invalidateOnRefresh: true,
      onLeave:()=>{
        this.gsap.to('#moc1-container img', {
          y: 600, duration: 1, ease: 'power2.inOut',
        });
      },
      onEnterBack:()=>{

        this.gsap.set('#moc1-container img', {
         x: 0,
        });        this.gsap.to('#moc1-container img', {
          y: 0, x: 0, duration: 1, ease: 'power2.inOut',
        });
      }
    },
  });
  this.scrollTriggerInstance3 = section2tl.scrollTrigger;
  section2tl.fromTo(splitText2.chars, {
   x:50,  y: 100, opacity: 0,
  }, {
   x:0, y: -70, opacity: 1, duration: 1, stagger: 0.05, ease: 'power2.inOut',
  });
  section2tl.addLabel('Text1In');
  section2tl.fromTo(splitText3.chars, {
    y: 100, opacity: 0, x:50,
  }, {
    y: -60, opacity: 1, x:0, duration: 1, stagger: 0.05, ease: 'power2.inOut',
  });
  section2tl.addLabel('Text2In');
  section2tl.fromTo('#moc1-container img', {
    y: 500, opacity: 0, rotate: 0,
  }, {
    y: -35, opacity: 1, rotate: 17, duration: 2, ease: 'power2.inOut',
    onComplete:()=>{
  this.gsap.fromTo('#moc1-container', {
    // y: 100, opacity: 0, rotate: 0,
    y: 10,
  }, {
    y: 20,
    duration: 0.3,
    yoyo: true,
    repeat: 5,
    ease: 'power1.inOut'
  })},
  onReverseComplete:()=>{
    this.gsap.fromTo('#moc1-container', {
      y: 20,
    }, {
      y: 10,
      duration: 0.3,
      yoyo: true,
      repeat: 5,
      ease: 'power1.inOut'
    })}
  },'<+=0.5');
  section2tl.addLabel('ImgIn');
  section2tl.fromTo(splitText4.chars, {
    y: 200, x:50, opacity: 0,
  }, {
    y: 100, x:-60, opacity: 1, duration: 1, stagger: 0.05, ease: 'power2.inOut',
  });
  section2tl.addLabel('Text3In');
  section2tl.fromTo('.section2-content-text-left-text1',{
    x:0
  },{x:850, duration: 1, ease: 'power2.inOut'})
  section2tl.fromTo('.section2-content-text-left-text2',{
    x:0
  },{x:800, duration: 1, ease: 'power2.inOut'})
  section2tl.fromTo('.section2-content-text-right > p',{
    x:0
  },{x:-750, duration: 1, ease: 'power2.inOut'})
  section2tl.fromTo('#moc1-container img', {
     rotate: 17,
  }, {
     rotate: 0, duration: 2, ease: 'power2.inOut',
  },'<+=0.5');
}
//--------------------------------------------------------//
private async section3Animation(): Promise<void> {
  await this.loadGsap();
  const splitTextToLines    = new this.SplitText('.section3-content-text', { type: 'lines' });
console.log(splitTextToLines.lines);
  const section3tl =  this.gsap.timeline({
    scrollTrigger: {
      trigger: this.boxSection.nativeElement,
      // pinnedContainer: this.boxSection.nativeElement,
      start:   '28.6% top',
      markers: true,
      id:      'section3pin',
      end:     '80% bottom',
      // id:'section2tl',
      anticipatePin: 1,
      pin:     true,
      scrub:   true,
      snap:    'labels',
      pinSpacing: true,
      invalidateOnRefresh: true,
      // toggleActions: 'play none reverse none',
      // onLeave:()=>{
      //   this.gsap.to('#moc1-container img', {
      //     y: 430, duration: 0.7, ease: 'power2.inOut',
      //   });
      // },
    onleaveback:()=>{
      this.gsap.to('#moc1-container img', {
        x: 0, duration: 0.7, ease: 'power2.inOut',
      });
    },
      // onEnterBack:()=>{
      //   this.gsap.to('#moc1-container img', {
      //     y: 0, duration: 0.7, ease: 'power2.inOut',
      //   });
      // }
    },
  });
  this.scrollTriggerInstance4 = section3tl.scrollTrigger;
  section3tl.fromTo('#moc1-container img', {
    rotate: 0,
  }, {
  rotate: -15, duration: 1.6, ease: 'power2.inOut',
  });
  section3tl.fromTo('#moc1-container img', {
  x: 0,
 }, {
  x: -305, duration: 1.6, ease: 'power2.inOut',
 },'<');

 section3tl.fromTo('#moc1-container img', {
  rotate: -15,
 }, {
  rotate: 0, duration: 1.6, ease: 'power2.inOut',
 },'<+0.5');
 section3tl.addLabel('Phone Move');
// this.gsap.set('.section3-content-text',{y:500})
section3tl.fromTo(splitTextToLines.lines, {opacity: 0 ,filter: 'blur(20px)', x: 500}, {opacity: 1,filter: 'blur(0px)', x: 0, duration: 1, stagger: 0.1, ease: 'power2.inOut'},'<');
section3tl.fromTo(splitTextToLines.lines, { y: 300}, {y: 0, duration: 1, stagger: 0.01, ease: 'power2.inOut'},'<+0.5');

// section3tl.fromTo(splitTextToLines.lines, {opacity: 0, x: -200 ,y:500}, {opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: 'power2.inOut'});
}
//--------------------------------------------------------//
private async section4Animation(): Promise<void> {
  await this.loadGsap();
  const splitText5    = new this.SplitText('.mission', { type: 'chars' });
console.log(splitText5.chars);
  const section4tl =  this.gsap.timeline({
    scrollTrigger: {  
      trigger: this.boxSection.nativeElement,
      // pinnedContainer: this.boxSection.nativeElement,
      start:   '43% top',
      markers: true,
      id:      'section4pin',
      end:     '91% bottom',
      // id:'section2tl',
      anticipatePin: 1,
      pin:     true,
      snap:    'labels',
      scrub:   true,
      pinSpacing: true,
      invalidateOnRefresh: true,
      // toggleActions: 'play none reverse none',
      // onLeave:()=>{
      //   this.gsap.to('#moc1-container img', {
      //     y: 430, duration: 0.7, ease: 'power2.inOut',
      //   });
      // },
      onLeave:()=>{
        this.gsap.to('.section5-content', {y: 300 ,opacity: 0, duration: 1, ease: 'power2.inOut'});
      },
 } });
  this.scrollTriggerInstance4 = section4tl.scrollTrigger;
section4tl.fromTo(splitText5.chars, {filter: 'blur(20px)',visibility: 'hidden' ,opacity: 0},{filter: 'blur(0px)', visibility: 'visible', opacity: 1, duration: 1, stagger: 0.1, ease: 'power2.inOut'},'<');
section4tl.fromTo('.mission-svg', {visibility: 'hidden' ,opacity: 0}, {visibility: 'visible', opacity: 1, duration: 1, ease: 'power2.inOut'},'>');
section4tl.fromTo('.dots', {visibility: 'hidden' ,opacity: 0}, {visibility: 'visible', opacity: 1, duration: 1, ease: 'power2.inOut'},'<');
section4tl.fromTo('.mission-text', {y:500},{y:20, duration: 1, ease: 'power2.inOut'},'>');
section4tl.addLabel('missionTextIn');
section4tl.fromTo('.mission-text', {y:20},{y:-500, opacity: 0, filter: 'blur(20px)', duration: 1, ease: 'power2.inOut'},'>');
section4tl.fromTo('.mission', {y:0 ,rotate: 0},{y:-10, rotateX: 90, duration: 1, ease: 'power2.inOut'},'>');
section4tl.fromTo('.vision', {y:20 ,rotateX: -90},{y:0, rotateX: 0, duration: 1, ease: 'power2.inOut'},'<+0.25');
section4tl.to('.mission-svg',{rotateY: -90, duration: 1, ease: 'power2.inOut'},'<+0.25');
section4tl.fromTo('.vision-svg',{rotateY: -90},{rotateY: 0, duration: 1, ease: 'power2.inOut'},'<+0.25');
section4tl.fromTo('.vision-text', {y:500},{y:20, duration: 1, ease: 'power2.inOut'},'<');
section4tl.addLabel('visionTextIn');
section4tl.fromTo('.vision-text', {y:20},{y:-500, opacity: 0, filter: 'blur(20px)', duration: 1, ease: 'power2.inOut'});
section4tl.to('.vision-svg',{rotateY: -90, duration: 1, ease: 'power2.inOut'},'<+0.25');
section4tl.fromTo('.values-svg',{rotateY: -90},{rotateY: 0, duration: 1, ease: 'power2.inOut'},'<+0.25');
section4tl.fromTo('.vision', {y:0 ,rotate: 0},{y:-10, rotateX: 90, duration: 1, ease: 'power2.inOut'},'>');
section4tl.fromTo('.values', {y:20 ,rotateX: -90},{y:0, rotateX: 0, duration: 1, ease: 'power2.inOut'},'<+0.25');
section4tl.fromTo('.card1', {y:600},{y:0, duration: 1, ease: 'power2.inOut'},'>');
section4tl.addLabel('card1In');
section4tl.fromTo('.card1', {scale:1},{scale:0.8 ,opacity: 0, filter: 'blur(10px)', duration: 1, ease: 'power2.inOut'});
section4tl.fromTo('.card2', {y:600},{y:0, duration: 1, ease: 'power2.inOut'},'<+0.25');
section4tl.addLabel('card2In');
section4tl.fromTo('.card2', {scale:1},{scale:0.8 ,opacity: 0, filter: 'blur(10px)', duration: 1, ease: 'power2.inOut'});
section4tl.fromTo('.card3', {y:600},{y:0, duration: 1, ease: 'power2.inOut'},'<+0.25');
section4tl.addLabel('card3In');
// section4tl.fromTo('.card3', {scale:1},{scale:0.8 ,opacity: 0, filter: 'blur(10px)', duration: 1, ease: 'power2.inOut'});
}
//--------------------------------------------------------//
  private async initScrollZoom(): Promise<void> {
    await this.loadGsap();
    const ZOOM_START = 1.2;
    const ZOOM_END   = 1.0;

    this.scrollTriggerInstance = this.ScrollTrigger.create({
      trigger: this.boxSection.nativeElement,
      start:   '45% top',
      markers: true,
      id:      'scrollZoom',
      end:     '85% bottom',
      scrub:   0.5,
      onUpdate: (self: any) => {
        const t = self.progress;
        const eased = t * t * (3 - 2 * t); // smoothstep
        const zoom = ZOOM_START + (ZOOM_END - ZOOM_START) * eased;
        this.perspBox.setCamera(zoom, 0, 0);
      },
    onEnter:()=>{
      this.gsap.fromTo('.section5-content',{y: 300 ,opacity: 0}, {y: 0, opacity: 1, duration: 1, ease: 'power2.inOut'});
    },
    onEnterBack:()=>{
      // this.gsap.to('.section5-content', {y: 300 ,opacity: 0, duration: 1, ease: 'power2.inOut'});
    }
    });

  }

  ngOnDestroy(): void {
    this.scrollTriggerInstance?.kill();
    this.scrollTriggerInstance2?.kill();
    this.scrollTriggerInstance3?.kill();
    this.scrollTriggerInstance4?.kill();
  }
}
