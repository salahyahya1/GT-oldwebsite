
// export class Ourparteners implements AfterViewInit, OnDestroy {
//   partners1 = [
//     { id: 1, image: './website materials/partners colored/1.png' },
//     { id: 2, image: './website materials/partners colored/2.png' },
//     { id: 3, image: './website materials/partners colored/3.png' },
//     { id: 4, image: './website materials/partners colored/4.png' },
//     { id: 5, image: './website materials/partners colored/5.png' },
//     { id: 6, image: './website materials/partners colored/6.png' },
//     { id: 7, image: './website materials/partners colored/7.png' },
//   ];
//   partners2 = [
//     { id: 8, image: './website materials/partners colored/8.png' },
//     { id: 9, image: './website materials/partners colored/9.png' },
//     { id: 10, image: './website materials/partners colored/10.png' },
//     { id: 11, image: './website materials/partners colored/11.png' },
//     { id: 12, image: './website materials/partners colored/12.png' },
//     { id: 13, image: './website materials/partners colored/13.png' },
//     { id: 14, image: './website materials/partners colored/14.png' },
//    ];  
//   partners3 = [
//     { id: 15, image: './website materials/partners colored/15.png' },
//     { id: 16, image: './website materials/partners colored/16.png' },
//     { id: 17, image: './website materials/partners colored/17.png' },
//     { id: 18, image: './website materials/partners colored/18.png' },
//     { id: 19, image: './website materials/partners colored/19.png' },
//   ];  

//   partners4 = [
//     { id: 20, image: './website materials/partners colored/20.png' },
//     { id: 21, image: './website materials/partners colored/21.png' },
//     { id: 22, image: './website materials/partners colored/22.png' },
//     { id: 23, image: './website materials/partners colored/23.png' },
//     { id: 24, image: './website materials/partners colored/24.png' },
//     { id: 25, image: './website materials/partners colored/25.png' },
//     { id: 26, image: './website materials/partners colored/26.png' },
//     // { id: 27, image: './website materials/partners colored/27.png' },
//   ];
//   // partners5 = [
//   //   { id: 28, image: './website materials/partners colored/28.png' },
//   //   { id: 29, image: './website materials/partners colored/29.png' },
//   //   { id: 30, image: './website materials/partners colored/30.png' },
//   // ];
//   @ViewChild('section8', { static: true }) section8!: ElementRef<HTMLElement>;
// // private section8Text2!: SplitText;
// splitText!: SplitText;
//   public section8Timeline?: gsap.core.Timeline;
//   private ctx?: gsap.Context;
//   visibility = false;
//   constructor(
//     @Inject(PLATFORM_ID) private platformId: object,
//     private host: ElementRef<HTMLElement>
//   ) {}
//   silde1:boolean=true;
//   silde2:boolean=false;
//   silde3:boolean=false;

//   sliderTL!: gsap.core.Timeline;
//   ngAfterViewInit() {

//     if (!isPlatformBrowser(this.platformId)) return;
//     this.ctx = gsap.context(() => {
//       const triggerEl = this.section8.nativeElement;
//       const q = gsap.utils.selector(triggerEl);
    
//       this.splitText = new SplitText(q('p#section8Text2'), {
//           type: 'words',
//           wordsClass: 'word',
//         });
//       this.section8Timeline = gsap.timeline({
//         id: 'section8TL',
//         scrollTrigger: {
//           id: 'section8Trigger',
//           trigger: triggerEl,
//           start: 'top top',
//           end: '+=1500 bottom',
//           scrub: true,
//           pin: true,
//           snap: {
//             snapTo: 'labelsDirectional',
//             duration: { min: 0.9, max: 1.5 },
//             // delay: 0.1,
//             ease: 'power1.inOut',
//           },
//           markers: true,
//         }
//       });

//       const tl = this.section8Timeline;

//       tl.fromTo('#section8Text1', {
//         xPercent: 600,
//         filter: 'blur(20px)',
//         opacity: 0
//       }, {
//         xPercent: 0,
//         filter: 'blur(0px)',
//         opacity: 1,
//         duration: 0.9,
//         ease: 'none'
//       });
//       // tl.addLabel('afterText1');  
//       tl.fromTo("#section8Text2", {
//         xPercent: 700,
//       }, {
//         xPercent: 0,
//                 // duration: 0.9,
//         ease: 'none'
//       },'<+0.5');
//       tl.fromTo(this.splitText.words, {
//         // xPercent: 700,
//         filter: 'blur(20px)',
//         opacity: 0
//       }, {
//         xPercent: 0,
//         filter: 'blur(0px)',
//         opacity: 1,
//         // duration: 0.9,
//         // ease: "power4",
//         stagger: 0.04
//       },'<');
//       // tl.addLabel('afterText2');  

