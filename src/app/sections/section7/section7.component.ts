// import { Component, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
// import gsap from 'gsap';
// import { CommonModule } from '@angular/common';
// import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// // import { ProductItemComponent } from '../../shared/product-item/product-item.component';
// import { AnimatedSequenceComponent } from '../../shared/animated-sequence/animated-sequence.component';
// import { Router } from '@angular/router';
// import { ReadButtonComponent } from '../../read-button/read-button.component';
// @Component({
//   selector: 'app-section7',
//   imports: [VideoBackgroundComponent, CommonModule, AnimatedSequenceComponent, ReadButtonComponent],
//   templateUrl: './section7.component.html',
//   styleUrl: './section7.component.scss'
// })
// export class Section7Component {
//   constructor(private router: Router) { }
//   public section7Timeline!: GSAPTimeline;
//   show = 0;

//   // currentImageUrl1: string = '/website materials/products images/ezgif-29a6e3a1f068d0.png';
//   currentImageUrl1: string = '/website materials/products images/funtasy last.png';

//   currentImageUrl2: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
//   currentImageUrl3: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
//   currentImageUrl4: string = '/website materials/products images/Nested-Sequence.png';
//   // currentImageUrl5: string = '/website materials/products images/ezgif-275d36edaea1f0.png';
//   // currentImageUrl5: string = '/website materials/products images/spritesheet-sare3sar2-01.png';
//   currentImageUrl5: string = '/website materials/products images/spritesheet-sare4.png';

//   currentImageUrl6: string = '/website materials/products images/Nested-Sequence-04-ezgif.com-gif-to-sprite-converter-01-02.png';
//   // currentImageUrl: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
//   // currentImageUrl1: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
//   // currentImageUrl2: string = '/website materials/products images/ezgif-29a6e3a1f068d0.png';
//   // currentImageUrl3: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
//   // @ViewChild(AnimatedSequenceComponent) animatedSequence!: AnimatedSequenceComponent;
//   @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;

//   @ViewChild('sprite', { static: true }) spriteRef!: ElementRef;
//   @ViewChild('sequence1', { static: true }) sequence1!: ElementRef;
//   @ViewChild('myIcon', { static: true }) myIcon!: ElementRef<SVGElement>;

//   ngAfterViewInit(): void {
//     const [animated1, animated2, animated3, animated4, animated5] = this.animatedSequences.toArray();
//     gsap.registerPlugin(ScrollTrigger);
//     gsap.set('#productText',{autoAlpha:0})
//     gsap.set('#productText2',{autoAlpha:0})
//     gsap.set('#productText3',{autoAlpha:0})
//     gsap.set('#productText4',{autoAlpha:0})
//     gsap.set('#productText5',{autoAlpha:0})
//     gsap.set('#productLogo',{autoAlpha:0})
//     gsap.set('#productLogo2',{autoAlpha:0})
//     gsap.set('#productLogo3',{autoAlpha:0})
//     gsap.set('#productLogo4',{autoAlpha:0})
//     gsap.set('#productLogo5',{autoAlpha:0})
//     this.section7Timeline = gsap.timeline({
//       id: 'section7TL',
//       scrollTrigger: {
//         id: 'section7Trigger',
//         trigger: '#section7',
//         start: 'top top',
//         end: '+=6500 bottom',
//         scrub: true,
//         pin: true,
// markers: true,
//         pinType: 'transform',
//         scroller: "#smooth-wrapper",
//         onLeave: () => {
//           this.disableClickEvent();
//         },
//         onEnterBack: () => {
//           this.enableClickEvent();
//         },
//         onLeaveBack: () => {
//           this.disableClickEvent();
//         },
//       }
//     });


//     const buttonDuration = 1;
//     const borderStartDuration = buttonDuration;
//     const circleStartOffset = 0.15;
//     const circleDuration = 0.75;
//     this.section7Timeline.fromTo("#whiteOverlay", {
//       opacity: 1,
//     }, {
//       opacity: 0,
//       duration: 0.2,
//       ease: "power2.out"
//     });
//     this.section7Timeline.fromTo(".svg-button-wrapper2", {
//       yPercent: 500,
//       filter: 'blur(10px)',
//     }, {
//       yPercent: 0,
//       filter: 'blur(0px)',
//       ease: 'none',
//       duration: buttonDuration
//     });


//     this.section7Timeline.fromTo("#svgBorderRect2", {
//       strokeDasharray: 500,
//       strokeDashoffset: 500,
//     }, {
//       strokeDashoffset: 250,
//       ease: 'none',
//       duration: buttonDuration
//     }, `<`);

//     this.section7Timeline.fromTo("#CircleButton2", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)',
//     }, {
//       opacity: 1,
//       clipPath: "inset(0 0% 0 0)",
//       ease: 'none',
//       duration: circleDuration
//     }, `<+${circleStartOffset}`);

//     this.section7Timeline.fromTo("#svgBorderRect2", {
//       strokeDashoffset: 250,
//     }, {
//       strokeDashoffset: 0,
//       ease: 'none',
//       duration: 0.8
//     }, '>+0.1');

//     this.section7Timeline.fromTo("#section7Text1", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)',
//     }, {
//       opacity: 1,
//       clipPath: "inset(0 0% 0 0)",
//       ease: 'none',
//       duration: 1
//     }, '<');
//     this.section7Timeline.fromTo("#section7Text2", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)',
//     }, {
//       opacity: 1,
//       clipPath: "inset(0 0% 0 0)",
//       ease: 'none',
//       duration: 1
//     }, '<1');
//     this.section7Timeline.fromTo(".svg-button-wrapper2", {
//       yPercent: 0
//     }, {
//       yPercent: -500,
//       filter: 'blur(10px)',
//       ease: 'none',
//       duration: 0.3
//     }, '>');

//     this.section7Timeline.fromTo("#section7Text", {
//       yPercent: 0
//     }, {
//       yPercent: -400,
//       filter: 'blur(10px)',
//       ease: 'none',
//       duration: 1
//     }, '<');

//     let logoDone = false;
// let forwardDone = false;

// const ShowText = () => {
//   if (logoDone && forwardDone ) {
//     gsap.fromTo("#productText", {
//       yPercent: 30,
//       autoAlpha: 0
//     }, {
//       yPercent: 20,
//       autoAlpha: 1,
//       duration: 0.5
//     });
//   }
// };

//   this.section7Timeline.fromTo("#Product1Container", {
//     backgroundColor: 'transparent'
//   }, {
//     duration:0.05,
//     backgroundColor: 'white',
//     onComplete: () => {
//       animated1.playForwardAnimation().then(() => {
//         forwardDone = true;
//         ShowText();
//       });


//       gsap.fromTo("#productLogo", {
//         yPercent: 0,
//         filter: 'blur(5px)',
//         autoAlpha: 0
//       }, {
//         autoAlpha: 1,
//         filter: 'blur(0px)',
//         yPercent: 30,
//         ease: 'none',
//         duration: 0.5,
//         delay: 1,
//         onComplete: () => {
//           logoDone = true;
//         }
//       });

//     },
//     onReverseComplete: () => {
//       // this.show = 0;
//       // this.disableClickEvent();
//       // animated1.playReverseAnimation();
//       // animated1.hideproduct();
//       // gsap.set('#productText', { autoAlpha: 0 });
//       // gsap.set('#productLogo', { autoAlpha: 0 });
//       // logoDone = false;
//       // forwardDone = false;

//         this.show = 0;
//         this.disableClickEvent();

//         // Reverse animation
//         animated1.playReverseAnimation();
//         animated1.hideproduct();

//         // Reset text and logo
//         gsap.to('#productText', { autoAlpha: 0 });
//         gsap.set('#productLogo', { autoAlpha: 0 });
//         // Animate logo back out
//         gsap.to('#productLogo', {
//           autoAlpha: 0,
//           yPercent: 0,
//           filter: 'blur(5px)',
//           duration: 0.3,
//           ease: 'none'
//         });

//         // Reset flags
//         logoDone = false;
//         forwardDone = false;

//     }
//   }, '>-0.6');
//     this.section7Timeline.fromTo("#Product1Container",{},{
//       onComplete:()=>{
//         // gsap.set("#productContainer2",{autoAlpha:1})
//         // animated1.playReverseAnimation()
//         gsap.fromTo("#productLogo", {
//           yPercent: 30,
//           autoAlpha: 1
//         }, {
//           yPercent: 50,
//           autoAlpha: 0,
//           duration:1
//         });
//         gsap.fromTo("#productText", {
//           yPercent: 20,
//           autoAlpha: 1
//         }, {
//           yPercent: 50,
//           autoAlpha: 0,
//           duration: 1,
//           ease:"none"
//         });
//         // gsap.set("#productContainer2",{autoAlpha:0})
//         animated1.playReverseAnimation()
//         setTimeout(() => {
//           gsap.set("#productContainer",{autoAlpha:0})
//         }, 100);
//       },
//       onReverseComplete:()=>{
//         gsap.fromTo("#productLogo", {
//           yPercent: 50,
//           autoAlpha: 0
//         }, {
//           yPercent: 30,
//           autoAlpha: 1,
//           duration: 1,
//           ease:"none",
//         });
//         gsap.fromTo("#productText", {
//           yPercent: 50,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 1,
//           ease:"none"
//         });
//         gsap.set("#productContainer",{autoAlpha:1})
//         animated1.playForwardAnimation()
//         gsap.set("#productLogo", {autoAlpha:0})
//       }
//     },'>0.6')

//     // let logoDone = false;
//     // let forwardDone = false;

//     // const ShowText = () => {
//     //   if (logoDone && forwardDone && ScrollTrigger.getById('section7Trigger')?.direction === 1) {
//     //     gsap.fromTo("#productText", {
//     //       yPercent: 30,
//     //       autoAlpha: 0
//     //     }, {
//     //       yPercent: 20,
//     //       autoAlpha: 1,
//     //       duration: 0.5
//     //     });
//     //   }
//     // };

//     // this.section7Timeline
//     //   .fromTo("#Product1Container", {
//     //     backgroundColor: 'transparent'
//     //   }, {
//     //     backgroundColor: 'white',
//     //     onStart: () => {
//     //       this.show = 1;
//     //       this.enableClickEvent();

//     //       animated1.playForwardAnimation().then(() => {
//     //         forwardDone = true;
//     //         maybeShowText();
//     //       });
//     //     },
//     //     onReverseComplete: () => {
//     //       this.show = 0;
//     //       this.disableClickEvent();
//     //       animated1.playReverseAnimation();
//     //       animated1.hideproduct();
//     //       gsap.set('#productText', { autoAlpha: 0 });
//     //       logoDone = false;
//     //       forwardDone = false;
//     //     }
//     //   }, '>-0.7')


//     //   .fromTo("#productLogo", {
//     //     yPercent: 0,
//     //     filter: 'blur(5px)',
//     //     autoAlpha: 0
//     //   }, {
//     //     autoAlpha: 1,
//     //     filter: 'blur(0px)',
//     //     yPercent: 30,
//     //     ease: 'none',
//     //     delay:1,
//     //     duration: 0.5,
//     //     onComplete: () => {
//     //       logoDone = true;
//     //       maybeShowText();
//     //     },
//     //     onReverseComplete: () => {
//     //       gsap.set('#productText', { autoAlpha: 0 });
//     //       logoDone = false;
//     //       forwardDone = false;
//     //       animated1.playReverseAnimation();
//     //     }
//     //   }, '<0.7');
// //     let logoDone = false;
// // let forwardDone = false;

// // const maybeShowText = () => {
// //   if (forwardDone && ScrollTrigger.getById('section7Trigger')?.direction === 1) {
// //     gsap.fromTo("#productText", {
// //       yPercent: 30,
// //       autoAlpha: 0
// //     }, {
// //       yPercent: 20,
// //       autoAlpha: 1,
// //       duration: 0.5
// //     });
// //   }
// // };

// // this.section7Timeline

// //   .fromTo("#Product1Container", {
// //     backgroundColor: 'transparent'
// //   }, {
// //     backgroundColor: 'white',
// //     onStart: () => {
// //       this.show = 1;
// //       this.enableClickEvent();
// //     },
// //     onReverseComplete: () => {
// //       this.show = 0;
// //       this.disableClickEvent();
// //       animated1.playReverseAnimation();
// //       gsap.set('#productText', { autoAlpha: 0 });
// //       animated1.hideproduct();
// //       logoDone = false;
// //       forwardDone = false;
// //     }
// //   }, '>-0.7')


// //   .fromTo("#productLogo", {
// //     yPercent: -20,
// //     filter: 'blur(5px)',
// //     autoAlpha: 0
// //   }, {
// //     autoAlpha: 1,
// //     filter: 'blur(0px)',
// //     yPercent: 30,
// //     ease: 'none',
// //     duration: 0.3,
// //     onStart: () => {
// //       animated1.playForwardAnimation().then(() => {
// //         forwardDone = true;
// //         maybeShowText();
// //       });
// //     },
// //     onComplete: () => {
// //       logoDone = true;
// //       maybeShowText();
// //     },
// //     onReverseComplete: () => {
// //       animated1.playReverseAnimation();
// //       gsap.set('#productText', { autoAlpha: 0 });
// //       logoDone = false;
// //       forwardDone = false;
// //     }
// //   }, '<1');

