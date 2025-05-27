import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList } from '@angular/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import { TextPlugin } from 'gsap/TextPlugin';
import { CommonModule } from '@angular/common';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import { Section3Component } from '../section3/section3/section3.component';
import { Section4Component } from '../section4/section4/section4.component';
import { Section5Component } from '../section5/section5/section5.component';
import { SharedService } from '../../shared/sectionStatus';
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section1',
  imports: [CommonModule, VideoBackgroundComponent, Section3Component, Section4Component, Section5Component],
  templateUrl: './section1.component.html',
  styleUrl: './section1.component.scss'
})
export class Section1Component {
  fullText = 'Grand Technology';
  characters: string[] = [];

  @ViewChildren('charSpan') charSpans!: QueryList<ElementRef>;
  constructor(private sharedService: SharedService) { }
  ngOnInit() {
    // Split string into array of characters, preserving spaces
    this.characters = this.fullText.split('');

  }

  ngAfterViewInit(): void {

    gsap.set('#section4', {
      yPercent: 100,
    });
    gsap.set('#section4Text', {
      opacity: 0,
      yPercent: 0,
      visibility: 'hidden',
      filter: 'blur(20px)',
    });
    gsap.set('#section4Text2', {
      opacity: 0,
      yPercent: 0,
      visibility: 'hidden',
      filter: 'blur(20px)',
    });
    // gsap.set('#vediocontainer', {
    //   yPercent: 200,
    //   // visibility: 'hidden',
    // });
    gsap.set('#section5', {
      yPercent: 100,
    });
    // gsap.set('#section5Text1', { opacity: 0, color: 'red' })
    // gsap.set('#section5Text2', { opacity: 0, color: 'red' })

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
          zIndex: 5,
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
              ease: "power2.out"
            });
          }
        });

        function animateDotsLoop() {
          const tl = gsap.timeline({
            repeat: -1, repeatDelay: 0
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

    gsap.to(".curtain-left", {
      x: "-100%",
      duration: 1,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: "#section2",
        start: "10% top",
        end: "105% center",
        scrub: 0.5,
        // markers: true,
      },
      onStart: () => {
        gsap.set("#section1", { opacity: 0 });
        gsap.set("#section2", { visibility: "visible", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
      },
      onReverseComplete: () => {
        gsap.set("#section2", { visibility: "hidden", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
        gsap.set("#section1", { opacity: 1 });
        // gsap.to("#logoimage1", { y: "-100%", visibility: "hidden" });
      },
      // onComplete: () => {
      //   gsap.to("#logoimage1", {
      //     y: "0%",
      //     duration: 0.8,
      //     visibility: "visible",
      //     ease: "power2.inOut"
      //   });
      // },
    });

    gsap.to(".curtain-right", {
      x: "100%",
      duration: 3,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: "#section2",
        start: "10% top",
        end: "105% center",
        scrub: 0.5,
        // markers: true,
      }
    });

    gsap.fromTo("#logoimage1", {
      y: "-25%",
      visibility: "visible",
    }, {
      y: "0%",
      scrollTrigger: {
        trigger: "#section2",
        start: "85% 40%",
        end: "170% 80%",
        scrub: true,
        // markers: true,
      },
      visibility: "visible",
      duration: 0.8,
      ease: "power2.inOut",
    });

    this.animateTextSequence();

    gsap.set("#Section1H2Text", { opacity: 1 });
    document.fonts.ready.then(() => {

      const split = SplitText.create("#Section1H2Text", {
        type: "chars"
      });

      gsap.fromTo(split.chars, {
        opacity: 0
      }, {
        scrollTrigger: {
          trigger: "#Section1H2Text",
          start: "150% -30%",
          end: "600% 10%",
          // markers: true,
          scrub: true,
        },
        opacity: 1,
        duration: 2,
        stagger: 0.15,
        ease: "back.out(1.7)",
        onComplete: () => {
          // gsap.set("#section1", { height: "100vh", visibility: "visible", position: "static", top: 0, left: 0, right: 0, bottom: 0 });
          // gsap.set("#section2", { height: "100vh", visibility: "visible", position: "static", top: 0, left: 0, right: 0, bottom: 0 });
          // gsap.set("#section3", { height: "100vh", visibility: "visible", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
        }, onReverseComplete: () => {
          // gsap.set("#section1", { height: "100vh", visibility: "visible", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
          // gsap.set("#section2", { height: "100vh", visibility: "visible", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
        }, onStart: () => {
          // gsap.set("#section1", { height: "100vh", visibility: "visible", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
        }
      });
    });

  }
  animateTextSequence() {
    const elements = this.charSpans.map(span => span.nativeElement);
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-line",
        start: "300% 10%",
        end: "590% end",
        scrub: true,
        // markers: true,
        toggleActions: "play none none reverse",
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
          duration: 1.5,
          ease: "back.out(1.7)",
          transformPerspective: 1000,
          // onComplete: () => {

          //   // document.fonts.ready.then(() => {


          //   // });

          //   document.fonts.ready.then(() => {
          //     gsap.set("#Section1H2Text", { opacity: 1 });

          //     let split = SplitText.create("#Section1H2Text", {
          //       type: "chars",
          //     });

          //     gsap.from(split.chars, {
          //       scrollTrigger: {
          //         trigger: "#Section1H2Text",
          //         start: "200% center",
          //         end: "300% end",
          //         toggleActions: "play none none reverse", // optional
          //         markers: true,
          //       },
          //       opacity: 0,
          //       duration: 2,
          //       ease: "sine.out",
          //       stagger: 0.1,
          //     });
          //   });
          // }
        }, i * 0.15
      );
    });
  }
}