//       // tl.fromTo('#section8', {
//       //   backgroundColor: '#282828',
//       //   color: 'white'
//       // }, {
//       //   backgroundColor: 'white',
//       //   color: 'black'
//       // }, '>-0.5');

//       // tl.fromTo('#section8Text2', {
//       //   yPercent: -1070,
//       //   filter: 'blur(0px)',
//       //   opacity: 1,
//       // }, {
//       //   yPercent: -1330,
//       //   ease: 'none',
//       //   duration: 0.4
//       // }, '>+0.5');

//       // tl.fromTo('#logosRow1', {
//       //   xPercent: 200,
//       //   opacity: 0,
//       // }, {
//       //   xPercent: 0,
//       //   opacity: 1,
//       //   duration: 0.9,
//       //   ease: 'none'
//       // }, '>-0.5');
//       gsap.set(q('#logosRow1 .mini-card'), {
//         xPercent: 200,
//         opacity: 0,
//       }),
//       tl.to(q('#logosRow1 .mini-card'),  {
//         xPercent: 0,
//         opacity: 1,
//         duration: 0.9,
//         ease: 'none',
//         stagger: 0.04,
//         // snap: {
//         //   xPercent:0,
//         //   duration: 0.9,
//         // },
//       }, '>-0.5');
//       // tl.addLabel('row1Done');  
//       tl.fromTo(q('#logosRow2'), {
//         xPercent: -200,
//         opacity: 0,
//       }, {
//         xPercent: 0,
//         opacity: 1,
//         duration: 0.9,
//         ease: 'none'
//       }, '<');  
//       tl.addLabel('row2Done');  

//       tl.fromTo(q('#logosRow3'), {
//         xPercent: 200,
//         opacity: 0,
//       }, {
//         xPercent: 0,
//         opacity: 1,
//         duration: 0.9,
//         ease: 'none'
//         }, '<+0.1');
//       tl.addLabel('row3Done');  
//       gsap.set(".partner-container2",{
//         xPercent: 400,
//         opacity:0,
//       })
//       gsap.set(".partner-container3",{
//         xPercent: 600,
//         opacity:0,
//       })
//     }, this.host.nativeElement);
//     // this.sliderstimline();
//   }
// sliderstimline():void{
//   this.sliderTL = gsap.timeline({ paused: true });
//   if(this.silde1){
//   this.sliderTL
// .to(['#logosRow1 .mini-card','#logosRow2 .mini-card','#logosRow3 .mini-card'],{
//   xPercent:-200,
//   opacity:0,
//   duration:0.4,
//   stagger:0.02,
// })
// .to(".partner-container2",{
//   xPercent:0,
//   opacity:1
// },'<')
// .fromTo(
//  ['#logosRow4 .mini-card','#logosRow5 .mini-card'],
//  {xPercent:200,opacity:0},
//  {xPercent:0,opacity:1,stagger:0.04}
// );
// console.log('silde1:',this.silde1);
      
// }
//   else if(this.silde2){
//     console.log('silde2:',this.silde2);
    
//     this.sliderTL
//     .to(['#logosRow4 .mini-card','#logosRow5 .mini-card'],{
//       xPercent:-200,
//       opacity:0,
//       duration:0.4,
//       stagger:0.02,
//     })
//     .to(".partner-container3",{
//       xPercent:0,
//       opacity:1
//     },'<')
//     .fromTo(
//      ['#logosRow6 .mini-card','#logosRow7 .mini-card'],
//      {xPercent:200,opacity:0},
//      {xPercent:0,opacity:1,stagger:0.04}
//     );
//   }
//   // else if(this.silde3){

//   // }
// }
//   ngOnDestroy(): void {
//     // ✅ بيقتل التايملاين + الـ ScrollTrigger اللي اتعملوا في الكونتكست
//     this.ctx?.revert();
//   }