//     // this.section7Timeline.fromTo("#Product1Container", {
//     //   backgroundColor: 'transparent'
//     // }, {
//     //   backgroundColor: 'white',
//     //   onStart: () => {
//     //     this.show = 1
//     //     // ScrollTrigger.create({
//     //     //   trigger: '#Product1Container',
//     //     //   // start: '300% 50%',
//     //     //   // end: '400% 20%',
//     //     //   start: '280% 50%',
//     //     //   end: '1400% 20%',
//     //     //   onEnter: () => {
//     //     //     this.enableClickEvent();
//     //     //   },
//     //     //   onLeave: () => {
//     //     //     this.disableClickEvent();
//     //     //   },
//     //     //   onEnterBack: () => {
//     //     //     this.enableClickEvent();
//     //     //   },
//     //     //   onLeaveBack: () => {
//     //     //     this.disableClickEvent();
//     //     //   },
//     //   markers: true,
//     //     // });
//     //     this.enableClickEvent();
//     //   },
//     //   onReverseComplete: () => {
//     //     this.show = 0
//     //     this.disableClickEvent();
//     //     animated1.playReverseAnimation();
//     //     gsap.set('#productText',{autoAlpha:0})
//     //     animated1.hideproduct();
//     //   },
//     //   // onComplete: () => {
//     //   //   animated1.playForwardAnimation();
//     //   // },
//     // // }, '>');
//     // }, '>-0.7');

//     // this.section7Timeline.fromTo("#productLogo", {
//     //   yPercent: -20,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 30,
//     //   ease: 'none',
//     //   duration: 0.3,
//     //   onStart: () => {
//     //     animated1.playForwardAnimation().then(() => {
//     //       // gsap.fromTo("#productText", {
//     //       //   yPercent: 30,
//     //       //   autoAlpha: 0
//     //       // }, {
//     //       //   yPercent: 20,
//     //       //   autoAlpha: 1,
//     //       //   duration: 0.5
//     //       // });
//     //       if (ScrollTrigger.getById('section7Trigger')?.direction === 1) {
//     //         gsap.fromTo("#productText", {
//     //           yPercent: 30,
//     //           autoAlpha: 0
//     //         }, {
//     //           yPercent: 20,
//     //           autoAlpha: 1,
//     //           duration: 0.5
//     //         });
//     //       }
//     //     });
//     //   }, onReverseComplete: () => {
//     //     animated1.playReverseAnimation()
//     //     gsap.set('#productText',{autoAlpha:0})
//     //   }

//     // }, '<1');
//     // this.section7Timeline.fromTo("#Product2Container", {
//     //   backgroundColor: 'transparent'
//     // }, {
//     //   backgroundColor: 'white',
//     //   duration:0.5,
//     //   onStart: () => {
//     //     this.show = 1
//     //     this.enableClickEvent();
//     //   },
//     //   onReverseComplete: () => {
//     //     this.show = 0
//     //     this.disableClickEvent();
//     //     animated2.playReverseAnimation();
//     //     gsap.set('#productText2',{autoAlpha:0})
//     //     animated2.hideproduct();
//     //   },
//     // }, '>1.5');

//     // this.section7Timeline.fromTo("#productLogo2", {
//     //   yPercent: -20,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 40,
//     //   ease: 'none',
//     //   duration: 0.3,
//     //   onComplete: () => {
//     //     animated2.playForwardAnimation().then(() => {
//     //       if (ScrollTrigger.getById('section7Trigger')?.direction === 1) {
//     //       gsap.fromTo("#productText2", {
//     //         yPercent: 30,
//     //         autoAlpha: 0
//     //       }, {
//     //         yPercent: 15,
//     //         autoAlpha: 1,
//     //         duration: 0.5
//     //       });
//     //     }
//     //     });
//     //   }, onReverseComplete: () => {
//     //     animated2.playReverseAnimation()
//     //     gsap.set('#productText2',{autoAlpha:0})
//     //   }

//     // }, '<-0.2');

//     let logoDone2 = false;
// let forwardDone2 = false;

// const ShowText2 = () => {
//   if (logoDone2 && forwardDone2 && ScrollTrigger.getById('section7Trigger')?.direction === 1) {
//     gsap.fromTo("#productText2", {
//       yPercent: 30,
//       autoAlpha: 0
//     }, {
//       yPercent: 20,
//       autoAlpha: 1,
//       duration: 0.5
//     });
//   }
// };
//     this.section7Timeline.fromTo("#Product2Container", {
//     backgroundColor: 'transparent'
//   }, {
//     duration:0.05,
//     backgroundColor: 'white',
//     onStart: () => {
//       animated2.playForwardAnimation().then(() => {
//         forwardDone2 = true;
//         ShowText2();
//       });


//       gsap.fromTo("#productLogo2", {
//         yPercent: 0,
//         filter: 'blur(5px)',
//         autoAlpha: 0
//       }, {
//         autoAlpha: 1,
//         filter: 'blur(0px)',
//         yPercent: 30,
//         ease: 'none',
//         duration: 0.5,
//         delay: 1,
//         onComplete: () => {
//           logoDone2 = true;
//         }
//       });

//     },
//     onReverseComplete: () => {
//       // this.show = 0;
//       // this.disableClickEvent();
//       // animated1.playReverseAnimation();
//       // animated1.hideproduct();
//       // gsap.set('#productText', { autoAlpha: 0 });
//       // gsap.set('#productLogo', { autoAlpha: 0 });
//       // logoDone = false;
//       // forwardDone = false;

//         this.show = 0;
//         this.disableClickEvent();

//         // Reverse animation
//         animated2.playReverseAnimation();
//         animated2.hideproduct();

//         // Reset text and logo
//         gsap.to('#productText2', { autoAlpha: 0 });
//         gsap.set('#productLogo2', { autoAlpha: 0 });
//         // Animate logo back out
//         gsap.to('#productLogo2', {
//           autoAlpha: 0,
//           yPercent: 0,
//           filter: 'blur(5px)',
//           duration: 0.3,
//           ease: 'none'
//         });

//         // Reset flags
//         logoDone2 = false;
//         forwardDone2 = false;

//     }
//   }, '>0.25');
//     this.section7Timeline.fromTo("#Product2Container",{},{
//       onStart:()=>{
//         // gsap.set("#productContainer2",{autoAlpha:1})
//         // animated2.playReverseAnimation()
//         gsap.fromTo("#productLogo2", {
//           yPercent: 30,
//           autoAlpha: 1
//         }, {
//           yPercent: 50,
//           autoAlpha: 0,
//           duration:1
//         });
//         gsap.fromTo("#productText2", {
//           yPercent: 20,
//           autoAlpha: 1
//         }, {
//           yPercent: 50,
//           autoAlpha: 0,
//           duration: 1,
//           ease:"none"
//         });
//         // gsap.set("#productContainer2",{autoAlpha:0})
//         animated2.playReverseAnimation()
//         setTimeout(() => {
//           gsap.set("#productContainer2",{autoAlpha:0})
//         }, 100);
//       },
//       onReverseComplete:()=>{
//         gsap.fromTo("#productLogo2", {
//           yPercent: 50,
//           autoAlpha: 0
//         }, {
//           yPercent: 30,
//           autoAlpha: 1,
//           duration: 1,
//           ease:"none"
//         });
//         gsap.fromTo("#productText2", {
//           yPercent: 50,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 1,
//           ease:"none"
//         });
//         gsap.set("#productContainer2",{autoAlpha:1})
//         animated2.playForwardAnimation()

//       }
//     },'>0.6')


//   let logoDone3 = false;
//   let forwardDone3 = false;

//   const ShowText3 = () => {
//     if (logoDone3 && forwardDone3 && ScrollTrigger.getById('section7Trigger')?.direction === 1) {
//       gsap.fromTo("#productText3", {
//         yPercent: 30,
//         autoAlpha: 0
//       }, {
//         yPercent: 20,
//         autoAlpha: 1,
//         duration: 0.5
//       });
//     }
//   };
//   this.section7Timeline.fromTo("#Product3Container", {
//     backgroundColor: 'transparent'
//   }, {
//     duration:0.05,
//     backgroundColor: 'white',
//     onStart: () => {
//       animated3.playForwardAnimation().then(() => {
//         forwardDone3 = true;
//         ShowText3();
//       });


//       gsap.fromTo("#productLogo3", {
//         yPercent: 0,
//         filter: 'blur(5px)',
//         autoAlpha: 0
//       }, {
//         autoAlpha: 1,
//         filter: 'blur(0px)',
//         yPercent: 30,
//         ease: 'none',
//         duration: 0.5,
//         delay: 1,
//         onComplete: () => {
//           logoDone3 = true;
//         }
//       });

//     },
//     onReverseComplete: () => {
//         // Reverse animation
//         animated3.playReverseAnimation();
//         animated3.hideproduct();

//         // Reset text and logo
//         gsap.to('#productText3', { autoAlpha: 0 });
//         gsap.set('#productLogo3', { autoAlpha: 0 });
//         // Animate logo back out
//         gsap.to('#productLogo3', {
//           autoAlpha: 0,
//           yPercent: 0,
//           filter: 'blur(5px)',
//           duration: 0.3,
//           ease: 'none'
//         });

//         // Reset flags
//         logoDone3 = false;
//         forwardDone3 = false;

//     }
//   }, '>-0.17');
//   this.section7Timeline.fromTo("#Product3Container",{},{
//       onStart:()=>{
//         // gsap.set("#productContainer2",{autoAlpha:1})
//         // animated3.playReverseAnimation()
//         gsap.fromTo("#productLogo3", {
//           yPercent: 30,
//           autoAlpha: 1
//         }, {
//           yPercent: 50,
//           autoAlpha: 0,
//           duration:1
//         });
//         gsap.fromTo("#productText3", {
//           yPercent: 20,
//           autoAlpha: 1
//         }, {
//           yPercent: 50,
//           autoAlpha: 0,
//           duration: 1,
//           ease:"none"
//         });
//         // gsap.set("#productContainer2",{autoAlpha:0})
//         animated3.playReverseAnimation()
//         setTimeout(() => {
//           gsap.set("#productContainer3",{autoAlpha:0})
//         }, 100);
//       },
//       onReverseComplete:()=>{
//         gsap.fromTo("#productLogo3", {
//           yPercent: 50,
//           autoAlpha: 0
//         }, {
//           yPercent: 30,
//           autoAlpha: 1,
//           duration: 1,
//           ease:"none"
//         });
//         gsap.fromTo("#productText3", {
//           yPercent: 50,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 1,
//           ease:"none"
//         });
//         gsap.set("#productContainer3",{autoAlpha:1})
//         animated3.playForwardAnimation()

//       }
//   },'>0.45')


//   let logoDone4 = false;
//   let forwardDone4 = false;

//   const ShowText4 = () => {
//       if (logoDone4 && forwardDone4 && ScrollTrigger.getById('section7Trigger')?.direction === 1) {
//         gsap.fromTo("#productText4", {
//           yPercent: 30,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 0.5
//         });
//       }
//   };
// //   this.section7Timeline.fromTo("#Product4Container", {
// //         backgroundColor: 'transparent'
// //       }, {
// //         duration:0.1,
// //         backgroundColor: 'white',
// //         onStart: () => {
// //           animated4.playForwardAnimation().then(() => {
// //             forwardDone4 = true;
// //             ShowText4();
// //           });


// //           gsap.fromTo("#productLogo4", {
// //             yPercent: 0,
// //             filter: 'blur(5px)',
// //             autoAlpha: 0
// //           }, {
// //             autoAlpha: 1,
// //             filter: 'blur(0px)',
// //             yPercent: 30,
// //             ease: 'none',
// //             duration: 0.5,
// //             delay: 1,
// //             onComplete: () => {
// //               logoDone4 = true;
// //             }
// //           });

// //         },
// //         onReverseComplete: () => {
// //           // this.show = 0;
// //           // this.disableClickEvent();
// //           // animated1.playReverseAnimation();
// //           // animated1.hideproduct();
// //           // gsap.set('#productText', { autoAlpha: 0 });
// //           // gsap.set('#productLogo', { autoAlpha: 0 });
// //           // logoDone = false;
// //           // forwardDone = false;

// //             this.show = 0;
// //             this.disableClickEvent();

// //             // Reverse animation
// //             animated4.playReverseAnimation();
// //             animated4.hideproduct();

// //             // Reset text and logo
// //             gsap.to('#productText4', { autoAlpha: 0 });
// //             gsap.set('#productLogo4', { autoAlpha: 0 });
// //             // Animate logo back out
// //             gsap.to('#productLogo4', {
// //               autoAlpha: 0,
// //               yPercent: 0,
// //               filter: 'blur(5px)',
// //               duration: 0.3,
// //               ease: 'none'
// //             });

// //             // Reset flags
// //             logoDone4 = false;
// //             forwardDone4 = false;

// //         }
// // }, '>0.8');
// this.section7Timeline.fromTo("#Product4Container", {
//   backgroundColor: 'transparent'
// }, {
//   duration:0.05,
//   backgroundColor: 'white',
//   onStart: () => {
//     animated4.playForwardAnimation().then(() => {
//       forwardDone4 = true;
//       ShowText4();
//     });


//     gsap.fromTo("#productLogo4", {
//       yPercent: 0,
//       filter: 'blur(5px)',
//       autoAlpha: 0
//     }, {
//       autoAlpha: 1,
//       filter: 'blur(0px)',
//       yPercent: 30,
//       ease: 'none',
//       duration: 0.5,
//       delay: 1,
//       onComplete: () => {
//         logoDone4 = true;
//       }
//     });

//   },
//   onReverseComplete: () => {
//       // Reverse animation
//       animated4.playReverseAnimation();
//       animated4.hideproduct();

