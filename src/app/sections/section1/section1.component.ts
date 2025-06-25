import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, ViewChild } from '@angular/core';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import { TextPlugin } from 'gsap/TextPlugin';
import { CommonModule } from '@angular/common';
import { RobotControlService } from '../../shared/robot-container/service/robot-control.service';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { AnimationControlService } from '../../shared/section-manager.service';
// import * as THREE from 'three';
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
// gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section1',
  imports: [CommonModule, VideoBackgroundComponent],
  templateUrl: './section1.component.html',
  styleUrl: './section1.component.scss'
})
export class Section1Component {
  fullText = 'Grand Technology';
  characters: string[] = [];
  private sectionId = 'section1';
  private ctx!: gsap.Context;
  constructor(private animationService: AnimationControlService) { }
  @ViewChildren('charSpan') charSpans!: QueryList<ElementRef>;
  @ViewChild('grandText', { static: false }) grandTextEl!: ElementRef;
  ngOnInit() {
    // Split string into array of characters, preserving spaces
    this.characters = this.fullText.split('')
    gsap.set("#Section1H2Text", { opacity: 0 });
    gsap.set(".hero-line h1", { opacity: 0 });
  }

  ngAfterViewInit(): void {
    requestAnimationFrame(() => {
      this.initAnimations();
    });
  }
  initAnimations() {
    this.ctx = gsap.context(() => {

      gsap.set("#section2", {
        opacity: 0,
        yPercent: -100, // عشان يكون فوق من الأول
      });

      const masterTL = gsap.timeline({
        scrollTrigger: {
          trigger: "#section12container",
          start: "top top",
          end: "+=90", // control how long the pin lasts
          // end: "+=200vh", // control how long the pin lasts
          invalidateOnRefresh: true,
          pin: true,
          scrub: true,
          // markers: true,
          // pinSpacing: false,
          scroller: "#smooth-wrapper",
          onLeave: () => {
            // نوقف الأنيميشنز بس من غير ما نمسح الـ pin والـ text animations
            const triggers = this.animationService['sectionTriggers'][this.sectionId] || [];
            triggers.forEach(trigger => {
              // نحافظ على الـ master timeline والـ text animations
              if (trigger !== masterTL.scrollTrigger &&
                trigger.vars.trigger !== "#Section1H2Text" &&
                trigger.vars.trigger !== "#section1") {
                trigger.disable();
              }
            });


            // const robotService = this.robotControlService;
// robotService.playAnimation();
// let t2 = gsap.to({}, {
//   duration: 1.5,
//   onUpdate: () => {
//     const progress = t2.progress(); 
//     robotService.moveToProgress(progress, [
//       new THREE.Vector3(-2, 0.5, 0),
//       new THREE.Vector3(3, 1, 0),

//       // new THREE.Vector3(2, -5, 0),
//       // new THREE.Vector3(5, -5, 5),
//     ]);
//   },
//   onStart: () => {
//     // robotService.playAnimation();
//   }
  
// });
          },
          onEnterBack: () => {
            // نعيد تشغيل الأنيميشنز
            const triggers = this.animationService['sectionTriggers'][this.sectionId] || [];
            triggers.forEach(trigger => {
              if (trigger !== masterTL.scrollTrigger &&
                trigger.vars.trigger !== "#Section1H2Text" &&
                trigger.vars.trigger !== "#section1") {
                trigger.enable();
              }
            });
          }
          // onEnter: () => {
          //   ctx.revert()
          // }
        }
      });

      // masterTL.to("#section2", {
      //   // yPercent: -100,
      //   opacity: 1,
      //   ease: 'none',
      //   duration: 0.01,
      //   onStart: () => {
      //     gsap.set("#section2", { zIndex: 2 });
      //   }, onReverseComplete: () => {
      //     gsap.set("#section2", { zIndex: 1, opacity: 0 });
      //   }


      // }, 0);

      gsap.registerPlugin(SplitText);

      document.fonts.ready.then(() => {
        gsap.set("#animatedText", { opacity: 1 });

        const split = SplitText.create("#animatedText", {
          type: "chars",
          mask: "lines"
        });

        const chars = split.chars;
        const lastChar = chars[chars.length - 1];
        const textWrapper = document.querySelector(".text-wrapper")!;

        // Step 1: Animate each char in from alternating Y and opacity 0
        const alternatingY = chars.map((_, i) => (i % 2 === 0 ? -150 : 150));

        gsap.from(chars, {
          duration: 0.6,
          y: (i) => alternatingY[i],
          opacity: 0,
          stagger: {
            from: "start",
            amount: 0.6
          },
          ease: "power3.out"
        });

        // Step 2: After 1s delay, return chars to place except last one
        gsap.delayedCall(1.2, () => {
          // Move all but last letter back to normal
          gsap.to(chars.slice(0, -1), {
            y: (i) => alternatingY[i],
            opacity: 0,
            duration: 0.6,
            ease: "power3.out"
          });

          // Move last letter to center of total width
          const wrapperRect = textWrapper.getBoundingClientRect();
          const charRect = lastChar.getBoundingClientRect();

          const centerX = wrapperRect.width / 2;
          const lastCharX = charRect.left - wrapperRect.left + charRect.width / 2;
          const shiftX = centerX - lastCharX;

          gsap.to(lastChar, {
            x: shiftX,
            duration: 0.8,
            position: "relative",
            // zIndex: 2,
            ease: "power2.out"
          });

          // Show dots and animate one by one  
          const dots = document.querySelectorAll(".dot");
          gsap.to(".dots", {
            opacity: 1, delay: 0.8, onComplete: () => {
              gsap.to('.indicator', {
                opacity: 1,
                duration: 0.5,
                delay: 1.5,
                ease: "power2.out",
              });
            }
          });

          const animateDotsLoop = ()=> {
            let repeatCount = 0;
            const tl = gsap.timeline({
              repeat: -1, repeatDelay: 0,
              onRepeat: () => {
                repeatCount++;
                if (repeatCount === 2) {
                  tl.pause(); // وقف اللوب
                  gsap.to("#section2", {
                    // yPercent: -100,
                    opacity: 1,
                    ease: 'none',
                    duration: 0.01,
                    onStart: () => {
                      gsap.set("#section2", { zIndex: 2 });
                    }, onReverseComplete: () => {
                      gsap.set("#section2", { zIndex: 1, opacity: 0 });
                    }
                  });

                  const curtainTL = gsap.timeline({
                    onComplete: () => {
                      this.animateTextSequence();

// const robotService = this.robotControlService;
// // robotService.playAnimation();
// let tl = gsap.to({}, {
//   duration: 1.5,
//   onStart:()=>{
//         // robotService.rotateRobotY(30);
//         // robotService.rotateRobotX(30);
//         // robotService.rotateRobotY(-90);
//         // robotService.rotateRobotZ(30);
//         // robotService.rotateRobotY(Math.PI); // يدور 180 درجة
//         // robotService.rotateRobotZ(Math.PI / 2); // يدور حول Z
//         // robotService.rotateRobotX(-Math.PI / 2); // يدور 90 درجة حول X ليبقى أفقي

//   },
//   onUpdate: () => {
//     const progress = tl.progress(); 
//     robotService.moveToProgress(progress, [
//       new THREE.Vector3(-7, 1, 0),
//       new THREE.Vector3(-2, 0.5, 0),
//       // new THREE.Vector3(2, -5, 0),
//       // new THREE.Vector3(5, -5, 5),
//     ]);
//   },
//   onComplete: () => {
//             // robotService.rotateRobotY(Math.PI / 4);
//         // // robotService.rotateRobotZ(0); // يدور حول Z
//         // robotService.rotateRobotX(-Math.PI / 2); // يدور 90 درجة حول X ليبقى أفقي
//     robotService.playAnimation();
  // }
// });
                    }
                  });

                  curtainTL.to(".curtain-left", {
                    x: "-100%",
                    duration: 0.8,
                    ease: "power2.inOut",
                  }, 0);

                  curtainTL.to(".curtain-right", {
                    x: "100%",
                    duration: 0.8,
                    ease: "power2.inOut",
                  }, 0);
                }
              }
            });


            tl.to(dots[0], { opacity: 1, duration: 0.25 })
              .to(dots[0], { opacity: 0, duration: 0.25 }, "+=0.1")
              .to(dots[1], { opacity: 1, duration: 0.25 })
              .to(dots[1], { opacity: 0, duration: 0.25 }, "+=0.1")
              .to(dots[2], { opacity: 1, duration: 0.25 })
              .to(dots[2], { opacity: 0, duration: 0.25 }, "+=0.1");
          }

          gsap.delayedCall(1.5, animateDotsLoop);
        });


      });
      // masterTL.to(".curtain-left", {
      //   x: "-100%",
      //   duration: 0.8,
      //   ease: "power2.inOut",
      // }, 0.01);

      // masterTL.to(".curtain-right", {
      //   x: "100%",
      //   duration: 0.8,
      //   ease: "power2.inOut",
      // }, 0.01);


      // this.animateTextSequence();


      // this.animationService.registerTimeline(this.sectionId, masterTL);

    })
  }