//   onPrev() {
//     this.sliderstimline();
//     this.sliderTL.reverse();
//  if(this.silde2){
//   // gsap.to(['#logosRow1 .mini-card','#logosRow2 .mini-card','#logosRow3 .mini-card'],  {
//   //   xPercent: 0,
//   //   opacity: 1,
//   //   duration: 0.4,
//   //   ease: 'none',
//   //   stagger: 0.02,
//   //   // snap: {
//   //   //   xPercent:0,
//   //   //   duration: 0.9,
//   //   // },-
//   // });
//   this.visibility = false;    
//   this.silde1 =true;
//   this.silde2 =false; 
//   this.silde3 =false;
//   console.log('silde1:',this.silde1,',silde2:',this.silde2,',silde3:',this.silde3);
// }else if(this.silde3){
    
  
//     }
//   }
//   onNext() {
//     // gsap.set(['#logosRow1 .mini-card','#logosRow2 .mini-card','#logosRow3 .mini-card'],{
//     //   xPercent: 200,
//     //   opacity: 0,
//     // }),
//     this.sliderstimline();
//     this.sliderTL.play();
//     if(this.silde1){
//             this.visibility = true;    
//       this.silde1 =false;
//       this.silde2 =true;
//       console.log('silde1:',this.silde1,',silde2:',this.silde2,',silde3:',this.silde3);
      
//       // gsap.to(['#logosRow1 .mini-card','#logosRow2 .mini-card','#logosRow3 .mini-card'],  {
//       //   xPercent: -200,
//       //   opacity: 0,
//       //   duration: 0.5,
//       //   ease: 'none',
//       //   stagger: 0.04,
//       //   // snap: {
//       //   //   xPercent:0,
//       //   //   duration: 0.9,
//       //   // },
//       // });
//       // this.visibility = true;    
//       // this.silde1 =false;
//       // this.silde2 =true;
//       // // gsap.to(".partner-container",{
//       // //   xPercent: -200,
//       // // })
//       // gsap.to(".partner-container2",{
//       //   xPercent: 0,
//       //   opacity: 1,
//       // })
//       // gsap.fromTo(['#logosRow4 .mini-card','#logosRow5 .mini-card'],  {
//       //   xPercent: -200,
//       //   opacity: 0,        
//       // },{
//       //   xPercent: 0,
//       //   opacity: 1,
//       //   duration: 0.5,
//       //   ease: 'none',
//       //   stagger: 0.04,
//       //   // snap: {
//       //   //   xPercent:0,
//       //   //   duration: 0.9,
//       //   // },
//       // });
//     }else if(this.silde2){
//       // this.visibility = true;    
//       this.silde2 =false;
//       this.silde3 =true;
//       console.log('silde1:',this.silde1,',silde2:',this.silde2,',silde3:',this.silde3);
//       this.visibility = true;
//     }
//   }
// }
// import {
//   AfterViewInit,
//   Component,
//   ElementRef,
//   inject,
//   Inject,
//   OnDestroy,
//   PLATFORM_ID,
//   ViewChild,
// } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';
// import { SliderIndicatorComponent } from "../shared/slider-indicator/slider-indicator";
// import gsap from 'gsap';
// import { SplitText } from 'gsap/SplitText';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// gsap.registerPlugin(ScrollTrigger, SplitText);
// @Component({
//   selector: 'app-ourparteners',
//   standalone: true,
//   imports: [SliderIndicatorComponent],
//   templateUrl: './ourparteners.html',
//   styleUrl: './ourparteners.css',
// })
// export class Ourparteners implements AfterViewInit {

//   @ViewChild('section') section!: ElementRef;

//   private platformId = inject(PLATFORM_ID);
  
//   sliderTL!: gsap.core.Timeline;
//   partners1 = [
//     { id: 1, image: './website materials/partners colored/1.png' },
//     { id: 2, image: './website materials/partners colored/2.png' },
//     { id: 3, image: './website materials/partners colored/3.png' },
//     { id: 4, image: './website materials/partners colored/4.png' },
//     { id: 5, image: './website materials/partners colored/5.png' },
//     { id: 6, image: './website materials/partners colored/6.png' },
//     { id: 7, image: './website materials/partners colored/7.png' },
//   ];
//   partners2 = [
//     { id: 8, image: './website materials/partners colored/8.png' },
//     { id: 9, image: './website materials/partners colored/9.png' },
//     { id: 10, image: './website materials/partners colored/10.png' },
//     { id: 11, image: './website materials/partners colored/11.png' },
//     { id: 12, image: './website materials/partners colored/12.png' },
//     { id: 13, image: './website materials/partners colored/13.png' },
//     { id: 14, image: './website materials/partners colored/14.png' },
//    ];  
//   partners3 = [
//     { id: 15, image: './website materials/partners colored/15.png' },
//     { id: 16, image: './website materials/partners colored/16.png' },
//     { id: 17, image: './website materials/partners colored/17.png' },
//     { id: 18, image: './website materials/partners colored/18.png' },
//     { id: 19, image: './website materials/partners colored/19.png' },
//   ];  