//       // Reset text and logo
//       gsap.to('#productText4', { autoAlpha: 0 });
//       gsap.set('#productLogo4', { autoAlpha: 0 });
//       // Animate logo back out
//       gsap.to('#productLogo4', {
//         autoAlpha: 0,
//         yPercent: 0,
//         filter: 'blur(5px)',
//         duration: 0.3,
//         ease: 'none'
//       });

//       // Reset flags
//       logoDone4 = false;
//       forwardDone4 = false;

//   }
// }, '>-0.5');
// this.section7Timeline.fromTo("#Product4Container",{},{
//     onStart:()=>{
//       // gsap.set("#productContainer2",{autoAlpha:1})
//       // animated4.playReverseAnimation()
//       gsap.fromTo("#productLogo4", {
//         yPercent: 30,
//         autoAlpha: 1
//       }, {
//         yPercent: 50,
//         autoAlpha: 0,
//         duration:1
//       });
//       gsap.fromTo("#productText4", {
//         yPercent: 20,
//         autoAlpha: 1
//       }, {
//         yPercent: 50,
//         autoAlpha: 0,
//         duration: 1,
//         ease:"none"
//       });
//       // gsap.set("#productContainer2",{autoAlpha:0})
//       animated4.playReverseAnimation()
//       setTimeout(() => {
//         gsap.set("#productContainer4",{autoAlpha:0})
//       }, 100);
//     },
//     onReverseComplete:()=>{
//       gsap.fromTo("#productLogo4", {
//         yPercent: 50,
//         autoAlpha: 0
//       }, {
//         yPercent: 30,
//         autoAlpha: 1,
//         duration: 1,
//         ease:"none"
//       });
//       gsap.fromTo("#productText4", {
//         yPercent: 50,
//         autoAlpha: 0
//       }, {
//         yPercent: 20,
//         autoAlpha: 1,
//         duration: 1,
//         ease:"none"
//       });
//       gsap.set("#productContainer4",{autoAlpha:1})
//       animated4.playForwardAnimation()

//     }
// },'>0.6')


// let logoDone5 = false;
// let forwardDone5 = false;

// const ShowText5 = () => {
//         if (logoDone5 && forwardDone5 && ScrollTrigger.getById('section7Trigger')?.direction === 1) {
//           gsap.fromTo("#productText5", {
//             yPercent: 30,
//             autoAlpha: 0
//           }, {
//             yPercent: 20,
//             autoAlpha: 1,
//             duration: 0.5
//           });
//         }
// };
// // this.section7Timeline.fromTo("#Product5Container", {
// //           backgroundColor: 'transparent'
// //         }, {
// //           duration:0.1,
// //           backgroundColor: 'white',
// //           onStart: () => {
// //             animated5.playForwardAnimation().then(() => {
// //               forwardDone5 = true;
// //               ShowText5();
// //             });


// //             gsap.fromTo("#productLogo5", {
// //               yPercent: 0,
// //               filter: 'blur(5px)',
// //               autoAlpha: 0
// //             }, {
// //               autoAlpha: 1,
// //               filter: 'blur(0px)',
// //               yPercent: 30,
// //               ease: 'none',
// //               duration: 0.3,
// //               // delay: 1.5,
// //               onComplete: () => {
// //                 logoDone5 = true;
// //               }
// //             });

// //           },
// //           onReverseComplete: () => {


// //               this.show = 0;
// //               this.disableClickEvent();

// //               // Reverse animation
// //               animated5.playReverseAnimation();
// //               animated5.hideproduct();

// //               // Reset text and logo
// //               gsap.to('#productText5', { autoAlpha: 0 });
// //               gsap.set('#productLogo5', { autoAlpha: 0 });
// //               // Animate logo back out
// //               gsap.to('#productLogo5', {
// //                 autoAlpha: 0,
// //                 yPercent: 0,
// //                 filter: 'blur(5px)',
// //                 duration: 0.3,
// //                 ease: 'none'
// //               });

// //               // Reset flags
// //               logoDone5 = false;
// //               forwardDone5 = false;

// //           }
// // }, '>0.8');
//     // this.section7Timeline.fromTo("#productText", {
//     //   // yPercent: -10,
//     //   // filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   // filter: 'blur(0px)',
//     //   // yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.5,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated1.playReverseAnimation()
//     //   }

//     // }, '<0.4');
//     // this.section7Timeline.fromTo("#TextLogoContainer", {
//     //   yPercent: 50,
//     //   filter: 'blur(0px)',
//     //   autoAlpha: 1
//     // }, {
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0,
//     //   yPercent: 150,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   // onStart: () => {
//     //   //   setTimeout(() => {
//     //   //     gsap.fromTo(".text-3,.text-4", {
//     //   //       opacity: 0.1
//     //   //     }, {
//     //   //       opacity: 1
//     //   //     })
//     //   //     gsap.fromTo(".text-1,.text-2,.text-3,.text-5,.text-6", {
//     //   //       opacity: 0.1
//     //   //     }, {
//     //   //       opacity: 1
//     //   //     })
//     //   //   }, 1);
//     //   // },
//     //   onComplete: () => {
//     //     animated1.hideproduct()
//     //     animated1.playReverseAnimation()
//     //     // gsap.set('#productText',{autoAlpha:0})
//     //     // gsap.fromTo("p .text-3,p .text-3", {
//     //     //   opacity: 0.1
//     //     // }, {
//     //     //   opacity: 1
//     //     // })
//     //     // gsap.fromTo(".text-1,.text-2,.text-3,.text-5,.text-6", {
//     //     //   opacity: 0.1
//     //     // }, {
//     //     //   opacity: 1
//     //     // })
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated1.showproduct()
//     //     animated1.playForwardAnimation()
//     //   }
//     // }, '>0.5');



//     // this.section7Timeline.fromTo("#Product2Container", {
//     //   backgroundColor: 'transparent'
//     // }, {
//     //   backgroundColor: 'white',
//     //   onStart: () => {
//     //     this.show = 1
//     //     // ScrollTrigger.create({
//     //     //   trigger: '#Product1Container',
//     //     //   // start: '300% 50%',
//     //     //   // end: '400% 20%',
//     //     //   start: '280% 50%',
//     //     //   end: '1400% 20%',
//     //     //   onEnter: () => {
//     //     //     this.enableClickEvent();
//     //     //   },
//     //     //   onLeave: () => {
//     //     //     this.disableClickEvent();
//     //     //   },
//     //     //   onEnterBack: () => {
//     //     //     this.enableClickEvent();
//     //     //   },
//     //     //   onLeaveBack: () => {
//     //     //     this.disableClickEvent();
//     //     //   },
//     //   markers: true,
//     //     // });
//     //     this.enableClickEvent();
//     //   },
//     //   onReverseComplete: () => {
//     //     this.show = 0
//     //     this.disableClickEvent();
//     //     animated2.playReverseAnimation();

//     //     animated2.hideproduct();
//     //   },
//     //   onComplete: () => {
//     //     animated2.playForwardAnimation();
//     //   },
//     // // }, '>');
//     // }, '>-0.8');
//     // this.section7Timeline.fromTo("#productLogo2", {
//     //   yPercent: -20,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 10,
//     //   ease: 'none',
//     //   duration: 0.2,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated2.playReverseAnimation()
//     //   }

//     // }, '<0.7');


//     // this.section7Timeline.fromTo("#productText2", {
//     //   // yPercent: -10,
//     //   // filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   // filter: 'blur(0px)',
//     //   // yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.2,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated2.playReverseAnimation()
//     //   }

//     // }, '<0.5');
//     // this.section7Timeline.fromTo("#TextLogoContainer2", {
//     //   yPercent: 50,
//     //   filter: 'blur(0px)',
//     //   autoAlpha: 1
//     // }, {
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0,
//     //   yPercent: 150,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   // onStart: () => {
//     //   //   setTimeout(() => {
//     //   //     gsap.fromTo(".text-3,.text-4", {
//     //   //       opacity: 0.1
//     //   //     }, {
//     //   //       opacity: 1
//     //   //     })
//     //   //     gsap.fromTo(".text-1,.text-2,.text-3,.text-5,.text-6", {
//     //   //       opacity: 0.1
//     //   //     }, {
//     //   //       opacity: 1
//     //   //     })
//     //   //   }, 1);
//     //   // },
//     //   onComplete: () => {
//     //     animated2.hideproduct()
//     //     animated2.playReverseAnimation()

//     //     gsap.fromTo("p .text-3,p .text-3", {
//     //       opacity: 0.1
//     //     }, {
//     //       opacity: 1
//     //     })
//     //     gsap.fromTo(".text-1,.text-2,.text-3,.text-5,.text-6", {
//     //       opacity: 0.1
//     //     }, {
//     //       opacity: 1
//     //     })
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated2.showproduct()
//     //     animated2.playForwardAnimation()
//     //   }
//     // }, '>0.5');


//     // this.section7Timeline.fromTo("#productLogo", {
//     //   yPercent: -20,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: -10,
//     //   ease: 'none',
//     //   duration: 0.5,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated1.playReverseAnimation()
//     //   }

//     // }, '<1.5');


//     // this.section7Timeline.fromTo("#productText", {
//     //   // yPercent: -10,
//     //   // filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   // filter: 'blur(0px)',
//     //   // yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.5,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated1.playReverseAnimation()
//     //   }

//     // }, '<');
//     // this.section7Timeline.fromTo("#productLogo", {
//     //   yPercent: -20,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: -10,
//     //   ease: 'none',
//     //   duration: 0.5,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated1.playReverseAnimation()
//     //   }

//     // }, '<0.8');


//     // this.section7Timeline.fromTo("#productText", {
//     //   // yPercent: -10,
//     //   // filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   // filter: 'blur(0px)',
//     //   // yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.5,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated1.playReverseAnimation()
//     //   }

//     // }, '<');



//     // this.section7Timeline.fromTo("#productLogo", {
//     //   yPercent: -20,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: -10,
//     //   ease: 'none',
//     //   duration: 0.5,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated1.playReverseAnimation()
//     //   }

//     // }, '<1.5');


//     // this.section7Timeline.fromTo("#productText", {
//     //   // yPercent: -10,
//     //   // filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   // filter: 'blur(0px)',
//     //   // yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.5,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated1.playReverseAnimation()
//     //   }

//     // }, '<');


//     // }, '>+0.7');

//     // this.section7Timeline.call(() => {
//     //   animated2.showproduct();
//     //   animated2.playForwardAnimation();
//     // }, [], '>+0.2');
//     // this.section7Timeline.fromTo("#Product2Container", {
//     //   backgroundColor: 'transparent'
//     // }, {
//     //   backgroundColor: 'transparent',
//     //   onComplete: () => {
//     //     animated1.hideproduct()
//     //     animated2.playForwardAnimation();
//     //   }, onReverseComplete: () => {
//     //     animated2.hideproduct()
//     //   }
//     // }, '>-0.3');

//     // this.section7Timeline.fromTo("#TextLogoContainer2", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated2.playReverseAnimation()
//     //   }
//     // }, '>+0.2');



//     // this.section7Timeline.fromTo("#TextLogoContainer2", {
//     //   yPercent: 50,
//     //   filter: 'blur(0px)',
//     //   autoAlpha: 1
//     // }, {
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0,
//     //   yPercent: 150,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onComplete: () => {
//     //     animated2.hideproduct()
//     //     animated2.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated2.showproduct()
//     //     animated2.playForwardAnimation()
//     //   }
//     // }, '>+0.08');





//     // this.section7Timeline.fromTo("#Product3Container", {
//     //   backgroundColor: 'transparent'
//     // }, {
//     //   backgroundColor: 'transparent',
//     //   onComplete: () => {
//     //     animated2.hideproduct()
//     //     animated3.playForwardAnimation();
//     //   }, onReverseComplete: () => {
//     //     animated3.hideproduct()
//     //   }
//     // }, '>-0.3');

//     // this.section7Timeline.fromTo("#TextLogoContainer3", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated3.playReverseAnimation()
//     //   }
//     // }, '>+0.2');
//     // // }, '>+0.9');


//     // this.section7Timeline.fromTo("#TextLogoContainer3", {
//     //   yPercent: 50,
//     //   filter: 'blur(0px)',
//     //   autoAlpha: 1
//     // }, {
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0,
//     //   yPercent: 150,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onComplete: () => {
//     //     animated3.hideproduct()
//     //     animated3.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated3.showproduct()
//     //     animated3.playForwardAnimation()
//     //   }
//     // }, '>+0.08');


//     // this.section7Timeline.fromTo("#Product4Container", {
//     //   backgroundColor: 'transparent'
//     // }, {
//     //   backgroundColor: 'transparent',
//     //   onComplete: () => {
//     //     animated3.hideproduct()
//     //     animated4.playForwardAnimation();
//     //   }, onReverseComplete: () => {
//     //     animated4.hideproduct()
//     //   }
//     // }, '>-0.3');

//     // this.section7Timeline.fromTo("#TextLogoContainer4", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated4.playReverseAnimation()
//     //   }
//     // }, '>+0.2');



//     // this.section7Timeline.fromTo("#TextLogoContainer4", {
//     //   yPercent: 50,
//     //   filter: 'blur(0px)',
//     //   autoAlpha: 1
//     // }, {
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0,
//     //   yPercent: 150,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onComplete: () => {
//     //     animated4.hideproduct()
//     //     animated4.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated4.showproduct()
//     //     animated4.playForwardAnimation()
//     //   }
//     // }, '>+0.08');