  animateTextSequence() {
    gsap.set(".hero-line h1", { opacity: 1 });
    gsap.set("#Section1H2Text", { opacity: 1 });
    // const elements = this.charSpans.map(span => span.nativeElement);
    // const tl = gsap.timeline({
    //   scrollTrigger: {
    //     trigger: "#section1",
    //     start: "-10% 10%",
    //     // end: "300% end",
    //     scroller: "#smooth-wrapper",
    //     markers: true,
    //     toggleActions: "play none none reverse",
    //     // scrub: true,
    //   }
    // });

    const elements = this.charSpans.map(span => span.nativeElement);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#section1",
    start: "-10% 10%",
    scroller: "#smooth-wrapper",
    // markers: true,
    toggleActions: "play none none reverse",
  }
});




    // elements.forEach((el: HTMLElement, i: number) => {
    //   tl.fromTo(
    //     el,
    //     {
    //       opacity: 0,
    //       y: 100,
    //       x: -50,
    //       // z: -1000,
    //       scale: 0.1,
    //       // rotationY: "90deg",
    //       transformPerspective: 1000
    //     },
    //     {
    //       opacity: 1,
    //       y: 0,
    //       x: 0,
    //       // z: 0,
    //       scale: 1,
    //       // rotationY: "0deg",
    //       duration: 0.5,
    //       ease: "elastic.in(1,0.3)",
    //       transformPerspective: 1000,
    //     }, (i * 0.15)
    //   );
    // });

    gsap.set(elements, {
      opacity: 0, 
      y: 80,
      scale: 0.6,
      letterSpacing: "0.5em", // تباعد الحروف
      transformPerspective: 1000,
    });
    
    // نحرك كل حرف بأنميشن يشبه After Effects
    elements.forEach((el: HTMLElement, i: number) => {
      tl.to(el, {
        opacity: 1,
        y: 0,
        scale: 1,
        letterSpacing: "0em",
        duration: 1.1,
        ease: "back.out(1.7)", // overshoot ناعم
        transformPerspective: 1000,
      }, i * 0.06); // Stagger متناسق
    });

    
    document.fonts.ready.then(() => {

      const split = SplitText.create("#Section1H2Text", {
        type: "chars"
      });

      tl.fromTo(split.chars, { opacity: 0 }, {
        opacity: 0.9,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.7)",
        // toggleActions: "play none none reverse",
      });
    });

    this.animationService.registerTimeline(this.sectionId, tl);
  }


  // ngOnDestroy(): void {
  //   this.animationService.clearAnimationsForSection(this.sectionId);
  //   this.ctx?.revert(); 
  //   console.log("section1 destroyed and animations cleared");
  // }
  ngOnDestroy(): void {
    // 1. أولاً: أوقف جميع الأنيميشنات والتايملاينز
    this.animationService.clearAnimationsForSection(this.sectionId);

    // 2. ثانياً: نظف الـ GSAP context بحذر
    if (this.ctx) {
      try {
        // استخدم revert() فقط إذا كان العنصر لا يزال موجوداً في DOM
        const container = document.getElementById('section12container');
        if (container && container.isConnected) {
          this.ctx.revert();
        }
      } catch (e) {
        console.warn('Error while reverting GSAP context:', e);
      }
    }

    console.log("section1 destroyed and animations cleared");
  }

}


  
// }

        // animatedText.innerHTML = animatedText.textContent
        //   .split("")
        //   .map((char) =>
        //     char === " " ? `<span class="d-inline-flex">&nbsp;</span>` : `<span class="d-inline-flex">${char}</span>`
        //   )
        //   .join("");
      
        // Select all spans for animation
        // const letters = animatedText.querySelectorAll("span");
      
        // Set initial styles for the letters
        // gsap.set(letters, {
        //   scale: 5, // Set an initial large scale
        //   opacity: 1, // Ensure letters are visible initially
        //   color: "#00e239", // Set initial color
        // });
      
        // Apply GSAP animation
        // gsap.fromTo(
        //   letters,
        //   {
        //     scale: 2, // Start larger
        //     opacity: 0, // Initial opacity
        //     color: "#00e239", // Start with green color
        //   },
        //   {
        //     scrollTrigger: {
        //       trigger: animatedText, // Trigger animation on this element
        //       start: "top 80%", // Start when the section is 80% in view
        //       end: "top 30%", // End when it reaches 30% of the viewport
        //       scrub: true, // Smoothly animate with scroll
        //     },
        //     scale: 1, // Shrink to normal size
        //     opacity: 1, // Keep fully visible
        //     color: "#fff", // Change to white
        //     stagger: 0.1, // Animate each letter one by one
        //     ease: "power2.out", // Smooth easing
        //     duration: 1.5, // Total duration of animation
        //   }
        // );

    // <section class="container-fluid vh-100 d-flex align-items-center justify-content-center position-relative effect-section" data-effect="scale-shrink-color">
    //       <button class="btn btn-light position-absolute top-0 end-0 m-3 copy-btn">Copy Code</button>
    //       <div class="row w-100">
    //         <div class="col-12 text-center">
    //           <h1 class="animated-text"><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">S</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">c</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">a</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">l</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">i</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">n</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">g</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">&nbsp;</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">G</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">r</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">a</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">d</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">i</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">e</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 1; transform: translate(0px, 0px);">n</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 0.9999; transform: translate3d(0px, 0px, 0px) scale(1.0001, 1.0001);">t</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(255, 255, 255); opacity: 0.9983; transform: translate3d(0px, 0px, 0px) scale(1.0017, 1.0017);">&nbsp;</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(253, 255, 254); opacity: 0.9937; transform: translate3d(0px, 0px, 0px) scale(1.0063, 1.0063);">T</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(251, 255, 252); opacity: 0.9841; transform: translate3d(0px, 0px, 0px) scale(1.0159, 1.0159);">e</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(247, 254, 249); opacity: 0.9677; transform: translate3d(0px, 0px, 0px) scale(1.0323, 1.0323);">x</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(240, 253, 244); opacity: 0.9429; transform: translate3d(0px, 0px, 0px) scale(1.0571, 1.0571);">t</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(232, 252, 237); opacity: 0.9079; transform: translate3d(0px, 0px, 0px) scale(1.0921, 1.0921);">&nbsp;</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(219, 251, 227); opacity: 0.8607; transform: translate3d(0px, 0px, 0px) scale(1.1393, 1.1393);">A</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(204, 249, 215); opacity: 0.7998; transform: translate3d(0px, 0px, 0px) scale(1.2002, 1.2002);">n</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(184, 247, 200); opacity: 0.7233; transform: translate3d(0px, 0px, 0px) scale(1.2767, 1.2767);">i</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(160, 244, 182); opacity: 0.6293; transform: translate3d(0px, 0px, 0px) scale(1.3707, 1.3707);">m</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(132, 241, 159); opacity: 0.5163; transform: translate3d(0px, 0px, 0px) scale(1.4837, 1.4837);">a</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(97, 237, 133); opacity: 0.3823; transform: translate3d(0px, 0px, 0px) scale(1.6177, 1.6177);">t</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(58, 233, 102); opacity: 0.2255; transform: translate3d(0px, 0px, 0px) scale(1.7745, 1.7745);">i</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(11, 227, 66); opacity: 0.0443; transform: translate3d(0px, 0px, 0px) scale(1.9557, 1.9557);">o</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(0, 226, 57); opacity: 0; transform: scale(2, 2);">n</span><span class="d-inline-flex" style="translate: none; rotate: none; scale: none; color: rgb(0, 226, 57); opacity: 0; transform: scale(2, 2);">!</span></h1>
    //         </div>
    //       </div>
    //     </section>