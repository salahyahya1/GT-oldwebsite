import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GtPerspectiveBox } from '../shared/gt-perspective-box/gt-perspective-box';
import { GtCssPerspectiveBox } from '../shared/gt-css-perspective-box/gt-css-perspective-box';
import { GtGlassCard } from '../shared/gt-glass-card/gt-glass-card';
import { TranslatePipe } from '@ngx-translate/core';
import { SliderIndicatorComponent } from '../shared/slider-indicator/slider-indicator';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [GtPerspectiveBox, GtGlassCard, TranslatePipe, SliderIndicatorComponent],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'],
})
export class Layout implements AfterViewInit, OnDestroy {
  @ViewChild('boxSection') private boxSection!: ElementRef<HTMLElement>;
  @ViewChild('perspBox')   private perspBox!:   GtPerspectiveBox;
  @ViewChild('cssPerspBox') private cssPerspBox!: GtCssPerspectiveBox;
  @ViewChild('partnersSection') private partnersSection!: ElementRef<HTMLElement>;
  private gsap: any;
  private ScrollTrigger: any;
  private SplitText: any;
  private readonly platformId = inject(PLATFORM_ID);
  private scrollTriggerInstance: any;
  private scrollTriggerInstance2: any;
  private scrollTriggerInstance3: any;
  private scrollTriggerInstance4: any;
  private scrollTriggerInstance5: any;
  private scrollTriggerInstance6: any;
  private scrollTriggerInstanceProductsHeader: any;
  private scrollTriggerInstancePartners: any;
  private partnersSliderTL: any;

  partnersCurrentSlide = 0;
  readonly partnersTotalSlides = 2;