//     // this.section7Timeline.fromTo("#Product5Container", {
//     //   backgroundColor: 'transparent'
//     // }, {
//     //   backgroundColor: 'transparent',
//     //   onComplete: () => {
//     //     animated4.hideproduct()
//     //     animated5.playForwardAnimation();
//     //   }, onReverseComplete: () => {
//     //     animated5.hideproduct()
//     //   }
//     // }, '>-0.3');

//     // this.section7Timeline.fromTo("#TextLogoContainer5", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onComplete: () => {
//     //   }, onReverseComplete: () => {
//     //     animated5.playReverseAnimation()
//     //   }
//     // }, '>+0.2');



//     // this.section7Timeline.fromTo("#TextLogoContainer5", {
//     //   yPercent: 50,
//     //   filter: 'blur(0px)',
//     //   autoAlpha: 1
//     // }, {
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0,
//     //   yPercent: 150,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onComplete: () => {
//     //     animated5.hideproduct()
//     //     animated5.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated5.showproduct()
//     //     animated5.playForwardAnimation()
//     //   }
//     // }, '>+0.08');
//     this.section7Timeline.fromTo("#Product5Container", {
//       backgroundColor: 'transparent'
//     }, {
//       duration:0.05,
//       backgroundColor: 'white',
//       onStart: () => {
//         animated5.playForwardAnimation().then(() => {
//           forwardDone5 = true;
//           ShowText5();
//         });


//         gsap.fromTo("#productLogo5", {
//           yPercent: 0,
//           filter: 'blur(5px)',
//           autoAlpha: 0
//         }, {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           yPercent: 30,
//           ease: 'none',
//           duration: 0.5,
//           delay: 1,
//           onComplete: () => {
//             logoDone5 = true;
//           }
//         });

//       },
//       onReverseComplete: () => {
//           // Reverse animation
//           animated5.playReverseAnimation();
//           animated5.hideproduct();

//           // Reset text and logo
//           gsap.to('#productText5', { autoAlpha: 0 });
//           gsap.set('#productLogo5', { autoAlpha: 0 });

//           gsap.to('#productLogo5', {
//             autoAlpha: 0,
//             yPercent: 0,
//             filter: 'blur(5px)',
//             duration: 0.3,
//             ease: 'none'
//           });

//           // Reset flags
//           logoDone5 = false;
//           forwardDone5 = false;

//       }
//     }, '>');
//     this.section7Timeline.fromTo("#Product5Container",{},{
//         onStart:()=>{
//           // gsap.set("#productContainer2",{autoAlpha:1})
//           // animated5.playReverseAnimation()
//           gsap.fromTo("#productLogo5", {
//             yPercent: 30,
//             autoAlpha: 1
//           }, {
//             yPercent: 50,
//             autoAlpha: 0,
//             duration:1
//           });
//           gsap.fromTo("#productText5", {
//             yPercent: 20,
//             autoAlpha: 1
//           }, {
//             yPercent: 50,
//             autoAlpha: 0,
//             duration: 1,
//             ease:"none"
//           });
//           // gsap.set("#productContainer2",{autoAlpha:0})
//           animated5.playReverseAnimation()
//           setTimeout(() => {
//             gsap.set("#productContainer5",{autoAlpha:0})

//         this.show = 0;
//         this.disableClickEvent();
//           }, 100);
//         },
//         onReverseComplete:()=>{
//           gsap.fromTo("#productLogo5", {
//             yPercent: 50,
//             autoAlpha: 0
//           }, {
//             yPercent: 30,
//             autoAlpha: 1,
//             duration: 1,
//             ease:"none"
//           });
//           gsap.fromTo("#productText5", {
//             yPercent: 50,
//             autoAlpha: 0
//           }, {
//             yPercent: 20,
//             autoAlpha: 1,
//             duration: 1,
//             ease:"none"
//           });
//           gsap.set("#productContainer5",{autoAlpha:1})
//           animated5.playForwardAnimation()
//           this.show = 1;
//           this.enableClickEvent();
//         }
//     },'>0.6')

//   }



//   private handleClick = (event: Event) => {
//     window.open('/play', '_blank');
//   };

//   enableClickEvent() {
//     document.body.addEventListener('click', this.handleClick);


//   }

//   disableClickEvent() {
//     document.body.removeEventListener('click', this.handleClick);


//   }

// }



//     // const spanOrder = ['text-3', 'text-4', 'text-2', 'text-5', 'text-1', 'text-6'];

//     // this.section7Timeline.fromTo("#productText", {
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   duration: 0.3,
//     //   ease: 'none'
//     // }, '>-0.1');

//     // // animate in desired order
//     // spanOrder.forEach((className, index) => {
//     //   const span = document.querySelector(`#productText .${className}`);
//     //   const isSpecial = className === 'text-3' || className === 'text-4';

//     //   if (span) {
//     //     this.section7Timeline.fromTo(span,
//     //       {
//     //         opacity: isSpecial ? 0.1 : 0
//     //       },
//     //       {
//     //         opacity: 1,
//     //         duration: 0.1,
//     //         ease: 'power1.out'
//     //       },
//     //       // `+=${index * 0.05}` // delay for center-to-outer effect
//     //     );
//     //   }
//     // });





//     // this.section7Timeline.fromTo("#TextLogoContainer2", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onStart: () => {
//     //     animated2.playForwardAnimation()
//     //   }, onReverseComplete: () => {
//     //     animated2.playReverseAnimation()
//     //   }
//     // }, '>+0.2');


//     // this.section7Timeline.fromTo("#TextLogoContainer2", {
//     //   backgroundColor: 'transparent',
//     //   autoAlpha: 1,
//     //   yPercent: 50,
//     //   filter: 'blur(0px)'
//     // }, {
//     //   backgroundColor: 'white',
//     //   autoAlpha: 0,
//     //   yPercent: 100,
//     //   filter: 'blur(5px)',
//     //   duration: 0.8,
//     //   ease: 'power2.out',
//     //   onStart: () => {
//     //     animated2.hideproduct()
//     //     animated2.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated2.showproduct()
//     //     animated2.playForwardAnimation()
//     //   }
//     // }, '>+1');


//     // this.section7Timeline.fromTo("#TextLogoContainer3", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.6,
//     //   onStart: () => {
//     //     animated3.playForwardAnimation()
//     //   }, onReverseComplete: () => {
//     //     animated3.playReverseAnimation()
//     //   }
//     // }, '>+0.5');


//     // this.section7Timeline.fromTo("#TextLogoContainer3", {
//     //   backgroundColor: 'transparent',
//     //   autoAlpha: 1,
//     //   yPercent: 50,
//     //   filter: 'blur(0px)'
//     // }, {
//     //   backgroundColor: 'white',
//     //   autoAlpha: 0,
//     //   yPercent: 100,
//     //   filter: 'blur(5px)',
//     //   duration: 0.8,
//     //   ease: 'power2.out',
//     //   onStart: () => {
//     //     animated3.hideproduct()
//     //     animated3.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated3.showproduct()
//     //     animated3.playForwardAnimation()
//     //   }
//     // }, '>+1');


//     // this.section7Timeline.fromTo("#TextLogoContainer4", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onStart: () => {
//     //     animated4.playForwardAnimation()
//     //   }, onReverseComplete: () => {
//     //     animated4.playReverseAnimation()
//     //   }
//     // }, '>+0.2');


//     // this.section7Timeline.fromTo("#TextLogoContainer4", {
//     //   backgroundColor: 'transparent',
//     //   autoAlpha: 1,
//     //   yPercent: 50,
//     //   filter: 'blur(0px)'
//     // }, {
//     //   backgroundColor: 'white',
//     //   autoAlpha: 0,
//     //   yPercent: 100,
//     //   filter: 'blur(5px)',
//     //   duration: 0.8,
//     //   ease: 'power2.out',
//     //   onStart: () => {
//     //     animated4.hideproduct()
//     //     animated4.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated4.showproduct()
//     //     animated4.playForwardAnimation()
//     //   }
//     // }, '>+1');




//     // this.section7Timeline.fromTo("#TextLogoContainer5", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 0.8,
//     //   onStart: () => {
//     //     animated5.playForwardAnimation()
//     //   }, onReverseComplete: () => {
//     //     animated5.playReverseAnimation()
//     //   }
//     // }, '>+0.2');


//     // this.section7Timeline.fromTo("#TextLogoContainer5", {
//     //   backgroundColor: 'transparent',
//     //   autoAlpha: 1,
//     //   yPercent: 50,
//     //   filter: 'blur(0px)'
//     // }, {
//     //   backgroundColor: 'white',
//     //   autoAlpha: 0,
//     //   yPercent: 100,
//     //   filter: 'blur(5px)',
//     //   duration: 0.8,
//     //   ease: 'power2.out',
//     //   onStart: () => {
//     //     animated5.hideproduct()
//     //     animated5.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated5.showproduct()
//     //     animated5.playForwardAnimation()
//     //   }
//     // }, '>+1');



//     // this.section7Timeline.fromTo("#TextLogoContainer6", {
//     //   yPercent: -10,
//     //   filter: 'blur(5px)',
//     //   autoAlpha: 0
//     // }, {
//     //   autoAlpha: 1,
//     //   filter: 'blur(0px)',
//     //   yPercent: 50,
//     //   ease: 'none',
//     //   duration: 1,
//     //   onComplete: () => {
//     //     animated6.playForwardAnimation()
//     //   }, onReverseComplete: () => {
//     //     animated6.playReverseAnimation()
//     //   }
//     // }, '>+0.2');


//     // this.section7Timeline.fromTo("#TextLogoContainer6", {
//     //   backgroundColor: 'transparent',
//     //   autoAlpha: 1,
//     //   yPercent: 50,
//     //   filter: 'blur(0px)'
//     // }, {
//     //   backgroundColor: 'white',
//     //   autoAlpha: 0,
//     //   yPercent: 100,
//     //   filter: 'blur(5px)',
//     //   duration: 1,
//     //   ease: 'power2.out',
//     //   onComplete: () => {
//     //     animated6.hideproduct()
//     //     animated6.playReverseAnimation()
//     //   }
//     //   , onReverseComplete: () => {
//     //     animated6.showproduct()
//     //     animated6.playForwardAnimation()
//     //   }
//     // }, '>+1');

// import { Component, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
// import gsap from 'gsap';
// import { CommonModule } from '@angular/common';
// import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// // import { ProductItemComponent } from '../../shared/product-item/product-item.component';
// import { AnimatedSequenceComponent } from '../../shared/animated-sequence/animated-sequence.component';
// import { Router } from '@angular/router';
// import { ReadButtonComponent } from '../../read-button/read-button.component';
// @Component({
//   selector: 'app-section7',
//   imports: [VideoBackgroundComponent, CommonModule, AnimatedSequenceComponent, ReadButtonComponent],
//   templateUrl: './section7.component.html',
//   styleUrl: './section7.component.scss'
// })
// export class Section7Component {
//   constructor(private router: Router) { }
//   public section7Timeline!: GSAPTimeline;
//   show = 0;

//   // currentImageUrl1: string = '/website materials/products images/ezgif-29a6e3a1f068d0.png';
//   currentImageUrl1: string = '/website materials/products images/funtasy last.png';

//   currentImageUrl2: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
//   currentImageUrl3: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
//   currentImageUrl4: string = '/website materials/products images/Nested-Sequence.png';
//   // currentImageUrl5: string = '/website materials/products images/ezgif-275d36edaea1f0.png';
//   // currentImageUrl5: string = '/website materials/products images/spritesheet-sare3sar2-01.png';
//   currentImageUrl5: string = '/website materials/products images/spritesheet-sare4.png';

//   currentImageUrl6: string = '/website materials/products images/PLAYIT2-red.png';
//   currentImageUrl7: string = '/website materials/products images/etmn-ss.png';
//   // currentImageUrl7: string = '/website materials/products images/etmn-ss - Copy.png';
//   // currentImageUrl: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
//   // currentImageUrl1: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
//   // currentImageUrl2: string = '/website materials/products images/ezgif-29a6e3a1f068d0.png';
//   // currentImageUrl3: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
//   // @ViewChild(AnimatedSequenceComponent) animatedSequence!: AnimatedSequenceComponent;
//   @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;

//   @ViewChild('sprite', { static: true }) spriteRef!: ElementRef;
//   @ViewChild('sequence1', { static: true }) sequence1!: ElementRef;
//   @ViewChild('myIcon', { static: true }) myIcon!: ElementRef<SVGElement>;

//   @ViewChild('section7') section7!: ElementRef;
//   // ngAfterViewInit(): void {
//   //   const [animated1, animated2, animated3, animated4, animated5, animated6] = this.animatedSequences.toArray();
//   //   gsap.registerPlugin(ScrollTrigger);
//   //   gsap.set('#productText', { autoAlpha: 0 })
//   //   gsap.set('#productText2', { autoAlpha: 0 })
//   //   gsap.set('#productText3', { autoAlpha: 0 })
//   //   gsap.set('#productText4', { autoAlpha: 0 })
//   //   gsap.set('#productText5', { autoAlpha: 0 })
//   //   gsap.set('#productText6', { autoAlpha: 0 })
//   //   gsap.set('#productText7', { autoAlpha: 0 })
//   //   gsap.set('#productLogo', { autoAlpha: 0 })
//   //   gsap.set('#productLogo2', { autoAlpha: 0 })
//   //   gsap.set('#productLogo3', { autoAlpha: 0 })
//   //   gsap.set('#productLogo4', { autoAlpha: 0 })
//   //   gsap.set('#productLogo5', { autoAlpha: 0 })
//   //   gsap.set('#productLogo6', { autoAlpha: 0 })
//   //   gsap.set('#productLogo7', { autoAlpha: 0 })

