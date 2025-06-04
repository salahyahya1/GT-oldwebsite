import { Component, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import gsap from 'gsap';
import { CommonModule } from '@angular/common';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductItemComponent } from '../../shared/product-item/product-item.component';
import { AnimatedSequenceComponent } from '../../shared/animated-sequence/animated-sequence.component';
@Component({
  selector: 'app-section7',
  imports: [VideoBackgroundComponent, CommonModule, ProductItemComponent, AnimatedSequenceComponent],
  templateUrl: './section7.component.html',
  styleUrl: './section7.component.scss'
})
export class Section7Component {
  public section7Timeline!: GSAPTimeline;

  currentImageUrl: string = '/website materials/products images/use this/ezgif-2d2d592b3c242f.png';
  currentImageUrl1: string = '/website materials/products images/use this/ezgif-24f1a35741a66b.png';
  currentImageUrl2: string = '/website materials/products images/use this/ezgif-29a6e3a1f068d0.png';
  // currentImageUrl3: string = '/website materials/products images/use this/ezgif-2d2d592b3c242f.png';
  // @ViewChild(AnimatedSequenceComponent) animatedSequence!: AnimatedSequenceComponent;
  @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;

  @ViewChild('sprite', { static: true }) spriteRef!: ElementRef;
  @ViewChild('sequence1', { static: true }) sequence1!: ElementRef;
  @ViewChild('myIcon', { static: true }) myIcon!: ElementRef<SVGElement>;

  ngAfterViewInit(): void {
    const [animated1, animated2] = this.animatedSequences.toArray();
    animated1.playForwardAnimation();

    // التحكم في النسخة الثانية
    animated2.playForwardAnimation2();
    gsap.registerPlugin(ScrollTrigger);
    this.section7Timeline = gsap.timeline({
      id: 'section7TL',
      scrollTrigger: {
        id: 'section7Trigger',
        trigger: '#section7',
        start: 'top top',
        end: '+=7000 bottom',
        scrub: true,
        pin: true,
        // markers: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper",
      }
    });


    const buttonDuration = 1.5;
    const borderStartDuration = buttonDuration; // هيكمل لاحقًا
    const circleStartOffset = 0.15; // بعد 0.3 من بداية الأوائل
    const circleDuration = 0.75; // أقل من buttonDuration
    this.section7Timeline.fromTo("#whiteOverlay", {
      opacity: 1,
    }, {
      opacity: 0,
      duration: 1.5,
      ease: "power2.out"
    });
    this.section7Timeline.fromTo(".svg-button-wrapper2", {
      yPercent: 500,
      filter: 'blur(10px)',
    }, {
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'none',
      duration: buttonDuration
    });


    this.section7Timeline.fromTo("#svgBorderRect2", {
      strokeDasharray: 500,
      strokeDashoffset: 500,
    }, {
      strokeDashoffset: 250,
      ease: 'none',
      duration: buttonDuration
    }, `<`);

    this.section7Timeline.fromTo("#CircleButton2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: circleDuration
    }, `<+${circleStartOffset}`);

