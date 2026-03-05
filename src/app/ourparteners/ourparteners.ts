import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SliderIndicatorComponent } from "../shared/slider-indicator/slider-indicator";
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger, SplitText);
@Component({
  selector: 'app-ourparteners',
  standalone: true,
  imports: [SliderIndicatorComponent],
  templateUrl: './ourparteners.html',
  styleUrl: './ourparteners.css',
})
export class Ourparteners implements AfterViewInit, OnDestroy {
  partners1 = [
    { id: 1, image: './website materials/partners colored/1.png' },
    { id: 2, image: './website materials/partners colored/2.png' },
    { id: 3, image: './website materials/partners colored/3.png' },
    { id: 4, image: './website materials/partners colored/4.png' },
    { id: 5, image: './website materials/partners colored/5.png' },
    { id: 6, image: './website materials/partners colored/6.png' },
    { id: 7, image: './website materials/partners colored/7.png' },
  ];
  partners2 = [
    { id: 8, image: './website materials/partners colored/8.png' },
    { id: 9, image: './website materials/partners colored/9.png' },
    { id: 10, image: './website materials/partners colored/10.png' },
    { id: 11, image: './website materials/partners colored/11.png' },
    { id: 12, image: './website materials/partners colored/12.png' },
    { id: 13, image: './website materials/partners colored/13.png' },
    { id: 14, image: './website materials/partners colored/14.png' },
   ];  
  partners3 = [
    { id: 15, image: './website materials/partners colored/15.png' },
    { id: 16, image: './website materials/partners colored/16.png' },
    { id: 17, image: './website materials/partners colored/17.png' },
    { id: 18, image: './website materials/partners colored/18.png' },
    { id: 19, image: './website materials/partners colored/19.png' },
  ];  