//   //   const buttonDuration = 1;
//   //   const borderStartDuration = buttonDuration;
//   //   const circleStartOffset = 0.15;
//   //   const circleDuration = 0.75;
//   //   let introTL = gsap.timeline();
//   //   ScrollTrigger.create({
//   //     id: 'introTrigger',
//   //     trigger: '#section7',
//   //     start: 'top top',
//   //     end: '+=2000',
//   //     scrub: true,
//   //     pin: true,
//   //     scroller: '#smooth-wrapper',
//   //     // markers: true,
//   //     animation: introTL,
//   //   })


//   //   introTL.fromTo("#whiteOverlay", {
//   //     opacity: 1,
//   //   }, {
//   //     opacity: 0,
//   //     duration: 0.2,
//   //     ease: "power2.out"
//   //   });
//   //   introTL.fromTo(".svg-button-wrapper2", {
//   //     yPercent: 500,
//   //     filter: 'blur(10px)',
//   //   }, {
//   //     yPercent: 0,
//   //     filter: 'blur(0px)',
//   //     ease: 'none',
//   //     duration: buttonDuration
//   //   });


//   //   introTL.fromTo("#svgBorderRect2", {
//   //     strokeDasharray: 500,
//   //     strokeDashoffset: 500,
//   //   }, {
//   //     strokeDashoffset: 250,
//   //     ease: 'none',
//   //     duration: buttonDuration
//   //   }, `<`);

//   //   introTL.fromTo("#CircleButton2", {
//   //     opacity: 0,
//   //     clipPath: 'inset(0 100% 0 0)',
//   //   }, {
//   //     opacity: 1,
//   //     clipPath: "inset(0 0% 0 0)",
//   //     ease: 'none',
//   //     duration: circleDuration
//   //   }, `<+${circleStartOffset}`);

//   //   introTL.fromTo("#svgBorderRect2", {
//   //     strokeDashoffset: 250,
//   //   }, {
//   //     strokeDashoffset: 0,
//   //     ease: 'none',
//   //     duration: 0.8
//   //   }, '>+0.1');

//   //   introTL.fromTo("#section7Text1", {
//   //     opacity: 0,
//   //     clipPath: 'inset(0 100% 0 0)',
//   //   }, {
//   //     opacity: 1,
//   //     clipPath: "inset(0 0% 0 0)",
//   //     ease: 'none',
//   //     duration: 1
//   //   }, '<');
//   //   introTL.fromTo("#section7Text2", {
//   //     opacity: 0,
//   //     clipPath: 'inset(0 100% 0 0)',
//   //   }, {
//   //     opacity: 1,
//   //     clipPath: "inset(0 0% 0 0)",
//   //     ease: 'none',
//   //     duration: 1
//   //   }, '<1');
//   //   introTL.fromTo(".svg-button-wrapper2", {
//   //     yPercent: 0
//   //   }, {
//   //     yPercent: -500,
//   //     filter: 'blur(10px)',
//   //     ease: 'none',
//   //     duration: 0.3
//   //   }, '>');

//   //   introTL.fromTo("#section7Text", {
//   //     yPercent: 0
//   //   }, {
//   //     yPercent: -400,
//   //     filter: 'blur(10px)',
//   //     ease: 'none',
//   //     duration: 1
//   //   }, '<');
//   //   this.section7Timeline = gsap.timeline({
//   //     id: 'section7TL',
//   //     scrollTrigger: {
//   //       id: 'section7Trigger',
//   //       trigger: '#section7',
//   //       // start: '+=0.5 top',
//   //       start: () => {
//   //         return "-=1";
//   //       },
//   //       end: '+=6000',
//   //       scrub: true,
//   //       pin: true,
//   //       // markers: true,
//   //       pinType: 'transform',
//   //       scroller: "#smooth-wrapper",
//   //       onLeave: () => {
//   //         this.disableClickEvent();
//   //       },
//   //       onEnterBack: () => {
//   //         this.enableClickEvent();
//   //       },
//   //       onLeaveBack: () => {
//   //         this.disableClickEvent();
//   //       },
//   //     }
//   //   });
//   //   let logoDone1 = false;
//   //   let forwardDone1 = false;

//   //   const ShowText1 = () => {
//   //     const trigger1 = ScrollTrigger.getById('product1Trigger');
//   //     if (logoDone1 && forwardDone1 && trigger1?.isActive) {
//   //       gsap.fromTo("#productText", {
//   //         yPercent: 30,
//   //         autoAlpha: 0
//   //       }, {
//   //         yPercent: 20,
//   //         autoAlpha: 1,
//   //         duration: 0.5
//   //       });
//   //     }
//   //     console.log(logoDone1);
//   //     console.log(forwardDone1);
//   //     console.log(trigger1?.isActive);

//   //   };

//   //   ScrollTrigger.create({
//   //     id: 'product1Trigger',
//   //     trigger: "#Product1Container",
//   //     start: "250% top",
//   //     end: "360% 10%",
//   //     scrub: false,
//   //     scroller: "#smooth-wrapper",
//   //     markers: true,
//   //     onEnter: () => {
//   //       this.show = 1;
//   //       this.enableClickEvent();
//   //       hideAllProductVisuals();
//   //       logoDone1 = false;
//   //       forwardDone1 = false;

//   //       animated1.playForwardAnimation().then(() => {
//   //         forwardDone1 = true;
//   //         ShowText1();

//   //         // if (forwardDone1 && trigger1?.isActive) {
//   //         //   // hideAllProductVisuals();
//   //         //   animated1.hideproduct();
//   //         //   console.log(!trigger1?.isActive);

//   //         // }
//   //       });

//   //       gsap.fromTo("#productLogo", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone1 = true;
//   //           ShowText1();
//   //         }
//   //       });
//   //     },
//   //     onLeaveBack: () => {
//   //       hideAllProductVisuals();
//   //       animated1.playReverseAnimation();
//   //       animated1.hideproduct();

//   //       gsap.to('#productText', {
//   //         yPercent: 50,
//   //         autoAlpha: 0,
//   //         duration: 0.5
//   //       });

//   //       gsap.to('#productLogo', {
//   //         autoAlpha: 0,
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         duration: 0.3,
//   //         ease: 'none'
//   //       });

//   //       logoDone1 = false;
//   //       forwardDone1 = false;
//   //       this.show = 0
//   //       this.disableClickEvent()
//   //     }

//   //   });





//   //   let logoDone2 = false;
//   //   let forwardDone2 = false;

//   //   const ShowText2 = () => {
//   //     const trigger2 = ScrollTrigger.getById('product2Trigger');
//   //     if (logoDone2 && forwardDone2 && trigger2?.isActive) {
//   //       gsap.fromTo("#productText2", {
//   //         yPercent: 30,
//   //         autoAlpha: 0
//   //       }, {
//   //         yPercent: 20,
//   //         autoAlpha: 1,
//   //         duration: 0.4
//   //       });
//   //       console.log("sssssss");

//   //     }
//   //   };

//   //   ScrollTrigger.create({
//   //     id: 'product2Trigger',
//   //     trigger: "#Product2Container",
//   //     start: () => {
//   //       return "+=2200";
//   //     },
//   //     end: "355% -5%",
//   //     scrub: false,
//   //     scroller: "#smooth-wrapper",
//   //     // markers: true,
//   //     onEnter: () => {
//   //       hideAllProductVisuals();
//   //       // 1. Reverse previous (product1)
//   //       animated1.playReverseAnimation();
//   //       animated1.hideproduct();
//   //       // gsap.to('#productText', {
//   //       //   yPercent: 50,
//   //       //   autoAlpha: 0,
//   //       //   duration: 0.5
//   //       // });
//   //       // gsap.to('#productLogo', {
//   //       //   autoAlpha: 0,
//   //       //   yPercent: 0,
//   //       //   filter: 'blur(5px)',
//   //       //   duration: 0.3,
//   //       //   ease: 'none'
//   //       // });

//   //       // 2. Play current (product2)
//   //       logoDone2 = false;
//   //       forwardDone2 = false;

//   //       animated2.playForwardAnimation().then(() => {
//   //         forwardDone2 = true;
//   //         ShowText2();
//   //       });

//   //       gsap.fromTo("#productLogo2", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone2 = true;
//   //           ShowText2();
//   //         }
//   //       });
//   //     },
//   //     onLeaveBack: () => {
//   //       hideAllProductVisuals();
//   //       // reverse product2 when scrolling up
//   //       animated2.playReverseAnimation();
//   //       animated2.hideproduct();

//   //       gsap.to('#productText2', {
//   //         yPercent: 50,
//   //         autoAlpha: 0,
//   //         duration: 0.5
//   //       });

//   //       gsap.to('#productLogo2', {
//   //         autoAlpha: 0,
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         duration: 0.3,
//   //         ease: 'none'
//   //       });

//   //       logoDone2 = false;
//   //       forwardDone2 = false;

//   //       animated1.playForwardAnimation().then(() => {
//   //         forwardDone1 = true;
//   //         ShowText1();
//   //       });

//   //       gsap.fromTo("#productLogo", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone1 = true;
//   //         }
//   //       });
//   //     }
//   //   });

//   //   let logoDone3 = false;
//   //   let forwardDone3 = false;

//   //   const ShowText3 = () => {
//   //     const trigger3 = ScrollTrigger.getById('product3Trigger');
//   //     if (logoDone3 && forwardDone3 && trigger3?.isActive) {
//   //       gsap.fromTo("#productText3", {
//   //         yPercent: 30,
//   //         autoAlpha: 0
//   //       }, {
//   //         yPercent: 20,
//   //         autoAlpha: 1,
//   //         duration: 0.5
//   //       });
//   //     }
//   //   };

//   //   ScrollTrigger.create({
//   //     id: 'product3Trigger',
//   //     trigger: "#Product3Container",
//   //     start: "+=2550",
//   //     end: "400% -5%",
//   //     scrub: false,
//   //     scroller: "#smooth-wrapper",
//   //     // markers: true,
//   //     onEnter: () => {
//   //       hideAllProductVisuals();

//   //       animated2.playReverseAnimation();
//   //       animated2.hideproduct();

//   //       logoDone3 = false;
//   //       forwardDone3 = false;

//   //       animated3.playForwardAnimation().then(() => {
//   //         forwardDone3 = true;
//   //         ShowText3();
//   //       });

//   //       gsap.fromTo("#productLogo3", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone3 = true;
//   //           ShowText3();
//   //         }
//   //       });
//   //     },

//   //     onLeaveBack: () => {
//   //       hideAllProductVisuals();
//   //       animated3.playReverseAnimation();
//   //       animated3.hideproduct();

//   //       gsap.to('#productText3', {
//   //         yPercent: 50,
//   //         autoAlpha: 0,
//   //         duration: 0.5
//   //       });

//   //       gsap.to('#productLogo3', {
//   //         autoAlpha: 0,
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         duration: 0.3,
//   //         ease: 'none'
//   //       });

//   //       logoDone3 = false;
//   //       forwardDone3 = false;

//   //       animated2.playForwardAnimation().then(() => {
//   //         forwardDone2 = true;
//   //         ShowText2();
//   //       });

//   //       gsap.fromTo("#productLogo2", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone2 = true;
//   //         }
//   //       });
//   //     }
//   //   });


//   //   let logoDone4 = false;
//   //   let forwardDone4 = false;

//   //   const ShowText4 = () => {
//   //     const trigger4 = ScrollTrigger.getById('product4Trigger');
//   //     if (logoDone4 && forwardDone4 && trigger4?.isActive) {
//   //       gsap.fromTo("#productText4", {
//   //         yPercent: 30,
//   //         autoAlpha: 0
//   //       }, {
//   //         yPercent: 20,
//   //         autoAlpha: 1,
//   //         duration: 0.5
//   //       });
//   //     }
//   //   };

//   //   ScrollTrigger.create({
//   //     id: 'product4Trigger',
//   //     trigger: "#Product4Container",
//   //     start: "+=2850",
//   //     end: "455% -5%",
//   //     scrub: false,
//   //     scroller: "#smooth-wrapper",
//   //     // markers: true,
//   //     onEnter: () => {
//   //       hideAllProductVisuals();

//   //       animated3.playReverseAnimation();
//   //       animated3.hideproduct();

//   //       logoDone4 = false;
//   //       forwardDone4 = false;

//   //       animated4.playForwardAnimation().then(() => {
//   //         forwardDone4 = true;
//   //         ShowText4();
//   //       });

//   //       gsap.fromTo("#productLogo4", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone4 = true;
//   //           ShowText4();
//   //         }
//   //       });
//   //     },
//   //     onLeaveBack: () => {
//   //       hideAllProductVisuals();
//   //       animated4.playReverseAnimation();
//   //       animated4.hideproduct();

//   //       gsap.to('#productText4', {
//   //         yPercent: 50,
//   //         autoAlpha: 0,
//   //         duration: 0.5
//   //       });

//   //       gsap.to('#productLogo4', {
//   //         autoAlpha: 0,
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         duration: 0.3,
//   //         ease: 'none'
//   //       });

//   //       logoDone4 = false;
//   //       forwardDone4 = false;

//   //       animated3.playForwardAnimation().then(() => {
//   //         forwardDone3 = true;
//   //         ShowText3();
//   //       });

//   //       gsap.fromTo("#productLogo3", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone3 = true;
//   //         }
//   //       });
//   //     }
//   //   });


//   //   let logoDone5 = false;
//   //   let forwardDone5 = false;

