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

  @ViewChild('section8', { static: true }) section8!: ElementRef<HTMLElement>;
// private section8Text2!: SplitText;
splitText!: SplitText;
  public section8Timeline?: gsap.core.Timeline;
  private ctx?: gsap.Context;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private host: ElementRef<HTMLElement>
  ) {}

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

      // document.fonts.ready.then(() => {
        this.splitText = new SplitText('p#section8Text2', {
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
          end: '+=2900 bottom',
          scrub: true,
          pin: true,
          // invalidateOnRefresh: true,
          // anticipatePin: 1,
          // لو مش مستخدم ScrollSmoother/locomotive… غالبًا سيبها مقفولة
          // pinType: 'transform',

          // markers: true,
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

      // tl.fromTo("#section8Text2", {
      //   xPercent: 700,
      // }, {
      //   xPercent: 0,
      //           duration: 0.9,
      //   ease: 'none'
      // },'<+0.2');
      tl.fromTo(this.splitText.words, {
        xPercent: 700,
        filter: 'blur(20px)',
        opacity: 0
      }, {
        xPercent: 0,
        filter: 'blur(0px)',
        opacity: 1,
        duration: 0.9,
        ease: "power4",
        stagger: 0.04
      },'<+0.5');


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

      // tl.fromTo('#logosRow2', {
      //   xPercent: -200,
      //   opacity: 0,
      // }, {
      //   xPercent: 0,
      //   opacity: 1,
      //   duration: 0.9,
      //   ease: 'none'
      // }, '>-0.4');

      // tl.fromTo('#logosRow3', {
      //   xPercent: 200,
      //   opacity: 0,
      // }, {
      //   xPercent: 0,
      //   opacity: 1,
      //   duration: 0.9,
      //   ease: 'none'
      // }, '>-0.3');

    }, this.host.nativeElement);
  }

  ngOnDestroy(): void {
    // ✅ بيقتل التايملاين + الـ ScrollTrigger اللي اتعملوا في الكونتكست
    this.ctx?.revert();
  }

  onPrev() {}
  onNext() {}
}