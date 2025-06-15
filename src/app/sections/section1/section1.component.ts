import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, ViewChild } from '@angular/core';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import { TextPlugin } from 'gsap/TextPlugin';
import { CommonModule } from '@angular/common';

import ScrollSmoother from 'gsap/ScrollSmoother';
import { AnimationControlService } from '../../shared/section-manager.service';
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
          end: "+=2400", // control how long the pin lasts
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

          function animateDotsLoop() {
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
                  })

                  // شغّل الستارة
                  gsap.to(".curtain-left", {
                    x: "-100%",
                    duration: 0.8,
                    ease: "power2.inOut",
                  });

                  gsap.to(".curtain-right", {
                    x: "100%",
                    duration: 0.8,
                    ease: "power2.inOut",
                  });

                  // this.animateTextSequence();
                  // this.animationService.registerTimeline(this.sectionId, masterTL);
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


      this.animateTextSequence();


      this.animationService.registerTimeline(this.sectionId, masterTL);

    })
  }

  animateTextSequence() {
    gsap.set("#Section1H2Text", { opacity: 1 });
    const elements = this.charSpans.map(span => span.nativeElement);
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#section1",
        start: "150% 10%",
        end: "300% end",
        scroller: "#smooth-wrapper",
        // markers: true,
        // toggleActions: "play none none reverse",
        scrub: true,
      }
    });




    elements.forEach((el: HTMLElement, i: number) => {
      tl.fromTo(
        el,
        {
          opacity: 0,
          y: 100,
          x: -50,
          z: -1000,
          scale: 0.1,
          rotationY: "90deg",
          transformPerspective: 1000
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          z: 0,
          scale: 1,
          rotationY: "0deg",
          duration: 0.5,
          ease: "back.out(1.7)",
          transformPerspective: 1000,
        }, (i * 0.15) + "<"
      );
    });

    document.fonts.ready.then(() => {

      const split = SplitText.create("#Section1H2Text", {
        type: "chars"
      });

      tl.fromTo(split.chars, { opacity: 0 }, {
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.7)",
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