//   //   const ShowText5 = () => {
//   //     const trigger5 = ScrollTrigger.getById('product5Trigger');
//   //     if (logoDone5 && forwardDone5 && trigger5?.isActive) {
//   //       gsap.fromTo("#productText5", {
//   //         yPercent: 30,
//   //         autoAlpha: 0
//   //       }, {
//   //         yPercent: 20,
//   //         autoAlpha: 1,
//   //         duration: 0.5
//   //       });
//   //     }
//   //   };

//   //   ScrollTrigger.create({
//   //     id: 'product5Trigger',
//   //     trigger: "#Product5Container",
//   //     start: "+=3200",
//   //     end: "510% -5%",
//   //     scrub: false,
//   //     scroller: "#smooth-wrapper",
//   //     // markers: true,
//   //     onEnter: () => {
//   //       hideAllProductVisuals();

//   //       animated4.playReverseAnimation();
//   //       animated4.hideproduct();

//   //       logoDone5 = false;
//   //       forwardDone5 = false;

//   //       animated5.playForwardAnimation().then(() => {
//   //         forwardDone5 = true;
//   //         ShowText5();
//   //       });

//   //       gsap.fromTo("#productLogo5", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone5 = true;
//   //           ShowText5();
//   //         }
//   //       });
//   //     },
//   //     onLeaveBack: () => {
//   //       hideAllProductVisuals();
//   //       animated5.playReverseAnimation();
//   //       animated5.hideproduct();

//   //       gsap.to('#productText5', {
//   //         yPercent: 50,
//   //         autoAlpha: 0,
//   //         duration: 0.5
//   //       });

//   //       gsap.to('#productLogo5', {
//   //         autoAlpha: 0,
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         duration: 0.3,
//   //         ease: 'none'
//   //       });

//   //       logoDone5 = false;
//   //       forwardDone5 = false;

//   //       animated4.playForwardAnimation().then(() => {
//   //         forwardDone4 = true;
//   //         ShowText4();
//   //       });

//   //       gsap.fromTo("#productLogo4", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone4 = true;
//   //         }
//   //       });
//   //     },
//   //   });



//   //   let logoDone6 = false;
//   //   let forwardDone6 = false;

//   //   const ShowText6 = () => {
//   //     const trigger6 = ScrollTrigger.getById('product6Trigger');
//   //     if (logoDone6 && forwardDone6 && trigger6?.isActive) {
//   //       hideAllTexts();
//   //       gsap.fromTo("#productText6", {
//   //         yPercent: 30,
//   //         autoAlpha: 0
//   //       }, {
//   //         yPercent: 20,
//   //         autoAlpha: 1,
//   //         duration: 0.5
//   //       });
//   //     }
//   //   };


//   //   ScrollTrigger.create({
//   //     id: 'product6Trigger',
//   //     trigger: "#Product6Container",
//   //     start: "+=3600",
//   //     end: "565% -5%",
//   //     scrub: false,
//   //     scroller: "#smooth-wrapper",
//   //     // markers: true,
//   //     onEnter: () => {
//   //       hideAllProductVisuals();

//   //       animated5.playReverseAnimation();
//   //       animated5.hideproduct();

//   //       logoDone6 = false;
//   //       forwardDone6 = false;

//   //       const animated6 = this.animatedSequences.toArray()[5]; // تأكد إن ده هو السادس

//   //       animated6.playForwardAnimation().then(() => {
//   //         forwardDone6 = true;
//   //         ShowText6();
//   //       });

//   //       gsap.fromTo("#productLogo6", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone6 = true;
//   //           ShowText6();
//   //         }
//   //       });
//   //     },
//   //     onLeaveBack: () => {
//   //       hideAllProductVisuals();
//   //       const animated6 = this.animatedSequences.toArray()[5];
//   //       animated6.playReverseAnimation();
//   //       animated6.hideproduct();

//   //       gsap.to('#productText6', {
//   //         yPercent: 50,
//   //         autoAlpha: 0,
//   //         duration: 0.5
//   //       });

//   //       gsap.to('#productLogo6', {
//   //         autoAlpha: 0,
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         duration: 0.3,
//   //         ease: 'none'
//   //       });

//   //       logoDone6 = false;
//   //       forwardDone6 = false;

//   //       animated5.playForwardAnimation().then(() => {
//   //         forwardDone5 = true;
//   //         ShowText5();
//   //       });

//   //       gsap.fromTo("#productLogo5", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone5 = true;
//   //         }
//   //       });
//   //     }
//   //   });


//   //   let logoDone7 = false;
//   //   let forwardDone7 = false;

//   //   const ShowText7 = () => {
//   //     const trigger7 = ScrollTrigger.getById('product7Trigger');
//   //     if (logoDone7 && forwardDone7 && trigger7?.isActive) {
//   //       hideAllTexts();
//   //       gsap.fromTo("#productText7", {
//   //         yPercent: 30,
//   //         autoAlpha: 0
//   //       }, {
//   //         yPercent: 20,
//   //         autoAlpha: 1,
//   //         duration: 0.5
//   //       });
//   //     }
//   //   };

//   //   ScrollTrigger.create({
//   //     id: 'product7Trigger',
//   //     trigger: "#Product7Container",
//   //     start: "+=4000",
//   //     end: "615% -5%",
//   //     scrub: false,
//   //     scroller: "#smooth-wrapper",
//   //     // markers: true,
//   //     onEnter: () => {
//   //       hideAllProductVisuals();

//   //       const animated6 = this.animatedSequences.toArray()[5];
//   //       animated6.playReverseAnimation();
//   //       animated6.hideproduct();

//   //       logoDone7 = false;
//   //       forwardDone7 = false;

//   //       const animated7 = this.animatedSequences.toArray()[6]; // animated7

//   //       animated7.playForwardAnimation().then(() => {
//   //         forwardDone7 = true;
//   //         ShowText7();
//   //       });

//   //       gsap.fromTo("#productLogo7", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone7 = true;
//   //           ShowText7();
//   //         }
//   //       });
//   //     },

//   //     onLeaveBack: () => {
//   //       hideAllProductVisuals();

//   //       const animated7 = this.animatedSequences.toArray()[6];
//   //       animated7.playReverseAnimation();
//   //       animated7.hideproduct();

//   //       gsap.to('#productText7', {
//   //         yPercent: 50,
//   //         autoAlpha: 0,
//   //         duration: 0.5
//   //       });

//   //       gsap.to('#productLogo7', {
//   //         autoAlpha: 0,
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         duration: 0.3,
//   //         ease: 'none'
//   //       });

//   //       logoDone7 = false;
//   //       forwardDone7 = false;

//   //       const animated6 = this.animatedSequences.toArray()[5];
//   //       animated6.playForwardAnimation().then(() => {
//   //         forwardDone6 = true;
//   //         ShowText6();
//   //       });

//   //       gsap.fromTo("#productLogo6", {
//   //         yPercent: 0,
//   //         filter: 'blur(5px)',
//   //         autoAlpha: 0
//   //       }, {
//   //         autoAlpha: 1,
//   //         filter: 'blur(0px)',
//   //         yPercent: 30,
//   //         duration: 0.5,
//   //         delay: 0.5,
//   //         ease: 'none',
//   //         onComplete: () => {
//   //           logoDone6 = true;
//   //         }
//   //       });
//   //     }
//   //   });




//   //   const hideAllProductVisuals = () => {
//   //     gsap.killTweensOf([
//   //       '#productText', '#productText2', '#productText3', '#productText4', '#productText5', '#productText6', '#productText7',
//   //       '#productLogo', '#productLogo2', '#productLogo3', '#productLogo4', '#productLogo5', '#productLogo6', '#productLogo7',
//   //     ]);

//   //     gsap.set([
//   //       '#productText', '#productText2', '#productText3', '#productText4', '#productText5', '#productText6', '#productText7',
//   //       '#productLogo', '#productLogo2', '#productLogo3', '#productLogo4', '#productLogo5', '#productLogo6', '#productLogo7',
//   //     ], {
//   //       autoAlpha: 0,
//   //       yPercent: 0,
//   //     });
//   //   };
//   //   const hideAllTexts = () => {
//   //     gsap.set([
//   //       '#productText', '#productText2', '#productText3', '#productText4', '#productText5', '#productText6', '#productText7'
//   //     ], {
//   //       autoAlpha: 0
//   //     });
//   //   };
//   // }
//   private handleClick = (event: Event) => {
//     window.open('/play', '_blank');
//   };

//   enableClickEvent() {
//     this.section7.nativeElement.addEventListener('click', this.handleClick);


//   }

//   disableClickEvent() {
//     this.section7.nativeElement.removeEventListener('click', this.handleClick);


//   }
//   ngAfterViewInit(): void {
//     const [animated1, animated2, animated3, animated4, animated5, animated6, animated7] = this.animatedSequences.toArray();
//     gsap.registerPlugin(ScrollTrigger);
//     gsap.set('#productText', { autoAlpha: 0 })
//     gsap.set('#productText2', { autoAlpha: 0 })
//     gsap.set('#productText3', { autoAlpha: 0 })
//     gsap.set('#productText4', { autoAlpha: 0 })
//     gsap.set('#productText5', { autoAlpha: 0 })
//     gsap.set('#productText6', { autoAlpha: 0 })
//     gsap.set('#productText7', { autoAlpha: 0 })
//     gsap.set('#productLogo', { autoAlpha: 0 })
//     gsap.set('#productLogo2', { autoAlpha: 0 })
//     gsap.set('#productLogo3', { autoAlpha: 0 })
//     gsap.set('#productLogo4', { autoAlpha: 0 })
//     gsap.set('#productLogo5', { autoAlpha: 0 })
//     gsap.set('#productLogo6', { autoAlpha: 0 })
//     gsap.set('#productLogo7', { autoAlpha: 0 })

//     const buttonDuration = 1;
//     const borderStartDuration = buttonDuration;
//     const circleStartOffset = 0.15;
//     const circleDuration = 0.75;
//     let introTL = gsap.timeline();
//     ScrollTrigger.create({
//       id: 'introTrigger',
//       trigger: '#section7',
//       start: 'top top',
//       end: '+=2000',
//       scrub: true,
//       pin: true,
//       scroller: '#smooth-wrapper',
//       // markers: true,
//       animation: introTL,
//     })


//     introTL.fromTo("#whiteOverlay", {
//       opacity: 1,
//     }, {
//       opacity: 0,
//       duration: 0.2,
//       ease: "power2.out"
//     });
//     introTL.fromTo(".svg-button-wrapper2", {
//       yPercent: 500,
//       filter: 'blur(10px)',
//     }, {
//       yPercent: 0,
//       filter: 'blur(0px)',
//       ease: 'none',
//       duration: buttonDuration
//     });


//     introTL.fromTo("#svgBorderRect2", {
//       strokeDasharray: 500,
//       strokeDashoffset: 500,
//     }, {
//       strokeDashoffset: 250,
//       ease: 'none',
//       duration: buttonDuration
//     }, `<`);

//     introTL.fromTo("#CircleButton2", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)',
//     }, {
//       opacity: 1,
//       clipPath: "inset(0 0% 0 0)",
//       ease: 'none',
//       duration: circleDuration
//     }, `<+${circleStartOffset}`);

//     introTL.fromTo("#svgBorderRect2", {
//       strokeDashoffset: 250,
//     }, {
//       strokeDashoffset: 0,
//       ease: 'none',
//       duration: 0.8
//     }, '>+0.1');

//     introTL.fromTo("#section7Text1", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)',
//     }, {
//       opacity: 1,
//       clipPath: "inset(0 0% 0 0)",
//       ease: 'none',
//       duration: 1
//     }, '<');
//     introTL.fromTo("#section7Text2", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)',
//     }, {
//       opacity: 1,
//       clipPath: "inset(0 0% 0 0)",
//       ease: 'none',
//       duration: 1
//     }, '<1');
//     introTL.fromTo(".svg-button-wrapper2", {
//       yPercent: 0
//     }, {
//       yPercent: -500,
//       filter: 'blur(10px)',
//       ease: 'none',
//       duration: 0.3
//     }, '>');

//     introTL.fromTo("#section7Text", {
//       yPercent: 0
//     }, {
//       yPercent: -400,
//       filter: 'blur(10px)',
//       ease: 'none',
//       duration: 1
//     }, '<');
//     this.section7Timeline = gsap.timeline({
//       id: 'section7TL',
//       scrollTrigger: {
//         id: 'section7Trigger',
//         trigger: '#section7',
//         // start: '+=0.5 top',
//         start: () => {
//           return "-=1";
//         },
//         end: '+=6000',
//         scrub: true,
//         pin: true,
//         // markers: true,
//         pinType: 'transform',
//         scroller: "#smooth-wrapper",
//         onLeave: () => {
//           this.disableClickEvent();
//         },
//         onEnterBack: () => {
//           this.enableClickEvent();
//         },
//         onLeaveBack: () => {
//           this.disableClickEvent();
//         },
//       }
//     });
//     let logoDone1 = false;
//     let forwardDone1 = false;

//     const ShowText1 = () => {
//       const trigger1 = ScrollTrigger.getById('product1Trigger');
//       if (logoDone1 && forwardDone1 && trigger1?.isActive) {
//         gsap.fromTo("#productText", {
//           yPercent: 30,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 0.5
//         });
//       }
//     };