  partners1 = [1,2,3,4,5,6,7].map(id => ({ id, image: `/website materials/partners colored/${id}.png` }));
  partners2 = [8,9,10,11,12,13,14].map(id => ({ id, image: `/website materials/partners colored/${id}.png` }));
  partners3 = [15,16,17,18,19].map(id => ({ id, image: `/website materials/partners colored/${id}.png` }));
  partners4 = [20,21,22,23,24,25,26].map(id => ({ id, image: `/website materials/partners colored/${id}.png` }));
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
    this.perspBox.setCamera(1.2, 0, 0);
    await this.initIntroScreen();
    await this.section2Animation();
    await this.section3Animation();
    await this.section4Animation();
    await this.initDivisions();
    await this.initProducts();
    await this.initPartners();
    this.initScrollZoom();
    this.ScrollTrigger?.refresh(true);

  }


  private async initIntroScreen(): Promise<void> {
  await this.loadGsap();

  this.gsap.set('#introScreen-counter-section', { autoAlpha: 0 });

  // this.gsap.set('.hud-card-anim', { opacity: 0, y: 50 });
  this.gsap.set('#hud-card-anim-container', { y: -40, scale: 0.7, filter: 'blur(8px)' });
  this.gsap.set('#hud-center-title', { opacity: 0, y: 20 , filter: 'blur(8px)' });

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
      end:     '110% bottom',
      scrub:   true,
      id:      'initpin',
      // snap:    'labels',
      pinnedContainer: this.boxSection.nativeElement,
      anticipatePin: 1,
      // markers: true,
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
  this.gsap.fromTo(splitText1.chars, {
    y: 100, opacity: 0,
  }, {
    y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: 'power2.inOut',
  });
  // introScreenTl.addLabel('endfirstText');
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
  // introScreenTl.addLabel('startfirstText2');
  introScreenTl.fromTo('.introScreen-content .introScreen-text2', { scale: 1 }, {
    scale: 10, opacity: 0, filter: 'blur(10px)', duration: 1, ease: 'power2.inOut',
  });
  // introScreenTl.addLabel('logoIn');

  // ── Transition: fade intro overlay → reveal counter section ───────────────
  introScreenTl.to('#introScreen-counter-section', { autoAlpha: 1, duration: 1, ease: 'power2.inOut' });
  introScreenTl.to('#introScreen-content-section', { opacity: 0,background:'transparent',duration: 1, ease: 'power2.inOut' },'<+=0.5');
  
  // 1) Cards slide in, staggered
  // introScreenTl.to('.hud-card-anim', {
  //   opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out',
  // });
  // introScreenTl.from('#hud-card-anim1', {
  //   clipPath: "inset(0% 0% 100% 0%)", // مخفي من تحت
  //   opacity: 0,
  //   duration: 1.2,
  //   ease: "power3.out",
  //   stagger: 0.2  });
  // 2) Center title fade in
  // introScreenTl.to('#hud-center-title', {
  //   opacity: 1, y: 0, duration: 1, ease: 'power2.out',
  // });
  // introScreenTl.addLabel('counterSectionIn');
  // 3) Number count-up (fires in parallel with card entrance)
  // const section = document.getElementById('introScreen-counter-section');
  // section?.querySelectorAll<HTMLElement>('[data-target]').forEach((el, i) => {
  //   const target  = parseInt(el.dataset['target'] ?? '0', 10);
  //   const prefix  = el.dataset['prefix']  ?? '';
  //   const suffix  = el.dataset['suffix']  ?? '';
  //   const counter = { val: 0 };
  //   introScreenTl.to(counter, {
  //     val: target, duration: 1.8, ease: 'power2.out',
  //     onUpdate: () => { el.textContent = prefix + Math.round(counter.val) + suffix; },
  //   }, `counterSectionIn+=${0.4 + i * 0.1}`);
  // });

  // // 4) Bar chart grow from left
  // if (bars.length) {
  //   introScreenTl.to(bars, {
  //     scaleX: 1, duration: 1, stagger: 0.12, ease: 'power2.out',
  //   }, 'counterSectionIn+=0.6');
  // }

  // // 5) Partners line chart draw-in
  // if (partnersLine) {
  //   introScreenTl.to(partnersLine, {
  //     strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut',
  //   }, 'counterSectionIn+=0.5');
  // }

  // // 6) Globe ring draw + continent blobs
  // if (globeRing) {
  //   introScreenTl.to(globeRing, {
  //     strokeDashoffset: 229.4, duration: 1.5, ease: 'power3.out',
  //   }, 'counterSectionIn+=0.4');
  // }
  // [document.getElementById('hud-globe-land'), document.getElementById('hud-globe-land2')]
  //   .forEach((p, i) => {
  //     if (!p) return;
  //     introScreenTl.to(p, {
  //       opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)',
  //     }, `counterSectionIn+=${0.8 + i * 0.2}`);
  //   });

  // // 7) Dot matrix pop in
  // if (dots.length) {
  //   introScreenTl.to(dots, {
  //     scale: 1, opacity: 1, duration: 0.5, stagger: 0.03, ease: 'back.out(1.3)',
  //   }, 'counterSectionIn+=0.5');
  // }
  // introScreenTl.addLabel('enddots');
  // ── بعد ما الكروت خلصت ──────────────────────────────────

// Timeline منفصل للحاجات اللي جوا الكروت — بدون scrub
const innerTl = this.gsap.timeline({ paused: true });

// Counters
const section = document.getElementById('introScreen-counter-section');
section?.querySelectorAll<HTMLElement>('[data-target]').forEach((el, i) => {
  const target  = parseInt(el.dataset['target'] ?? '0', 10);
  const prefix  = el.dataset['prefix']  ?? '';
  const suffix  = el.dataset['suffix']  ?? '';
  const counter = { val: 0 };
  innerTl.to(counter, {
    val: target, duration: 1.8, ease: 'power2.out',
    onUpdate: () => { el.textContent = prefix + Math.round(counter.val) + suffix; },
  }, i === 0 ? 0 : `<+=0.1`);
});

// Bar chart
if (bars.length) {
  innerTl.to(bars, {
    scaleX: 1, duration: 1, stagger: 0.12, ease: 'power2.out',
  }, 0);
}

// Partners line
if (partnersLine) {
  innerTl.to(partnersLine, {
    strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut',
  }, 0);
}

// Globe ring
if (globeRing) {
  innerTl.to(globeRing, {
    strokeDashoffset: 229.4, duration: 1.5, ease: 'power3.out',
  }, 0);
}

// Globe lands
[document.getElementById('hud-globe-land'), document.getElementById('hud-globe-land2')]
  .forEach((p, i) => {
    if (!p) return;
    innerTl.to(p, {
      opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)',
    }, i === 0 ? 0 : 0.2);
  });

// Dots
if (dots.length) {
  innerTl.to(dots, {
    scale: 1, opacity: 1, duration: 0.5, stagger: 0.03, ease: 'back.out(1.3)',
  }, 0);
}

// ── الكروت في الـ scrubbed timeline، لما تخلص تشغّل الـ innerTl ──
introScreenTl.fromTo(
  ['#hud-card-anim1', '#hud-card-anim3'],
  { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 },
  { clipPath: 'inset(0% 0% 0% 0%)',   opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.2 },
  '<+0.5'
);

introScreenTl.fromTo(
  ['#hud-card-anim2', '#hud-card-anim4'],
  { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 },
  { clipPath: 'inset(0% 0% 0% 0%)',   opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.2 },
  '<'
);

// لما الكروت تخلص، شغّل الـ innerTl تلقائياً
introScreenTl.call(() => {
  innerTl.play();
}, [], '>');