  partners4 = [
    { id: 20, image: './website materials/partners colored/20.png' },
    { id: 21, image: './website materials/partners colored/21.png' },
    { id: 22, image: './website materials/partners colored/22.png' },
    { id: 23, image: './website materials/partners colored/23.png' },
    { id: 24, image: './website materials/partners colored/24.png' },
    { id: 25, image: './website materials/partners colored/25.png' },
    { id: 26, image: './website materials/partners colored/26.png' },
    { id: 27, image: './website materials/partners colored/27.png' },
  ];
  // partners5 = [
  //   { id: 28, image: './website materials/partners colored/28.png' },
  //   { id: 29, image: './website materials/partners colored/29.png' },
  //   { id: 30, image: './website materials/partners colored/30.png' },
  // ];
  @ViewChild('section8', { static: true }) section8!: ElementRef<HTMLElement>;
// private section8Text2!: SplitText;
splitText!: SplitText;
  public section8Timeline?: gsap.core.Timeline;
  private ctx?: gsap.Context;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private host: ElementRef<HTMLElement>
  ) {}
  // ngAfterViewInit() {}
 ngAfterViewInit() {
    // ✅ وقف كل حاجة على السيرفر
    if (!isPlatformBrowser(this.platformId)) return;

    // ✅ حمّل البلجن في المتصفح فقط
    // const mod = await import('gsap/ScrollTrigger');
    // const mod2 = await import('gsap/SplitText');
    // const ScrollTrigger = (mod as any).ScrollTrigger || (mod as any).default;
    // const SplitText = (mod2 as any).SplitText || (mod2 as any).default;
    // gsap.registerPlugin(ScrollTrigger, SplitText);

    //  this.section8Text2 = new SplitText('#section8Text2', {
    //   type: 'words',
    //   wordsClass: 'word',
    // });
    
    // ✅ خلي كل selectors scoped داخل الكمبوننت + تنظيف تلقائي
    this.ctx = gsap.context(() => {
      const triggerEl = this.section8.nativeElement;
      const q = gsap.utils.selector(triggerEl);
    
      // this.splitText = new SplitText(q('#section8Text2'), {
      //   type: 'words',
      //   wordsClass: 'word',
      // });
      // document.fonts.ready.then(() => {
        this.splitText = new SplitText(q('p#section8Text2'), {
          type: 'words',
          wordsClass: 'word',
        });
      // });
      // console.log(document.getElementById('section8Text2'));
      this.section8Timeline = gsap.timeline({
        id: 'section8TL',
        scrollTrigger: {
          id: 'section8Trigger',
          trigger: triggerEl,          // ✅ عنصر فعلي بدل '#section8'
          start: 'top top',
          end: '+=1500 bottom',
          scrub: true,
          pin: true,
          snap: {
            snapTo: 'labelsDirectional',     // snap لأقرب label (حسب الاتجاه)
            duration: { min: 0.9, max: 1.5 },
            // delay: 0.1,
            ease: 'power1.inOut',
          },
          // invalidateOnRefresh: true,
          // anticipatePin: 1,
          // لو مش مستخدم ScrollSmoother/locomotive… غالبًا سيبها مقفولة
          // pinType: 'transform',

          markers: true,
          // scroller: "#smooth-wrapper",
        }
      });

      const tl = this.section8Timeline;

      tl.fromTo('#section8Text1', {
        xPercent: 600,
        filter: 'blur(20px)',
        opacity: 0
      }, {
        xPercent: 0,
        filter: 'blur(0px)',
        opacity: 1,
        duration: 0.9,
        ease: 'none'
      });
      // tl.addLabel('afterText1');  
      tl.fromTo("#section8Text2", {
        xPercent: 700,
      }, {
        xPercent: 0,
                // duration: 0.9,
        ease: 'none'
      },'<+0.5');
      tl.fromTo(this.splitText.words, {
        // xPercent: 700,
        filter: 'blur(20px)',
        opacity: 0
      }, {
        xPercent: 0,
        filter: 'blur(0px)',
        opacity: 1,
        // duration: 0.9,
        // ease: "power4",
        stagger: 0.04
      },'<');
      // tl.addLabel('afterText2');  

      // tl.fromTo('#section8', {
      //   backgroundColor: '#282828',
      //   color: 'white'
      // }, {
      //   backgroundColor: 'white',
      //   color: 'black'
      // }, '>-0.5');

      // tl.fromTo('#section8Text2', {
      //   yPercent: -1070,
      //   filter: 'blur(0px)',
      //   opacity: 1,
      // }, {
      //   yPercent: -1330,
      //   ease: 'none',
      //   duration: 0.4
      // }, '>+0.5');

      // tl.fromTo('#logosRow1', {
      //   xPercent: 200,
      //   opacity: 0,
      // }, {
      //   xPercent: 0,
      //   opacity: 1,
      //   duration: 0.9,
      //   ease: 'none'
      // }, '>-0.5');
      gsap.set(q('#logosRow1 .mini-card'), {
        xPercent: 200,
        opacity: 0,
      }),
      tl.to(q('#logosRow1 .mini-card'),  {
        xPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'none',
        stagger: 0.04,
        // snap: {
        //   xPercent:0,
        //   duration: 0.9,
        // },
      }, '>-0.5');
      // tl.addLabel('row1Done');  
      tl.fromTo(q('#logosRow2'), {
        xPercent: -200,
        opacity: 0,
      }, {
        xPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'none'
      }, '<');  
      tl.addLabel('row2Done');  

      tl.fromTo(q('#logosRow3'), {
        xPercent: 200,
        opacity: 0,
      }, {
        xPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'none'
        }, '<+0.1');
      tl.addLabel('row3Done');  
    }, this.host.nativeElement);
  }

  ngOnDestroy(): void {
    // ✅ بيقتل التايملاين + الـ ScrollTrigger اللي اتعملوا في الكونتكست
    this.ctx?.revert();
  }

  onPrev() {}
  onNext() {}
}