//     ScrollTrigger.create({
//       id: 'product1Trigger',
//       trigger: "#Product1Container",
//       start: "250% top",
//       end: "360% 10%",
//       scrub: false,
//       scroller: "#smooth-wrapper",
//       // markers: true,
//       onEnter: () => {
//         this.show = 1;
//         this.enableClickEvent();
//         hideAllProductVisuals();
//         logoDone1 = false;
//         forwardDone1 = false;

//         animated1.playForwardAnimation().then(() => {
//           forwardDone1 = true;
//           ShowText1();

//           // if (forwardDone1 && trigger1?.isActive) {
//           //   // hideAllProductVisuals();
//           //   animated1.hideproduct();
//           //   console.log(!trigger1?.isActive);

//           // }
//         });

//         gsap.fromTo("#productLogo", {
//           yPercent: 0,
//           filter: 'blur(5px)',
//           autoAlpha: 0
//         }, {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           yPercent: 30,
//           duration: 0.5,
//           delay: 0.5,
//           ease: 'none',
//           onComplete: () => {
//             logoDone1 = true;
//             ShowText1();
//           }
//         });
//       },
//       onLeave: () => {
//         animated1.hideproduct();
//         gsap.set([
//           '#productText',
//           '#productLogo',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onLeaveBack: () => {
//         animated1.hideproduct();
//         gsap.set([
//           '#productText',
//           '#productLogo',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onEnterBack: () => {
//         animated1.playForwardAnimation();
//         animated1.showproduct();
//         gsap.set([
//           '#productText',
//           '#productLogo',
//         ], {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//         });
//       }
//       // onLeaveBack: () => {
//       //   animated1.showproduct();
//       //   gsap.set(
//       //     '#productText , #productLogo', {
//       //     autoAlpha: 1,
//       //     // yPercent: 0,
//       //   });
//       // }
//     });





//     let logoDone2 = false;
//     let forwardDone2 = false;

//     const ShowText2 = () => {
//       const trigger2 = ScrollTrigger.getById('product2Trigger');
//       if (logoDone2 && forwardDone2 && trigger2?.isActive) {
//         gsap.fromTo("#productText2", {
//           yPercent: 30,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 0.4
//         });
//       }
//     };

//     ScrollTrigger.create({
//       id: 'product2Trigger',
//       trigger: "#Product2Container",
//       start: "365% top",
//       end: "435% 10%",
//       scrub: false,
//       scroller: "#smooth-wrapper",
//       // markers: true,
//       onEnter: () => {
//         hideAllProductVisuals();
//         // 1. Reverse previous (product1)
//         animated1.playReverseAnimation();
//         animated1.hideproduct();
//         // gsap.to('#productText', {
//         //   yPercent: 50,
//         //   autoAlpha: 0,
//         //   duration: 0.5
//         // });
//         // gsap.to('#productLogo', {
//         //   autoAlpha: 0,
//         //   yPercent: 0,
//         //   filter: 'blur(5px)',
//         //   duration: 0.3,
//         //   ease: 'none'
//         // });

//         // 2. Play current (product2)
//         logoDone2 = false;
//         forwardDone2 = false;

//         animated2.playForwardAnimation().then(() => {
//           forwardDone2 = true;
//           ShowText2();
//         });

//         gsap.fromTo("#productLogo2", {
//           yPercent: 0,
//           filter: 'blur(5px)',
//           autoAlpha: 0
//         }, {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           yPercent: 30,
//           duration: 0.5,
//           delay: 0.5,
//           ease: 'none',
//           onComplete: () => {
//             logoDone2 = true;
//             ShowText2();
//           }
//         });
//       },
//       onLeave: () => {
//         animated2.hideproduct();
//         gsap.set([
//           '#productText2',
//           '#productLogo2',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onLeaveBack: () => {
//         animated2.hideproduct();
//         gsap.set([
//           '#productText2',
//           '#productLogo2',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onEnterBack: () => {
//         animated2.playForwardAnimation();
//         animated2.showproduct();
//         gsap.set([
//           '#productText2',
//           '#productLogo2',
//         ], {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           // yPercent: 0,
//         });
//       }
//     });

//     let logoDone3 = false;
//     let forwardDone3 = false;

//     const ShowText3 = () => {
//       const trigger3 = ScrollTrigger.getById('product3Trigger');
//       if (logoDone3 && forwardDone3 && trigger3?.isActive) {
//         gsap.fromTo("#productText3", {
//           yPercent: 30,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 0.5
//         });
//       }
//     };

//     ScrollTrigger.create({
//       id: 'product3Trigger',
//       trigger: "#Product3Container",
//       start: "440% top",
//       end: "510% 10%",
//       scrub: false,
//       scroller: "#smooth-wrapper",
//       // markers: true,
//       onEnter: () => {
//         hideAllProductVisuals();

//         animated2.playReverseAnimation();
//         animated2.hideproduct();

//         logoDone3 = false;
//         forwardDone3 = false;

//         animated3.playForwardAnimation().then(() => {
//           forwardDone3 = true;
//           ShowText3();
//         });

//         gsap.fromTo("#productLogo3", {
//           yPercent: 0,
//           filter: 'blur(5px)',
//           autoAlpha: 0
//         }, {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           yPercent: 30,
//           duration: 0.5,
//           delay: 0.5,
//           ease: 'none',
//           onComplete: () => {
//             logoDone3 = true;
//             ShowText3();
//           }
//         });
//       },
//       onLeave: () => {
//         animated3.hideproduct();
//         gsap.set([
//           '#productText3',
//           '#productLogo3',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onLeaveBack: () => {
//         animated3.hideproduct();
//         gsap.set([
//           '#productText3',
//           '#productLogo3',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onEnterBack: () => {
//         animated3.playForwardAnimation();
//         animated3.showproduct();
//         gsap.set([
//           '#productText3',
//           '#productLogo3',
//         ], {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           // yPercent: 0,
//         });
//       }
//     });


//     let logoDone4 = false;
//     let forwardDone4 = false;

//     const ShowText4 = () => {
//       const trigger4 = ScrollTrigger.getById('product4Trigger');
//       if (logoDone4 && forwardDone4 && trigger4?.isActive) {
//         gsap.fromTo("#productText4", {
//           yPercent: 30,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 0.5
//         });
//       }
//     };

//     ScrollTrigger.create({
//       id: 'product4Trigger',
//       trigger: "#Product4Container",
//       start: "510% top",
//       end: "580% 10%",
//       scrub: false,
//       scroller: "#smooth-wrapper",
//       // markers: true,
//       onEnter: () => {
//         hideAllProductVisuals();

//         animated3.playReverseAnimation();
//         animated3.hideproduct();

//         logoDone4 = false;
//         forwardDone4 = false;

//         animated4.playForwardAnimation().then(() => {
//           forwardDone4 = true;
//           ShowText4();
//         });

//         gsap.fromTo("#productLogo4", {
//           yPercent: 0,
//           filter: 'blur(5px)',
//           autoAlpha: 0
//         }, {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           yPercent: 30,
//           duration: 0.5,
//           delay: 0.5,
//           ease: 'none',
//           onComplete: () => {
//             logoDone4 = true;
//             ShowText4();
//           }
//         });
//       },
//       onLeave: () => {
//         animated4.hideproduct();
//         gsap.set([
//           '#productText4',
//           '#productLogo4',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onLeaveBack: () => {
//         animated4.hideproduct();
//         gsap.set([
//           '#productText4',
//           '#productLogo4',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onEnterBack: () => {
//         animated4.playForwardAnimation();
//         animated4.showproduct();
//         gsap.set([
//           '#productText4',
//           '#productLogo4',
//         ], {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           // yPercent: 0,
//         });
//       }
//     });


//     let logoDone5 = false;
//     let forwardDone5 = false;

//     const ShowText5 = () => {
//       const trigger5 = ScrollTrigger.getById('product5Trigger');
//       if (logoDone5 && forwardDone5 && trigger5?.isActive) {
//         gsap.fromTo("#productText5", {
//           yPercent: 30,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 0.5
//         });
//       }
//     };

//     ScrollTrigger.create({
//       id: 'product5Trigger',
//       trigger: "#Product5Container",
//       start: "585% top",
//       end: "655% 10%",
//       scrub: false,
//       scroller: "#smooth-wrapper",
//       // markers: true,
//       onEnter: () => {
//         hideAllProductVisuals();

//         animated4.playReverseAnimation();
//         animated4.hideproduct();

//         logoDone5 = false;
//         forwardDone5 = false;

//         animated5.playForwardAnimation().then(() => {
//           forwardDone5 = true;
//           ShowText5();
//         });

//         gsap.fromTo("#productLogo5", {
//           yPercent: 0,
//           filter: 'blur(5px)',
//           autoAlpha: 0
//         }, {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           yPercent: 30,
//           duration: 0.5,
//           delay: 0.5,
//           ease: 'none',
//           onComplete: () => {
//             logoDone5 = true;
//             ShowText5();
//           }
//         });
//       },
//       onLeave: () => {
//         animated5.hideproduct();
//         gsap.set([
//           '#productText5',
//           '#productLogo5',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onLeaveBack: () => {
//         animated5.hideproduct();
//         gsap.set([
//           '#productText5',
//           '#productLogo5',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onEnterBack: () => {
//         animated5.playForwardAnimation();
//         animated5.showproduct();
//         gsap.set([
//           '#productText5',
//           '#productLogo5',
//         ], {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           // yPercent: 0,
//         });
//       }
//     });



//     let logoDone6 = false;
//     let forwardDone6 = false;

//     const ShowText6 = () => {
//       const trigger6 = ScrollTrigger.getById('product6Trigger');
//       if (logoDone6 && forwardDone6 && trigger6?.isActive) {
//         hideAllTexts();
//         gsap.fromTo("#productText6", {
//           yPercent: 30,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 0.5
//         });
//       }
//     };


//     ScrollTrigger.create({
//       id: 'product6Trigger',
//       trigger: "#Product6Container",
//       start: "660% top",
//       end: "730% 10%",
//       scrub: false,
//       scroller: "#smooth-wrapper",
//       // markers: true,
//       onEnter: () => {
//         hideAllProductVisuals();

//         animated5.playReverseAnimation();
//         animated5.hideproduct();

//         logoDone6 = false;
//         forwardDone6 = false;

//         const animated6 = this.animatedSequences.toArray()[5]; // تأكد إن ده هو السادس

//         animated6.playForwardAnimation().then(() => {
//           forwardDone6 = true;
//           ShowText6();
//         });

//         gsap.fromTo("#productLogo6", {
//           yPercent: 0,
//           filter: 'blur(5px)',
//           autoAlpha: 0
//         }, {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           yPercent: 30,
//           duration: 0.5,
//           delay: 0.5,
//           ease: 'none',
//           onComplete: () => {
//             logoDone6 = true;
//             ShowText6();
//           }
//         });
//       },
//       onLeave: () => {
//         animated6.hideproduct();
//         gsap.set([
//           '#productText6',
//           '#productLogo6',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onLeaveBack: () => {
//         animated6.hideproduct();
//         gsap.set([
//           '#productText6',
//           '#productLogo6',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onEnterBack: () => {
//         animated6.playForwardAnimation();
//         animated6.showproduct();
//         gsap.set([
//           '#productText6',
//           '#productLogo6',
//         ], {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           // yPercent: 0,
//         });
//       }
//     });


//     let logoDone7 = false;
//     let forwardDone7 = false;

//     const ShowText7 = () => {
//       const trigger7 = ScrollTrigger.getById('product7Trigger');
//       if (logoDone7 && forwardDone7 && trigger7?.isActive) {
//         hideAllTexts();
//         gsap.fromTo("#productText7", {
//           yPercent: 30,
//           autoAlpha: 0
//         }, {
//           yPercent: 20,
//           autoAlpha: 1,
//           duration: 0.5
//         });
//       }
//     };

//     ScrollTrigger.create({
//       id: 'product7Trigger',
//       trigger: "#Product7Container",
//       start: "735% top",
//       end: "805% 10%",
//       scrub: false,
//       scroller: "#smooth-wrapper",
//       // markers: true,
//       onEnter: () => {
//         hideAllProductVisuals();

//         const animated6 = this.animatedSequences.toArray()[5];
//         animated6.playReverseAnimation();
//         animated6.hideproduct();

//         logoDone7 = false;
//         forwardDone7 = false;

//         const animated7 = this.animatedSequences.toArray()[6]; // animated7

//         animated7.playForwardAnimation().then(() => {
//           forwardDone7 = true;
//           ShowText7();
//         });

//         gsap.fromTo("#productLogo7", {
//           yPercent: 0,
//           filter: 'blur(5px)',
//           autoAlpha: 0
//         }, {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           yPercent: 30,
//           duration: 0.5,
//           delay: 0.5,
//           ease: 'none',
//           onComplete: () => {
//             logoDone7 = true;
//             ShowText7();
//           }
//         });
//       },

//       onLeave: () => {
//         animated7.hideproduct();
//         gsap.set([
//           '#productText7',
//           '#productLogo7',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onLeaveBack: () => {
//         animated7.hideproduct();
//         gsap.set([
//           '#productText7',
//           '#productLogo7',
//         ], {
//           autoAlpha: 0,
//           yPercent: 0,
//         });
//       },
//       onEnterBack: () => {
//         animated7.playForwardAnimation();
//         animated7.showproduct();
//         gsap.set([
//           '#productText7',
//           '#productLogo7',
//         ], {
//           autoAlpha: 1,
//           filter: 'blur(0px)',
//           // yPercent: 0,
//         });
//       }
//     });