//   partners4 = [
//     { id: 20, image: './website materials/partners colored/20.png' },
//     { id: 21, image: './website materials/partners colored/21.png' },
//     { id: 22, image: './website materials/partners colored/22.png' },
//     { id: 23, image: './website materials/partners colored/23.png' },
//     { id: 24, image: './website materials/partners colored/24.png' },
//     { id: 25, image: './website materials/partners colored/25.png' },
//     { id: 26, image: './website materials/partners colored/26.png' },
//   ];
//   currentSlide = 0;
//   totalSlides = 2; // slide2 + slide3

//   ngAfterViewInit(): void {

//     if (!isPlatformBrowser(this.platformId)) return;

//     this.createSliderTimeline();

//   }

//   createSliderTimeline() {

//     this.sliderTL = gsap.timeline({
//       paused: true
//     });

//     this.sliderTL

//       // Slide 1 -> Slide 2
//       .to(
//         ['#logosRow1 .mini-card', '#logosRow2 .mini-card', '#logosRow3 .mini-card'],
//         {
//           xPercent: -200,
//           opacity: 0,
//           duration: 0.4,
//           stagger: 0.02
//         }
//       )

//       .to(
//         ".partner-container2",
//         {
//           xPercent: 0,
//           opacity: 1,
//           duration: 0.4
//         },
//         "<"
//       )

//       .fromTo(
//         ['#logosRow4 .mini-card', '#logosRow5 .mini-card'],
//         {
//           xPercent: 200,
//           opacity: 0
//         },
//         {
//           xPercent: 0,
//           opacity: 1,
//           stagger: 0.04,
//           duration: 0.5
//         }
//       )

//       // Slide 2 -> Slide 3
//       .to(
//         ['#logosRow4 .mini-card', '#logosRow5 .mini-card'],
//         {
//           xPercent: -200,
//           opacity: 0,
//           duration: 0.5,
//           stagger: 0.04
//         }
//       )

//       .to(
//         ".partner-container3",
//         {
//           xPercent: 0,
//           opacity: 1,
//           duration: 0.4
//         },
//         "<"
//       )

//       .fromTo(
//         ['#logosRow6 .mini-card', '#logosRow7 .mini-card'],
//         {
//           xPercent: 200,
//           opacity: 0
//         },
//         {
//           xPercent: 0,
//           opacity: 1,
//           stagger: 0.04,
//           duration: 0.4
//         }
//       );

//   }

//   onNext() {

//     if (this.currentSlide < this.totalSlides) {

//       this.currentSlide++;

//       gsap.to(this.sliderTL, {
//         progress: this.currentSlide / this.totalSlides,
//         duration: 0.6,
//         ease: "power2.out"
//       });

//     }

//   }

//   onPrev() {

//     if (this.currentSlide > 0) {

//       this.currentSlide--;

//       gsap.to(this.sliderTL, {
//         progress: this.currentSlide / this.totalSlides,
//         duration: 0.6,
//         ease: "power2.out"
//       });

//     }

//   }

// }
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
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
import { Grand3dCard } from "../shared/grand-3d-card/grand-3d-card";

gsap.registerPlugin(ScrollTrigger, SplitText);

@Component({
  selector: 'app-ourparteners',
  standalone: true,
  imports: [SliderIndicatorComponent, Grand3dCard],
  templateUrl: './ourparteners.html',
  styleUrl: './ourparteners.css',
})
export class Ourparteners implements AfterViewInit, OnDestroy {

  @ViewChild('section8', { static: true }) section8!: ElementRef<HTMLElement>;

  private platformId = inject(PLATFORM_ID);
  private host = inject(ElementRef);

  splitText!: SplitText;
  section8Timeline!: gsap.core.Timeline;
  sliderTL!: gsap.core.Timeline;
  private ctx?: gsap.Context;