introScreenTl.from('.hud-nav-border-left', {
  x: -150,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: 'power3.out',
}, '<-=0.5');
introScreenTl.from('.hud-nav-border-right', {
  x: 150,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: 'power3.out',
}, '<');
introScreenTl.to('.hud-nav-border-left', {
  x: -150,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: 'power3.out',
}, '>+=0.5');
introScreenTl.to('.hud-nav-border-right', {
  x: 150,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: 'power3.out',
}, '<');
introScreenTl.fromTo('.introScreen-logo', {
  scale: 2.5, opacity: 1,
}, {
  scale: 5.5, opacity: 0, duration: 1, ease: 'power2.inOut',
});
introScreenTl.fromTo('#intrologocontainer', {
  y: 0,
}, {
  y: 500, duration: 1, ease: 'power2.inOut',
},'<');
introScreenTl.to('#hud-card-anim-container', { y: 0, scale: 1, filter: 'blur(0px)' ,duration: 1, ease: 'power2.inOut' });

introScreenTl.to('#hud-center-title', {
    opacity: 1, filter: 'blur(0px)', y: 0, duration: 1, ease: 'power2.out',
  });
  introScreenTl.to('#hud-card-anim-container', { y: -40, scale: 0.7, filter: 'blur(8px)' ,duration: 1, ease: 'power2.inOut' });

  introScreenTl.fromTo('.introScreen-logo', {
    scale: 5.5, opacity: 0,
  }, {
    scale: 2.5, opacity: 1, duration: 1, ease: 'power2.inOut',
  });
  introScreenTl.fromTo('#intrologocontainer', {
    y: 500,
  }, {
    y: 0, duration: 1, ease: 'power2.inOut',
  },'<');

  introScreenTl.to('.hud-nav-border-left', {
    x: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  }, '>');
  introScreenTl.to('.hud-nav-border-right', {
    x: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  }, '<');

  introScreenTl.to('.hud-nav-border-left', {
    x: -150,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  }, '>+=0.5');
  introScreenTl.to('.hud-nav-border-right', {
    x: 150,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  }, '<');
  introScreenTl.to('#hud-card-anim-container', { scale: 0, filter: 'blur(20px)',opacity: 0,duration: 1, ease: 'power2.inOut' });
  introScreenTl.fromTo('.introScreen-logo', {
    scale: 2.5, opacity: 1,
  }, {
    scale: 5.5, opacity: 0, duration: 1, ease: 'power2.inOut',
  });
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
      start:   '13.35% top',
      // markers: true,
      id:      'section2pin',
      end:     '60% bottom',
      // id:'section2tl',
      pinnedContainer: this.boxSection.nativeElement,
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
   x:0, y: -90, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power2.inOut',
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
      start:   '26.65% top',
      pinnedContainer: this.boxSection.nativeElement,
      // markers: true,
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
      start:   '40% top',
      // markers: true,
      id:      'section4pin',
      end:     '110% bottom',
      // id:'section2tl',
      anticipatePin: 1,
      pin:     true,
      snap:    'labels',
      scrub:   true,
      pinnedContainer: this.boxSection.nativeElement,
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
        // this.ScrollTrigger?.refresh();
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
      start:   '55% top',
      // markers: true,
      id:      'scrollZoom',
      
      end:     '97% bottom',
      scrub:   0.5,
      onUpdate: (self: any) => {
        const t = self.progress;
        const eased = t * t * (3 - 2 * t); // smoothstep
        const zoom = ZOOM_START + (ZOOM_END - ZOOM_START) * eased;
        this.perspBox.setCamera(zoom, 0, 0);
      },
    onEnter:()=>{
      this.gsap.fromTo('.section5-content',{y: 400 ,opacity: 0}, {y: 200, opacity: 1, duration: 1, ease: 'power2.inOut'});
    },
    onEnterBack:()=>{
      // this.gsap.to('.section5-content', {y: 300 ,opacity: 0, duration: 1, ease: 'power2.inOut'});
    }
    });

  }
  @ViewChild('Divisions') Divisions!: ElementRef<HTMLElement>;


  private async initDivisions(): Promise<void> {
    await this.loadGsap();
    if (!isPlatformBrowser(this.platformId)) return;

    // ── Title char animation ──────────────────────────────────────────────
    const title = new this.SplitText('#Title', { type: 'chars' });
    this.gsap.fromTo(title.chars,
      { opacity: 0, y: 20, filter: 'blur(20px)' },
      {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 0.6, stagger: 0.04, ease: 'power2.inOut',
        scrollTrigger: { trigger: '#DivisionsSection', start: 'top 85%', id: 'divTitle' },
      }
    );

    // ── Per-division entrance animation ──────────────────────────────────
    const sections: HTMLElement[] = this.gsap.utils.toArray('.division');

    // All elements start hidden
    // this.gsap.set('.div-logo', { x: -140, opacity: 0 });
    // this.gsap.set('.div-text', { y:  70,  opacity: 0 });
    // this.gsap.set('.div-img',  { x:  140, opacity: 0, scale: 0.82 });

    const animateIn = (index: number) => {
      const el = sections[index];
      const logo = el.querySelector('.div-logo');
      const text = el.querySelector('.div-text');
      const img  = el.querySelector('.div-img');
      // reset first so re-visiting also plays the animation
      this.gsap.set(logo, { x: -140, opacity: 0 });
      this.gsap.set(text, { y:  70,  opacity: 0 });
      this.gsap.set(img,  { x:  140, opacity: 0, scale: 0.82 });

      const tl = this.gsap.timeline();
      tl.to(logo, { x: 0, opacity: 1, duration: 0.65, ease: 'power2.out' });
      tl.to(text, { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, '-=0.4');
      tl.to(img,  { x: 0, opacity: 1, scale: 1, duration: 0.75, ease: 'back.out(1.3)' }, '-=0.45');
    };

    // ── Horizontal scroll + pin + snap ───────────────────────────────────
    const container = this.Divisions.nativeElement;
    const divTl = this.gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        pin: true,
        anticipatePin: 1,
        pinSpacing: true,
        scrub: 1,
        // markers: true,
        id: 'divisions',
        snap: {
          snapTo: this.gsap.utils.snap(
            sections.map((_: any, i: number) => i / (sections.length - 1))
          ),
          duration: { min: 0.4, max: 0.9 },
          delay: 0,
          ease: 'power2.inOut',
        },
        end: () => `+=${sections.length * 100}%`,
        onEnter:       () => animateIn(0),
        onSnapComplete: (self: any) => {
          animateIn(Math.round(self.progress * (sections.length - 1)));
        },
      },
    });
    this.scrollTriggerInstance5 = divTl.scrollTrigger;

    divTl.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: 'none',
    });
  }
  @ViewChild('ProductsContainer') ProductsContainer!: ElementRef<HTMLElement>;

  private async initProducts(): Promise<void> {
    await this.loadGsap();
    if (!isPlatformBrowser(this.platformId)) return;

    const titleEl = document.querySelector('#ProductsTitle');
    const descEl  = document.querySelector('#ProductsDescription');
    if (!titleEl || !descEl) return;

    const title       = new this.SplitText(titleEl as HTMLElement, { type: 'words' });
    const description = new this.SplitText(descEl as HTMLElement, { type: 'words' });

    this.gsap.set(title.words,       { opacity: 0, filter: 'blur(12px)' });
    this.gsap.set(description.words, { opacity: 0, y: 24, filter: 'blur(12px)' });

    const productsTl = this.gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: {
        trigger: '#ProductsHeader',
        start: '-100% top',
        end: '130% 45%',
        scrub: 2.5,
        id: 'productsTitlePin',
        // markers: true,
        // pin:true,
        invalidateOnRefresh: true,
      },
    });
    productsTl.to(title.words, {
      opacity: 1, filter: 'blur(0px)', stagger: 0.22, duration: 2.5,
    });
    productsTl.to(description.words, {
      opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.08, duration: 2.5,
    }, '-=0.6');
    this.scrollTriggerInstanceProductsHeader = productsTl.scrollTrigger;

    const container = this.ProductsContainer.nativeElement;
    const ProductsBottomTl = this.gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        pin: true,
        // markers: true,
        anticipatePin: 1,
        pinSpacing: true,
        scrub: 1,
        id: 'products',
        end: '+=130%',
        invalidateOnRefresh: true,
      },
    });
    this.scrollTriggerInstance6 = ProductsBottomTl.scrollTrigger;

    const product1DescEl = document.querySelector('#Product1Description') as HTMLElement | null;
    const knowMoreBtn    = document.querySelector('#KnowMoreBtn') as HTMLElement | null;
    const product1Boxes  = this.gsap.utils.toArray('.products-container .product1') as HTMLElement[];

    if (product1DescEl && product1Boxes.length) {
      const p1Split = new this.SplitText(product1DescEl, { type: 'words' });
      const appStoreBtnText = new this.SplitText(document.getElementById('AppStoreText') as HTMLElement, { type: 'chars' });
      const googlePlayBtnText = new this.SplitText(document.getElementById('GooglePlayText') as HTMLElement, { type: 'chars' });
      const appStoreBtn = document.getElementById('AppStoreBtn') as HTMLElement;
      const googlePlayBtn = document.getElementById('GooglePlayBtn') as HTMLElement;

        this.gsap.set(appStoreBtnText.chars, { opacity: 0, filter: 'blur(16px)' });
        this.gsap.set(googlePlayBtnText.chars, { opacity: 0, filter: 'blur(16px)' });
        this.gsap.set(appStoreBtn, { opacity: 0, scale: 0 });
        this.gsap.set(googlePlayBtn, { opacity: 0, scale: 0 });
      // حالة البداية: الزر خارج الشاشة من اليمين
      this.gsap.set(p1Split.words, { opacity: 0, filter: 'blur(16px)' });
      if (knowMoreBtn) this.gsap.set(knowMoreBtn, { xPercent: 300, autoAlpha: 1 });

      const phoneBack  = document.getElementById('phone-back')  as HTMLElement | null;
      const phoneFront = document.getElementById('phone-front') as HTMLElement | null;

      // float tween references — نوقفهم ونشغلهم حسب الهوفر
      let floatBack:  any = null;
      let floatFront: any = null;

      const onEnter = () => {
        knowMoreBtn?.classList.add('arrows-active');

        // الزر يدخل من اليمين
        if (knowMoreBtn) {
          this.gsap.fromTo(knowMoreBtn, { xPercent: 300 }, { xPercent: 37, duration: 0.45, ease: 'power3.out' });
        }

        // الهواتف: الخلفي ينزل، الأمامي يطلع
        if (phoneBack)  this.gsap.to(phoneBack,  { y: -70, duration: 0.55, ease: 'power2.out' });
        if (phoneFront) this.gsap.to(phoneFront, { y:  40, duration: 0.55, ease: 'power2.out' });

        // بونس بعد ما يوصلوا لمكانهم الجديد
        if (phoneBack) {
          floatBack = this.gsap.to(phoneBack, {
            y: '-=14', duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.55,
          });
        }
        if (phoneFront) {
          floatFront = this.gsap.to(phoneFront, {
            y: '+=14', duration: 1.55, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.55,
          });
        }

        if (appStoreBtnText && googlePlayBtnText) {
          this.gsap.fromTo(appStoreBtnText.chars,  { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' }, { opacity: 1, visibility: 'visible', scale: 1, filter: 'blur(0px)', stagger: 0.05, duration: 0.5, ease: 'power2.out' });
          this.gsap.fromTo(googlePlayBtnText.chars, { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' }, { opacity: 1, visibility: 'visible', scale: 1, filter: 'blur(0px)', stagger: 0.05, duration: 0.5, ease: 'power2.out' });
        }
        if (appStoreBtn && googlePlayBtn) {
          this.gsap.fromTo(appStoreBtn,  { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
          this.gsap.fromTo(googlePlayBtn, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
        }
        this.gsap.to(p1Split.words, { opacity: 1, filter: 'blur(0px)', stagger: 0.05, duration: 0.5, ease: 'power2.out' });
      };

      const onLeave = () => {
        knowMoreBtn?.classList.remove('arrows-active');

        // وقف البونس وإرجاع الهواتف لمكانهم
        floatBack?.kill();
        floatFront?.kill();
        floatBack = floatFront = null;
        if (phoneBack)  this.gsap.to(phoneBack,  { y: 0, duration: 0.45, ease: 'power2.inOut' });
        if (phoneFront) this.gsap.to(phoneFront, { y: 0, duration: 0.45, ease: 'power2.inOut' });

        if (knowMoreBtn) {
          this.gsap.to(knowMoreBtn, { xPercent: 300, duration: 0.25, ease: 'power3.in' });
        }
        if (appStoreBtn && googlePlayBtn) {
          this.gsap.to(appStoreBtn,  { opacity: 0, scale: 0 });
          this.gsap.to(googlePlayBtn, { opacity: 0, scale: 0 });
        }
        if (appStoreBtnText && googlePlayBtnText) {
          this.gsap.to(appStoreBtnText.chars,  { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' });
          this.gsap.to(googlePlayBtnText.chars, { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' });
        }
        this.gsap.to(p1Split.words, { opacity: 0, filter: 'blur(16px)', stagger: 0.03, duration: 0.35, ease: 'power2.in' });
      };

      product1Boxes.forEach((box) => {
        box.addEventListener('mouseenter', onEnter);
        box.addEventListener('mouseleave', onLeave);
      });
    }

    // ── Product 2: Brainiacs hover animations ──────────────────────────
    const p2Desc      = document.querySelector('#Product2Description') as HTMLElement | null;
    const p2KnowMore  = document.querySelector('#KnowMoreBtn2')        as HTMLElement | null;
    const p2Phone     = document.querySelector('#p2-phone')            as HTMLElement | null;
    const p2Robot     = document.querySelector('#p2-robot')            as HTMLElement | null;
    const p2AppStore  = document.querySelector('#P2AppStoreBtn')       as HTMLElement | null;
    const p2GPlay     = document.querySelector('#P2GooglePlayBtn')     as HTMLElement | null;
    // const p2Headline  = document.querySelector('#P2Headline')          as HTMLElement | null;
    const p2Logo      = document.querySelector('#P2Logo')              as HTMLElement | null;
    const product2Boxes = this.gsap.utils.toArray('.products-container .product2') as HTMLElement[];

    if (product2Boxes.length) {
      const p2Split           = p2Desc     ? new this.SplitText(p2Desc, { type: 'words' }) : null;
      const p2AppStoreText    = document.getElementById('P2AppStoreText')    as HTMLElement | null;
      const p2GooglePlayText  = document.getElementById('P2GooglePlayText')  as HTMLElement | null;
      const p2AppStoreSplit   = p2AppStoreText   ? new this.SplitText(p2AppStoreText,   { type: 'chars' }) : null;
      const p2GooglePlaySplit = p2GooglePlayText ? new this.SplitText(p2GooglePlayText, { type: 'chars' }) : null;

      // حالة البداية — مطابقة product1
      if (p2Split)           this.gsap.set(p2Split.words,           { opacity: 0, filter: 'blur(12px)', y: 8 });
      if (p2AppStoreSplit)   this.gsap.set(p2AppStoreSplit.chars,   { opacity: 0, filter: 'blur(16px)' });
      if (p2GooglePlaySplit) this.gsap.set(p2GooglePlaySplit.chars, { opacity: 0, filter: 'blur(16px)' });
      if (p2AppStore)        this.gsap.set(p2AppStore,               { opacity: 0, scale: 0 });
      if (p2GPlay)           this.gsap.set(p2GPlay,                  { opacity: 0, scale: 0 });
      if (p2KnowMore)        this.gsap.set(p2KnowMore,               { x: 220, autoAlpha: 1 });

      let p2Float: any = null;

      const p2Enter = () => {
        if (p2KnowMore) {
          p2KnowMore.classList.add('arrows-active');
          this.gsap.to(p2KnowMore, { x: 0, duration: 0.42, ease: 'power3.out' });
        }
        if (p2Robot) this.gsap.to(p2Robot, { y: -22, duration: 0.5, ease: 'power2.out' });
        if (p2Phone) {
          this.gsap.to(p2Phone, { y: -18, duration: 0.5, ease: 'power2.out' });
          p2Float = this.gsap.to(p2Phone, { y: '-=14', duration: 1.65, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5 });
        }
        if (p2Split) this.gsap.to(p2Split.words, { opacity: 1, filter: 'blur(0px)', y: 0, stagger: 0.045, duration: 0.5, ease: 'power2.out' });
        // شارات — نفس منطق product1: scale الكارت ثم chars
        if (p2AppStore)  this.gsap.fromTo(p2AppStore,  { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
        if (p2GPlay)     this.gsap.fromTo(p2GPlay,     { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out', delay: 0.07 });
        if (p2AppStoreSplit)   this.gsap.fromTo(p2AppStoreSplit.chars,   { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' }, { opacity: 1, visibility: 'visible', scale: 1, filter: 'blur(0px)', stagger: 0.05, duration: 0.5, ease: 'power2.out' });
        if (p2GooglePlaySplit) this.gsap.fromTo(p2GooglePlaySplit.chars, { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' }, { opacity: 1, visibility: 'visible', scale: 1, filter: 'blur(0px)', stagger: 0.05, duration: 0.5, ease: 'power2.out' });
      };

      const p2Leave = () => {
        if (p2KnowMore) {
          p2KnowMore.classList.remove('arrows-active');
          this.gsap.to(p2KnowMore, { x: 220, duration: 0.28, ease: 'power3.in' });
        }
        p2Float?.kill(); p2Float = null;
        if (p2Robot) this.gsap.to(p2Robot, { y: 0, duration: 0.4, ease: 'power2.inOut' });
        if (p2Phone) this.gsap.to(p2Phone, { y: 0, duration: 0.4, ease: 'power2.inOut' });
        if (p2Split)           this.gsap.to(p2Split.words,           { opacity: 0, filter: 'blur(12px)', y: 8, stagger: 0.025, duration: 0.3, ease: 'power2.in' });
        if (p2AppStore)        this.gsap.to(p2AppStore,               { opacity: 0, scale: 0, duration: 0.25 });
        if (p2GPlay)           this.gsap.to(p2GPlay,                  { opacity: 0, scale: 0, duration: 0.25 });
        if (p2AppStoreSplit)   this.gsap.to(p2AppStoreSplit.chars,   { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' });
        if (p2GooglePlaySplit) this.gsap.to(p2GooglePlaySplit.chars, { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' });
      };

      product2Boxes.forEach((box) => {
        box.addEventListener('mouseenter', p2Enter);
        box.addEventListener('mouseleave', p2Leave);
      });
    }

    // ── Product 3: iLibrary hover animations ──────────────────────────
    const p3Desc        = document.querySelector('#Product3Description') as HTMLElement | null;
    const p3KnowMore    = document.querySelector('#KnowMoreBtn3')        as HTMLElement | null;
    const p3Phone       = document.querySelector('#p3-phone')            as HTMLElement | null;
    const p3AppStore    = document.querySelector('#P3AppStoreBtn')       as HTMLElement | null;
    const p3GPlay       = document.querySelector('#P3GooglePlayBtn')     as HTMLElement | null;
    const p3AppStoreText    = document.getElementById('P3AppStoreText')    as HTMLElement | null;
    const p3GooglePlayText  = document.getElementById('P3GooglePlayText')  as HTMLElement | null;
    const product3Boxes = this.gsap.utils.toArray('.products-container .product3') as HTMLElement[];

    if (product3Boxes.length) {
      const p3Split           = p3Desc          ? new this.SplitText(p3Desc,         { type: 'words' }) : null;
      const p3AppStoreSplit   = p3AppStoreText   ? new this.SplitText(p3AppStoreText,   { type: 'chars' }) : null;
      const p3GooglePlaySplit = p3GooglePlayText ? new this.SplitText(p3GooglePlayText, { type: 'chars' }) : null;

      // حالة البداية
      if (p3Split)           this.gsap.set(p3Split.words,           { opacity: 0, filter: 'blur(12px)', y: 8 });
      if (p3AppStoreSplit)   this.gsap.set(p3AppStoreSplit.chars,   { opacity: 0, filter: 'blur(16px)' });
      if (p3GooglePlaySplit) this.gsap.set(p3GooglePlaySplit.chars, { opacity: 0, filter: 'blur(16px)' });
      if (p3AppStore)        this.gsap.set(p3AppStore,               { opacity: 0, scale: 0 });
      if (p3GPlay)           this.gsap.set(p3GPlay,                  { opacity: 0, scale: 0 });
      if (p3KnowMore)        this.gsap.set(p3KnowMore,               { x: 220, autoAlpha: 1 });

      let p3Float: any = null;

      const p3Enter = () => {
        if (p3KnowMore) {
          p3KnowMore.classList.add('arrows-active', 'light-btn');
          this.gsap.to(p3KnowMore, { x: 0, duration: 0.42, ease: 'power3.out' });
        }
        if (p3Phone) {
          this.gsap.to(p3Phone, { y: -20, duration: 0.5, ease: 'power2.out' });
          p3Float = this.gsap.to(p3Phone, { y: '-=14', duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5 });
        }
        if (p3Split) this.gsap.to(p3Split.words, { opacity: 1, filter: 'blur(0px)', y: 0, stagger: 0.045, duration: 0.5, ease: 'power2.out' });
        if (p3AppStore)  this.gsap.fromTo(p3AppStore,  { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
        if (p3GPlay)     this.gsap.fromTo(p3GPlay,     { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out', delay: 0.07 });
        if (p3AppStoreSplit)   this.gsap.fromTo(p3AppStoreSplit.chars,   { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' }, { opacity: 1, visibility: 'visible', scale: 1, filter: 'blur(0px)', stagger: 0.05, duration: 0.5, ease: 'power2.out' });
        if (p3GooglePlaySplit) this.gsap.fromTo(p3GooglePlaySplit.chars, { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' }, { opacity: 1, visibility: 'visible', scale: 1, filter: 'blur(0px)', stagger: 0.05, duration: 0.5, ease: 'power2.out' });
      };

      const p3Leave = () => {
        if (p3KnowMore) {
          p3KnowMore.classList.remove('arrows-active', 'light-btn');
          this.gsap.to(p3KnowMore, { x: 220, duration: 0.28, ease: 'power3.in' });
        }
        p3Float?.kill(); p3Float = null;
        if (p3Phone) this.gsap.to(p3Phone, { y: 0, duration: 0.4, ease: 'power2.inOut' });
        if (p3Split)           this.gsap.to(p3Split.words,           { opacity: 0, filter: 'blur(12px)', y: 8, stagger: 0.025, duration: 0.3, ease: 'power2.in' });
        if (p3AppStore)        this.gsap.to(p3AppStore,               { opacity: 0, scale: 0, duration: 0.25 });
        if (p3GPlay)           this.gsap.to(p3GPlay,                  { opacity: 0, scale: 0, duration: 0.25 });
        if (p3AppStoreSplit)   this.gsap.to(p3AppStoreSplit.chars,   { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' });
        if (p3GooglePlaySplit) this.gsap.to(p3GooglePlaySplit.chars, { opacity: 0, visibility: 'hidden', scale: 0, filter: 'blur(16px)' });
      };

      product3Boxes.forEach((box) => {
        box.addEventListener('mouseenter', p3Enter);
        box.addEventListener('mouseleave', p3Leave);
      });
    }
  }
  // ── Partners section ────────────────────────────────────────────────────
  private async initPartners(): Promise<void> {
    await this.loadGsap();
    if (!isPlatformBrowser(this.platformId)) return;

    const triggerEl = this.partnersSection.nativeElement;
    const q = this.gsap.utils.selector(triggerEl);

    const splitText = new this.SplitText(q('p#section8Text2'), {
      type: 'words',
      wordsClass: 'word',
    });

    const partnersTl = this.gsap.timeline({
      id: 'section8TL',
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top top',
        end: '+=1500 bottom',
        scrub: true,
        anticipatePin: 1,
        // pinSpacing: false,
        pin: true,
        snap: {
          snapTo: 'labelsDirectional',
          duration: { min: 0.9, max: 1.5 },
          ease: 'power1.inOut',
        },
        once: true,
      },
    });

    this.scrollTriggerInstancePartners = partnersTl.scrollTrigger;

    partnersTl
      .fromTo('#section8Text1',
        { xPercent: 600, filter: 'blur(20px)', opacity: 0 },
        { xPercent: 0, filter: 'blur(0px)', opacity: 1, duration: 0.9, ease: 'none' }
      )
      .fromTo('#section8Text2',
        { xPercent: 700 },
        { xPercent: 0, ease: 'none' },
        '<+0.5'
      )
      .fromTo(splitText.words,
        { filter: 'blur(20px)', opacity: 0 },
        { filter: 'blur(0px)', opacity: 1, stagger: 0.04 },
        '<'
      );

    this.gsap.set(q('#logosRow1 .mini-card'), { xPercent: 200, opacity: 0 });

    partnersTl
      .to(q('#logosRow1 .mini-card'), {
        xPercent: 0, opacity: 1, duration: 0.9, ease: 'none', stagger: 0.04,
      }, '>-0.5')
      .fromTo(q('#logosRow2'),
        { xPercent: -200, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.9, ease: 'none' },
        '<'
      )
      .addLabel('row2Done')
      .fromTo(q('#logosRow3'),
        { xPercent: 200, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.9, ease: 'none' },
        '<+0.1'
      )
      .fromTo('#partnersSliderArrows', { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'none' }, '<+0.5')
      .addLabel('row3Done');

    this.gsap.set('.partner-container2', { xPercent: 400, opacity: 0 });
    this.gsap.set('.partner-container3', { xPercent: 600, opacity: 0 });

    this.partnersSliderTL = this.gsap.timeline({ paused: true })
      .addLabel('slide0', 0)
      .to(
        ['#logosRow1 .mini-card', '#logosRow2 .mini-card', '#logosRow3 .mini-card'],
        { xPercent: -200, opacity: 0, duration: 0.4, stagger: 0.02, ease: 'power2.inOut' }
      )
      .to('.partner-container2', { xPercent: 0, opacity: 1, duration: 0.4, ease: 'power2.inOut' }, '<')
      .fromTo(
        ['#logosRow4 .mini-card', '#logosRow5 .mini-card'],
        { xPercent: 200, opacity: 0 },
        { xPercent: 0, opacity: 1, stagger: 0.04, duration: 0.5, ease: 'power2.inOut' }
      )
      .addLabel('slide1')
      .to(
        ['#logosRow4 .mini-card', '#logosRow5 .mini-card'],
        { xPercent: -200, opacity: 0, duration: 0.5, stagger: 0.04, ease: 'power2.inOut' }
      )
      .to('.partner-container3', { xPercent: 0, opacity: 1, duration: 0.4, ease: 'power2.inOut' }, '<')
      .fromTo(
        ['#logosRow6 .mini-card', '#logosRow7 .mini-card'],
        { xPercent: 200, opacity: 0 },
        { xPercent: 0, opacity: 1, stagger: 0.04, duration: 0.4, ease: 'power2.inOut' }
      )
      .addLabel('slide2');
  }

  onPartnersNext(): void {
    if (this.partnersCurrentSlide < this.partnersTotalSlides) {
      this.partnersCurrentSlide++;
      this.partnersSliderTL?.tweenTo(`slide${this.partnersCurrentSlide}`, {
        duration: 0.6, ease: 'power2.inOut',
      });
    }
  }

  onPartnersPrev(): void {
    if (this.partnersCurrentSlide > 0) {
      this.partnersCurrentSlide--;
      this.partnersSliderTL?.tweenTo(`slide${this.partnersCurrentSlide}`, {
        duration: 0.6, ease: 'power2.inOut',
      });
    }
  }

  ngOnDestroy(): void {
    this.scrollTriggerInstance?.kill();
    this.scrollTriggerInstance2?.kill();
    this.scrollTriggerInstance3?.kill();
    this.scrollTriggerInstance4?.kill();
    this.scrollTriggerInstance5?.kill();
    this.scrollTriggerInstance6?.kill();
    this.scrollTriggerInstanceProductsHeader?.kill();
    this.scrollTriggerInstancePartners?.kill();
  }
}