    this.section7Timeline.fromTo("#svgBorderRect2", {
      strokeDashoffset: 250,
    }, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 2
    }, '>');

    this.section7Timeline.fromTo("#section7Text1", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: 1
    }, '<1');
    this.section7Timeline.fromTo("#section7Text2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: 1
    }, '<1');
    // this.section7Timeline.set("#section6TextSvg", { yPercent: 0 })
    this.section7Timeline.fromTo(".svg-button-wrapper2", {
      yPercent: 0
    }, {
      yPercent: -500,
      filter: 'blur(10px)',
      ease: 'none',
    }, '>');
    this.section7Timeline.fromTo("#section7Text", {
      yPercent: 0
    }, {
      yPercent: -400,
      filter: 'blur(10px)',
      ease: 'none',
      duration: 1.5
    }, '<');
    // this.section7Timeline.fromTo("#Product1Container", {
    //   backgroundColor: 'transparent'
    // }, {
    //   backgroundColor: 'white',
    //   onComplete: () => {
    //     this.animatedSequence.playForwardAnimation();
    //   }, onReverseComplete: () => {
    //     this.animatedSequence.playReverseAnimation()
    //   }
    // }, '>-1');
    this.section7Timeline.fromTo("#Product1Container", {
      backgroundColor: 'transparent'
    }, {
      backgroundColor: 'white',
      onComplete: () => {
        // animated1.hideproduct()
        // تشغيل playForwardAnimation بعد اكتمال ظهور الصفحة البيضاء
        // animated1.playForwardAnimation();
      },
      // onReverseComplete: () => {
      //   // تشغيل playReverseAnimation قبل بدء اختفاء الصفحة البيضاء
      //   this.animatedSequence.playReverseAnimation();
      //   gsap.to("#Product1Container", {
      //     backgroundColor: 'transparent',
      //     duration: 1 // مدة أقل من مدة الانيميشن العكسي
      //   });

      // }
      // onReverseStart: () => {
      //   // ننتظر انتهاء انيميشن الهاتف قبل بدء اختفاء الخلفية البيضاء
      //   this.animatedSequence.playReverseAnimation().then(() => {
      //     gsap.to("#Product1Container", {
      //       backgroundColor: 'transparent',
      //       duration: 0.3
      //     });
      //   });
      // }
    }, '>-0.5');
    // gsap.set('#productLogo', { autoAlpha: 0, yPercent: -10 })
    // gsap.set('#productText', { autoAlpha: 0, yPercent: -10 })

    // gsap.set('#TextLogoContainer', { autoAlpha: 0, yPercent: -10 })
    // gsap.set('#productText', { autoAlpha: 0 })
    this.section7Timeline.fromTo("#TextLogoContainer", {
      yPercent: -10,
      filter: 'blur(5px)',
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      filter: 'blur(0px)',
      yPercent: 50,
      ease: 'none',
      duration: 1,
      onComplete: () => {
        // gsap.fromTo('#productText', { autoAlpha: 0, yPercent: -10 }, { autoAlpha: 1, yPercent: 50 })
      }, onReverseComplete: () => {
        // gsap.fromTo('#productText', { autoAlpha: 1, yPercent: 50 }, { autoAlpha: 0, yPercent: -10 })
        animated1.playReverseAnimation()
      }
    }, '>+0.2');


    this.section7Timeline.fromTo("#TextLogoContainer", {
      yPercent: 50,
      filter: 'blur(0px)',
      autoAlpha: 1
    }, {
      filter: 'blur(5px)',
      autoAlpha: 0,
      yPercent: 150,
      ease: 'none',
      duration: 1,
      onComplete: () => {
        // animated1.hideproduct()
      }
      , onReverseComplete: () => {
        animated1.showproduct()

        animated1.playForwardAnimation()
      }
    }, '>+0.7');

    // this.section7Timeline.fromTo("#Product2Container", {
    //   backgroundColor: 'transparent'
    // }, {
    //   backgroundColor: 'white',
    //   onComplete: () => {
    //     // تشغيل playForwardAnimation بعد اكتمال ظهور الصفحة البيضاء
    //     animated2.playForwardAnimation2();
    //   },
    //   // onReverseComplete: () => {
    //   //   // تشغيل playReverseAnimation قبل بدء اختفاء الصفحة البيضاء
    //   //   this.animatedSequence.playReverseAnimation();
    //   //   gsap.to("#Product1Container", {
    //   //     backgroundColor: 'transparent',
    //   //     duration: 1 // مدة أقل من مدة الانيميشن العكسي
    //   //   });

    //   // }
    //   // onReverseStart: () => {
    //   //   // ننتظر انتهاء انيميشن الهاتف قبل بدء اختفاء الخلفية البيضاء
    //   //   this.animatedSequence.playReverseAnimation().then(() => {
    //   //     gsap.to("#Product1Container", {
    //   //       backgroundColor: 'transparent',
    //   //       duration: 0.3
    //   //     });
    //   //   });
    //   // }
    // }, '>+0.5');
    this.section7Timeline.fromTo("#TextLogoContainer2", {
      yPercent: -10,
      filter: 'blur(5px)',
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      filter: 'blur(0px)',
      yPercent: 50,
      ease: 'none',
      duration: 1,
      onComplete: () => {
        // gsap.fromTo('#productText', { autoAlpha: 0, yPercent: -10 }, { autoAlpha: 1, yPercent: 50 })
        animated1.changeImageUrl(this.currentImageUrl2)
        animated2.showproduct2()
        animated2.playForwardAnimation2()
      }, onReverseComplete: () => {
        // gsap.fromTo('#productText', { autoAlpha: 1, yPercent: 50 }, { autoAlpha: 0, yPercent: -10 })
        animated2.playReverseAnimation2()
        animated1.hideproduct()
      }
    }, '>+0.2');


    this.section7Timeline.fromTo("#TextLogoContainer2", {
      backgroundColor: 'transparent',
      autoAlpha: 1,
      yPercent: 50,
      filter: 'blur(0px)'
    }, {
      backgroundColor: 'white',
      autoAlpha: 0,
      yPercent: 100,
      filter: 'blur(5px)',
      duration: 1,
      ease: 'power2.out',
      onStart: () => {
        // animated2.playForwardAnimation2();
      },
      onReverseComplete: () => {
        animated1.hideproduct()

        animated1.playForwardAnimation()
        // animated1.hideproduct()
        // animated2.playReverseAnimation2();
      }
    }, '>+1'); // Added delay to ensure sequential appearance

  }



}
