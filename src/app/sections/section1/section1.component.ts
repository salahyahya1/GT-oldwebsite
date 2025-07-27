import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, ViewChild, input } from '@angular/core';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import { TextPlugin } from 'gsap/TextPlugin';
import { CommonModule } from '@angular/common';
import { RobotControlService } from '../../shared/robot-container/service/robot-control.service';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { AnimationControlService } from '../../shared/section-manager.service';
import * as THREE from 'three';
import { AnimatedSequenceComponent } from '../../shared/animated-sequence/animated-sequence.component'
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
// gsap.registerPlugin(ScrollTrigger);
import { timer } from 'rxjs';
import { TriangleBgComponent } from './triangle-bg/triangle-bg.component';
import { MediaLoaderService } from '../../shared/services/media_loader.service';
@Component({
  selector: 'app-section1',
  imports: [CommonModule, VideoBackgroundComponent, AnimatedSequenceComponent, TriangleBgComponent],
  templateUrl: './section1.component.html',
  styleUrl: './section1.component.scss'
})
export class Section1Component {
  fullText = 'Grand Technology';
  characters: string[] = [];
  private sectionId = 'section1';
  private ctx!: gsap.Context;
  constructor(private animationService: AnimationControlService, private robotControlService: RobotControlService,   private mediaLoaderService: MediaLoaderService) { }
  @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;
  @ViewChildren('charSpan') charSpans!: QueryList<ElementRef>;
  @ViewChild('grandText', { static: false }) grandTextEl!: ElementRef;

  // @input mainLOGO
  HomeText: string[] = ['Innovating', // 0
    "Tomorrow", // 1
    "Today!", // 2 ------
    " ", // 3
    "This", // 4
    "is" // 5
  ]
  interator = 0;
  play!: number;
  ngOnInit() {
    // Split string into array of characters, preserving spaces
    this.characters = this.fullText.split('')
    gsap.set("#Section1H2Text", { opacity: 0 });
    gsap.set(".hero-line h1", { opacity: 0 });

  }