  currentSlide = 0;
  totalSlides = 2;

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
  ];

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    this.ctx = gsap.context(() => {

      const triggerEl = this.section8.nativeElement;
      const q = gsap.utils.selector(triggerEl);

      this.splitText = new SplitText(q('p#section8Text2'), {
        type: 'words',
        wordsClass: 'word',
      });

      this.section8Timeline = gsap.timeline({
        id: 'section8TL',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: '+=1500 95%',
          scrub: true,
          pin: true,
          snap: {
            snapTo: 'labelsDirectional',
            duration: { min: 0.9, max: 1.5 },
            ease: 'power1.inOut',
          },
          markers: true,
          once: true,
        }
      });

      const tl = this.section8Timeline;

      tl.fromTo('#section8Text1',
        {
          xPercent: 600,
          filter: 'blur(20px)',
          opacity: 0
        },
        {
          xPercent: 0,
          filter: 'blur(0px)',
          opacity: 1,
          duration: 0.9,
          ease: 'none'
        }
      );

      tl.fromTo("#section8Text2",
        { xPercent: 700 },
        { xPercent: 0, ease: 'none' },
        '<+0.5'
      );

      tl.fromTo(
        this.splitText.words,
        {
          filter: 'blur(20px)',
          opacity: 0
        },
        {
          filter: 'blur(0px)',
          opacity: 1,
          stagger: 0.04
        },
        '<'
      );

      gsap.set(q('#logosRow1 .mini-card'), {
        xPercent: 200,
        opacity: 0,
      });

      tl.to(q('#logosRow1 .mini-card'), {
        xPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'none',
        stagger: 0.04
      }, '>-0.5');

      tl.fromTo(q('#logosRow2'),
        {
          xPercent: -200,
          opacity: 0,
        },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'none'
        },
        '<'
      );

      tl.addLabel('row2Done');

      tl.fromTo(q('#logosRow3'),
        {
          xPercent: 200,
          opacity: 0,
        },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'none'
        },
        '<+0.1'
      );

      tl.addLabel('row3Done');

      gsap.set(".partner-container2", {
        xPercent: 400,
        opacity: 0,
      });

      gsap.set(".partner-container3", {
        xPercent: 600,
        opacity: 0,
      });

      this.createSliderTimeline();

    }, this.host.nativeElement);

  }

  createSliderTimeline() {

    this.sliderTL = gsap.timeline({
      paused: true
    });

    this.sliderTL
      .addLabel('slide0', 0)

      .to(
        ['#logosRow1 .mini-card', '#logosRow2 .mini-card', '#logosRow3 .mini-card'],
        {
          xPercent: -200,
          opacity: 0,
          duration: 0.4,
          stagger: 0.02,
          ease: 'power2.inOut'
        }
      )

      .to(
        ".partner-container2",
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.inOut'
        },
        "<"
      )

      .fromTo(
        ['#logosRow4 .mini-card', '#logosRow5 .mini-card'],
        {
          xPercent: 200,
          opacity: 0
        },
        {
          xPercent: 0,
          opacity: 1,
          stagger: 0.04,
          duration: 0.5,
          ease: 'power2.inOut'
        }
      )
      .addLabel('slide1')

      .to(
        ['#logosRow4 .mini-card', '#logosRow5 .mini-card'],
        {
          xPercent: -200,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'power2.inOut'
        }
      )

      .to(
        ".partner-container3",
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.inOut'
        },
        "<"
      )

      .fromTo(
        ['#logosRow6 .mini-card', '#logosRow7 .mini-card'],
        {
          xPercent: 200,
          opacity: 0
        },
        {
          xPercent: 0,
          opacity: 1,
          stagger: 0.04,
          duration: 0.4,
          ease: 'power2.inOut'
        }
      )
      .addLabel('slide2');

  }

  onNext() {

    if (this.currentSlide < this.totalSlides) {

      this.currentSlide++;

      this.sliderTL.tweenTo(`slide${this.currentSlide}`, {
        duration: 0.6,
        ease: 'power2.inOut'
      });

    }

  }

  onPrev() {

    if (this.currentSlide > 0) {

      this.currentSlide--;

      this.sliderTL.tweenTo(`slide${this.currentSlide}`, {
        duration: 0.6,
        ease: 'power2.inOut'
      });

    }

  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }

}