//     const hideAllProductVisuals = () => {
//       gsap.killTweensOf([
//         '#productText', '#productText2', '#productText3', '#productText4', '#productText5', '#productText6', '#productText7',
//         '#productLogo', '#productLogo2', '#productLogo3', '#productLogo4', '#productLogo5', '#productLogo6', '#productLogo7',
//       ]);

//       gsap.set([
//         '#productText', '#productText2', '#productText3', '#productText4', '#productText5', '#productText6', '#productText7',
//         '#productLogo', '#productLogo2', '#productLogo3', '#productLogo4', '#productLogo5', '#productLogo6', '#productLogo7',
//       ], {
//         autoAlpha: 0,
//         yPercent: 0,
//       });
//     };
//     const hideAllTexts = () => {
//       gsap.set([
//         '#productText', '#productText2', '#productText3', '#productText4', '#productText5', '#productText6', '#productText7'
//       ], {
//         autoAlpha: 0
//       });
//     };
//   }
// }

import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ReadButtonComponent } from '../../read-button/read-button.component';
import { DrowerButtonComponent } from '../../drower-button/drower-button.component';
import { AnimatedSequenceComponent } from '../../shared/animated-sequence/animated-sequence.component';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';

@Component({
  selector: 'app-section7',
  standalone: true,
  imports: [
    CommonModule,
    ReadButtonComponent,
    DrowerButtonComponent,
    AnimatedSequenceComponent,
    VideoBackgroundComponent
  ],
  templateUrl: './section7.component.html',
  styleUrl: './section7.component.scss'
})
export class Section7Component implements AfterViewInit {


  public section7Timeline!: GSAPTimeline;
  private completedBlocksCount = 0;
  ProductId = 0;
  show = 0;

  @ViewChild('ProductsTrigger', { static: true }) ProductsTrigger!: ElementRef;
  @ViewChild('section7') section7!: ElementRef;
  @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;

  public sections = [
    { bgUrl: './website materials/Divisions/divisions-01.jpg', text: 'Delivering complete telecom and IT solutions from design to support, empowering clients to stay ahead with optimized solutions.', logo: './website materials/logos/GT LOGOS All Divisions (2)-01.png' },
    { bgUrl: './website materials/Divisions/divisions-02.jpg', text: 'Your trusted partner in managing content and growing your digital presence.', logo: './website materials/logos/grand networks.png' },
    { bgUrl: './website materials/Divisions/divisions-03.jpg', text: 'Empowering businesses with tailored outsourcing solutions across IT, finance, HR, and more.', logo: './website materials/logos/GT LOGOS All Divisions (2)-03.png' },

    { bgUrl: './website materials/Divisions/divisions-04.jpg', text: 'Your growth partner in the digital space. We help brands connect, engage, and grow across digital platforms with measurable impact as we craft marketing solutions that deliver real results.', logo: './website materials/logos/GT LOGOS All Divisions (2)-04.png' },
    { bgUrl: './website materials/Divisions/divisions-05.jpg', text: 'Grand Entertainment is a specialized company in the field of visual and musical production, adhering to worldwide industry standards.', logo: './website materials/logos/GT LOGOS All Divisions (2)-05.png' },

    { bgUrl: './website materials/Divisions/divisions-06.jpg', text: 'Empowering businesses with innovative, scalable technology tailored to meet their unique goals and challenges.', logo: './website materials/logos/GT LOGOS All Divisions (2)-06.png' },
    { bgUrl: './website materials/Divisions/divisions-07.jpg', text: 'Grand Retail is a forward-thinking division of Grand Technology, focused on transforming the retail landscape through innovation and strategic growth.', logo: './website materials/logos/GT LOGOS All Divisions (2)-07.png' },

    { bgUrl: './website materials/Divisions/divisions-08.jpg', text: 'Bringing the best in mobile entertainment to telecom users worldwide.', logo: './website materials/logos/GT LOGOS All Divisions (2)-08.png' },
    { bgUrl: './website materials/Divisions/divisions-09.jpg', text: 'anything is possible with the proper dedication and planning.Our team is trained to help clients reach their ultimate goals and full potential.', logo: './website materials/logos/GT LOGOS All Divisions (2)-09.png' },
    { bgUrl: './website materials/Divisions/white-background-14532158163GC.jpg', text: '', logo: '' }
  ];
  currentImageUrl1: string = '/website materials/products images/funtasy last.png';

  currentImageUrl2: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
  currentImageUrl3: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
  currentImageUrl4: string = '/website materials/products images/Nested-Sequence.png';
  // currentImageUrl5: string = '/website materials/products images/ezgif-275d36edaea1f0.png';
  // currentImageUrl5: string = '/website materials/products images/spritesheet-sare3sar2-01.png';
  currentImageUrl5: string = '/website materials/products images/spritesheet-sare4.png';

  currentImageUrl6: string = '/website materials/products images/PLAYIT2-red.png';
  currentImageUrl7: string = '/website materials/products images/etmn-ss2-01.png';

  ngAfterViewInit(): void {
    const [animated1, animated2, animated3, animated4, animated5, animated6, animated7] = this.animatedSequences.toArray();
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    const finalTextScrollDuration = 1.5;

    // mm.add("(max-width: 1549px)", () => {
    this.section7Timeline = gsap.timeline({
      id: 'section7TL',
      scrollTrigger: {
        id: 'section7Trigger',
        trigger: '#section7',
        start: 'top top',
        end: '+=8450 bottom',
        scrub: true,
        pin: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper"
      }
    });

    ScrollTrigger.create({
      trigger: '.scroll-bg-product',
      start: '250% 50%',
      end: '1230% 20%',
      // markers: true,
      // onEnter: () => this.enableClickEvent(this.ProductId),
      // onLeave: () => this.disableClickEvent(this.ProductId),
      // onEnterBack: () => this.enableClickEvent(this.ProductId),
      // onLeaveBack: () => this.disableClickEvent(this.ProductId),
    });
    this.section7Timeline.fromTo("#whiteOverlay", {
      opacity: 1,
    }, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.out"
    });
    this.section7Timeline.fromTo(".svg-button-wrapper2", {
      yPercent: 500,
      filter: 'blur(10px)'
    }, {
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'none',
      duration: 1.5
    });

    this.section7Timeline.fromTo("#svgBorderRect2", {
      strokeDasharray: 500,
      strokeDashoffset: 500
    }, {
      strokeDashoffset: 250,
      ease: 'none',
      duration: 1.5
    }, '<');

    this.section7Timeline.fromTo("#CircleButton2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)'
    }, {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0)',
      ease: 'none',
      duration: 0.75
    }, '<+0.15');

    this.section7Timeline.fromTo("#svgBorderRect2", {
      strokeDashoffset: 250
    }, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 2
    }, '>');

    this.section7Timeline.fromTo("#section7Text1", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)'
    }, {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0)',
      ease: 'none',
      duration: 0.8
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
    this.section7Timeline.fromTo(".svg-button-wrapper2", {
      yPercent: 0
    }, {
      yPercent: -500,
      filter: 'blur(10px)',
      ease: 'none',
      duration: 0.3
    }, '>');

    this.section7Timeline.fromTo("#section7Text", {
      yPercent: 0
    }, {
      yPercent: -400,
      filter: 'blur(10px)',
      ease: 'none',
      duration: 1
    }, '<');

    // First Product animation
    this.section7Timeline.set('#logoText', { autoAlpha: 0 });
    this.section7Timeline.fromTo('.scroll-bg-product', {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      onStart: () => {
        this.show = 1;
        // this.ProductId = 1;
        // animated1?.playReverseAnimation()

      },
      onReverseComplete: () => {
        // this.show = 0;
      }
    }, '>-0.2');

    this.section7Timeline.fromTo('.scroll-bg-product-text', {
      yPercent: 0
    }, {
      yPercent: -153,
      onStart: () => { animated1?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo('#logoText', {
      autoAlpha: 0
    }, {
      autoAlpha: 1
    }, '<+0.3');

    this.section7Timeline.fromTo('#logoText', {
      filter: 'blur(10px)'
    }, {
      filter: 'blur(0px)'
    }, '<+0.01');

    this.section7Timeline.fromTo('.scroll-bg-product-text', {
      yPercent: -153,
      opacity: 1
    }, {
      yPercent: -350,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');

    // Product 2 animation
    this.section7Timeline.fromTo('.scroll-bg-product1', {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');

    this.section7Timeline.fromTo('.scroll-bg-product-text1', {
      yPercent: 0
    }, {
      yPercent: -180,
      onStart: () => { animated2?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo('#logoText1', {
      autoAlpha: 0
    }, {
      autoAlpha: 1
    }, '<+0.3');

    this.section7Timeline.fromTo('#logoText1', {
      filter: 'blur(10px)'
    }, {
      filter: 'blur(0px)'
    }, '<+0.01');

    this.section7Timeline.fromTo('.scroll-bg-product-text1', {
      yPercent: -180,
      opacity: 1
    }, {
      yPercent: -370,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');



    this.section7Timeline.fromTo('.scroll-bg-product2', {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo('.scroll-bg-product-text2', {
      yPercent: 0
    }, {
      yPercent: -180,
      onStart: () => { animated3?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo('#logoText2', {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo('#logoText2', {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo('.scroll-bg-product-text2', {
      yPercent: -180,
      opacity: 1
    }, {
      yPercent: -370,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');


    this.section7Timeline.fromTo(`.scroll-bg-product3`, {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo(`.scroll-bg-product-text3`, {
      yPercent: 0
    }, {
      yPercent: -205,
      onStart: () => { animated4?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo(`#logoText3`, {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo(`#logoText3`, {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo(`.scroll-bg-product-text3`, {
      yPercent: -205,
      opacity: 1
    }, {
      yPercent: -400,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');


    // });


    this.section7Timeline.fromTo(`.scroll-bg-product4`, {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo(`.scroll-bg-product-text4`, {
      yPercent: 0
    }, {
      yPercent: -195,
      onStart: () => {
        animated5?.playForwardAnimation()
        // gsap.set("#drawerdiv", { position: "absolute" })
      }
    }, '<');

    this.section7Timeline.fromTo(`#logoText4`, {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo(`#logoText4`, {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo(`.scroll-bg-product-text4`, {
      yPercent: -195,
      opacity: 1
    }, {
      yPercent: -400,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');



    this.section7Timeline.fromTo(`.scroll-bg-product5`, {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo(`.scroll-bg-product-text5`, {
      yPercent: 0
    }, {
      yPercent: -168,
      onStart: () => { animated6?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo(`#logoText5`, {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo(`#logoText5`, {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo(`.scroll-bg-product-text5`, {
      yPercent: -168,
      opacity: 1
    }, {
      yPercent: -400,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');











    this.section7Timeline.fromTo(`.scroll-bg-product6`, {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo(`.scroll-bg-product-text7`, {
      yPercent: 0
    }, {
      yPercent: -213,
      onStart: () => { animated7?.playForwardAnimationiTEM() }
    }, '<');

    this.section7Timeline.fromTo(`#logoText6`, {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo(`#logoText6`, {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo(`.scroll-bg-product-text7`, {
      yPercent: -213,
      opacity: 1
    }, {
      yPercent: -400,
      opacity: 0.2,
      duration: finalTextScrollDuration
    }, '>+0.8');

  }

  // private handleClick = (event: Event) => {
  //   // window.open('/play', '_blank');
  //   gsap.set("#readButton", { display: 'none' })
  //   this.show = 0
  //   this.disableClickEvent(this.ProductId)
  //   gsap.to("#drawerContainer", {
  //     xPercent: 0
  //   })
  //   console.log('opend');

  //   // this.show = 0;
  //   // this.disableClickEvent(this.ProductId);

  //   // // امنع سكرول الصفحة
  //   // document.body.style.overflow = 'hidden';

  //   // ScrollSmoother.get()?.paused(true);
  //   // // اعرض الدروير
  //   // gsap.to("#drawerContainer", {
  //   //   xPercent: -100
  //   // });

  // };
  // closeDrawer() {
  //   // فعل سكرول الصفحة
  //   // document.body.style.overflow = 'auto';
  //   // ScrollSmoother.get()?.paused(false);
  //   // اخفي الدروير
  //   gsap.set("#readButton", { display: 'block' })
  //   this.show = 1
  //   // this.enableClickEvent(this.ProductId),
  //   // gsap.to("#drawerContainer", {
  //   //   xPercent: 100
  //   // })
  //   console.log("clicked");

  // }
  // enableClickEvent(Id: number) {
  //   this.section7.nativeElement.addEventListener('click', this.handleClick);
  // }

  // disableClickEvent(Id: number) {
  //   this.section7.nativeElement.removeEventListener('click', this.handleClick);
  // }
  // @ViewChild('section7') section7!: ElementRef;
  // @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;

  // ProductId: number = -1; // no drawer open by default
  // show: number = 0;
  // public section7Timeline!: GSAPTimeline;

  // ngAfterViewInit(): void {
  //   gsap.registerPlugin(ScrollTrigger);

  //   // existing animations (your section7Timeline) go here
  // }

  openDrawer(productId: number) {
    this.ProductId = productId;
    // this.show = 0;

    // gsap.set("#readButton", { display: 'none' });

    gsap.to("#drawerContainer", {
      xPercent: -100,
      duration: 0.6,
      ease: "power2.out"
    });
    console.log("clicked");

  }

  closeDrawer() {
    this.show = 1;

    gsap.set("#readButton", { display: 'block' });

    gsap.to("#drawerContainer", {
      xPercent: 100,
      duration: 0.6,
      ease: "power2.in"
    });

    // اختيارياً: لو عايز تغلق تماماً وتخلي ProductId = -1 بعد ما يخلص drawer

  }
}