  ngAfterViewInit(): void {



    requestAnimationFrame(() => {
    this.checkWhenReady()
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


            //             const robotService = this.robotControlService;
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
        gsap.set("#text1, #text2, #text3, #text4, #text5", { visibility: "hidden", scale: 1 });

        gsap.to("#text1", {
          duration: 0.6,
          visibility: "visible",
          onComplete: () => {
            gsap.to("#text2", {
              duration: 0.4,
              visibility: "visible",
              onComplete: () => {
                gsap.set("#text1, #text2", { visibility: "hidden", scale: 1 });
                this.interator = 2
                gsap.to("#text3", {
                  scale: 1.5,
                  duration: 0.7,
                  visibility: "visible",
                  onStart: () => {
                    gsap.delayedCall(0.5, animateDotsLoop);
                  },
                  onComplete: () => {
                    gsap.set("#text3", { visibility: "hidden" });
                    // gsap.delayedCall(1.5, animateDotsLoop);
                    gsap.to("#text4", {
                      duration: 0.5,
                      scale: 2.5,
                      delay: 0.5,
                      visibility: "visible",
                      onComplete: () => {
                        gsap.to("#text5", {
                          duration: 0.5,
                          scale: 2.5,
                          visibility: "visible",
                          onComplete: () => {
                            this.play = 1
                          }
                        })
                      }
                    })
                  }
                })
              }
            })
          }
        })



        // gsap.set("#animatedText", { opacity: 1 });

        // const split = SplitText.create("#animatedText", {
        //   type: "chars",
        //   mask: "lines"
        // });

        // const chars = split.chars;
        // const lastChar = chars[chars.length - 1];
        // const textWrapper = document.querySelector(".text-wrapper")!;

        // // Step 1: Animate each char in from alternating Y and opacity 0
        // const alternatingY = chars.map((_, i) => (i % 2 === 0 ? -150 : 150));

        // gsap.from(chars, {
        //   duration: 0.6,
        //   y: (i) => alternatingY[i],
        //   opacity: 0,
        //   stagger: {
        //     from: "start",
        //     amount: 0.6
        //   },
        //   ease: "power3.out"
        // });

        // // Step 2: After 1s delay, return chars to place except last one
        // gsap.delayedCall(1.2, () => {
        //   // Move all but last letter back to normal
        //   gsap.to(chars.slice(0, -1), {
        //     y: (i) => alternatingY[i],
        //     opacity: 0,
        //     duration: 0.6,
        //     ease: "power3.out"
        //   });

        //   // Move last letter to center of total width
        //   const wrapperRect = textWrapper.getBoundingClientRect();
        //   const charRect = lastChar.getBoundingClientRect();

        //   const centerX = wrapperRect.width / 2;
        //   const lastCharX = charRect.left - wrapperRect.left + charRect.width / 2;
        //   const shiftX = centerX - lastCharX;

        //   gsap.to(lastChar, {
        //     x: shiftX,
        //     duration: 0.8,
        //     position: "relative",
        //     // zIndex: 2,
        //     ease: "power2.out"
        //   });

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

        const animateDotsLoop = () => {
          let repeatCount = 0;
          const tl = gsap.timeline({
            repeat: -1,
            repeatDelay: 0,
            onRepeat: () => {
              repeatCount++;
              if (repeatCount === 1) {
                tl.pause(); // وقف اللوب
                gsap.to("#section2", {
                  // yPercent: -100,
                  opacity: 1,
                  ease: 'none',
                  duration: 0.01,
                  onStart: () => {
                    gsap.set("#section2", { zIndex: 2 });
                    gsap.set("#robot_container", { y: '344px' })
                  }, onReverseComplete: () => {
                    gsap.set("#section2", { zIndex: 1, opacity: 0 });
                  }
                });

                const curtainTL = gsap.timeline({
                  onStart: () => {

                    // const [animated1] = this.animatedSequences.toArray();
                    // gsap.fromTo("#robot_container", {
                    //   y: '344px'
                    // }, {
                    //   y: '17px',
                    //   duration: 0.7,
                    //   onStart: () => {
                    //     //   setTimeout(() => {
                    //     //     // animated1.playForwardAnimation2(3);
                    //     //     animated1.playForwardAnimation2();
                    //     //   }, 2000);
                    //     gsap.delayedCall(2.6, () => {
                    //       animated1.playForwardAnimation2();
                    //     });
                    //     // timer(20).subscribe(() => {
                    //     //   animated1.playForwardAnimation2();
                    //     // })

                    //   }
                    // })
                  },
                  onComplete: () => {
                    this.animateTextSequence();
                    // const [animated1] = this.animatedSequences.toArray();
                    // animated1.playForwardAnimation2();
                    // animated1.hideproduct();
                    // animated1.playForwardAnimation();
                    // gsap.set("#robot_container", { backgroundColor: 'red' })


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
                    //   }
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

    // })
  }

  animateTextSequence() {
    gsap.set(".hero-line h1", { opacity: 1 });
    // gsap.set("#Section1H2Text", { opacity: 1 });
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

      // const split = SplitText.create("#Section1H2Text", {
      //   type: "chars"
      // });

      // tl.fromTo(split.chars, { opacity: 0 }, {
      //   opacity: 0.9,
      //   duration: 1,
      //   stagger: 0.15,
      //   ease: "back.out(1.7)",
      // });
    });

    this.animationService.registerTimeline(this.sectionId, tl);
  }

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

  checkWhenReady() {
    const check = () => {
      if (this.mediaLoaderService.loadend === true) {
        this.initAnimations();
      } else {
        requestAnimationFrame(check); // استمر في التشيك
      }
    };
  
    requestAnimationFrame(check); // ابدأ التشيك
  }

}