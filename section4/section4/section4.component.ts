import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import { TextPlugin } from 'gsap/TextPlugin';
import { SharedService } from '../../../shared/sectionStatus';
import { Subscription } from 'rxjs';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { VideoBackgroundComponent } from '../../../shared/video-background/video-background.component';
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, TextPlugin);
@Component({
  selector: 'app-section4',
  imports: [VideoBackgroundComponent, CommonModule],
  templateUrl: './section4.component.html',
  styleUrl: './section4.component.scss'
})
export class Section4Component implements AfterViewInit {
  private sharedService: SharedService = inject(SharedService)
  private statusSub!: Subscription;
  fullText = 'More Than Tech';
  characters2: string[] = [];


  @ViewChildren('charSpan2') charSpans!: QueryList<ElementRef>;


  ngOnInit(): void {
    this.sharedService.doubleCheckVedioPlay = 1;
    this.characters2 = this.fullText.split('');
    gsap.set("#logoimage1", {
      yPercent: -4
    });
  }
  ngAfterViewInit(): void {
    gsap.set("#circle", {
      drawSVG: '100% 100%'
    });

    this.statusSub = this.sharedService.sectionStatus$.subscribe(status => {
      if (status['section3']) {
        gsap.fromTo('#section4', {
          opacity: 1,
          yPercent: 100
        }, {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '#section4',
            start: '20% 80%',
            end: '80% 20%',
            scrub: 0.5,
          },
          onComplete: () => {
            gsap.fromTo('#section4Text', {
              opacity: 0,
              yPercent: 700,
              filter: 'blur(20px)',
              visibility: 'hidden',
            }, {
              opacity: 1,
              duration: 1,
              visibility: 'visible',
              yPercent: 0,
              filter: 'blur(0px)',
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: '#section4Text',
                start: '0% 25%',
                end: '500% 0%',
                scrub: 0.7,
                // markers: true,
              }
            });
          }
        });

        // console.log(status['section3']);
        // console.log(status['section4']);
        // return;
      }
    });

    gsap.fromTo('#circle',
      {
        drawSVG: '100% 100%'
      },
      {
        drawSVG: '65% 100%',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#circle',
          start: '1100% 0%',
          end: '1600% 80%',
          scrub: 0.5,
          // markers: true,
        }, onComplete: () => {
          // this.sectionStatus.updateSectionStatus('section3', false);'
          // this.sectionStatus.updateSectionStatus('section3', false);
          // console.log(this.sectionStatus.sectionStatus.value);
        },
        onReverseComplete: () => {
          // this.sectionStatus.updateSectionStatus('section3', true);
        }
      });

    gsap.fromTo('#section4Text2', {
      opacity: 0,
      yPercent: 700,
      filter: 'blur(20px)',
      visibility: 'hidden',
    }, {
      opacity: 1,
      duration: 1,
      visibility: 'visible',
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#section4Text2',
        start: '10000% 0%',
        end: '15000% 80%',
        scrub: 0.7,
        // markers: true,
      }
    });

    gsap.fromTo('#circle',
      {
        drawSVG: '65% 100%'
      },
      {
        // duration: 2,
        drawSVG: '30% 100%',
        immediateRender: false,
        // ease: 'Bounce.easeOut',
        scrollTrigger: {
          trigger: '#section4Text2',
          start: '13000% 0%',
          end: '15000% 80%',
          scrub: 0.5,
          // markers: true,
        },
        // onComplete: () => {
        //   gsap.to('#section4Text', {
        //     opacity: 0,
        //     duration: 1,
        //     yPercent: -200,
        //     filter: 'blur(20px)',
        //     onComplete: () => {
        //       gsap.to('#section4Text2', {
        //         opacity: 0,
        //         duration: 1,
        //         yPercent: -700,
        //         filter: 'blur(20px)',
        //         onComplete: () => {
        //           gsap.fromTo('#circle',
        //             {
        //               drawSVG: '30% 100%'
        //             },
        //             {
        //               duration: 2,
        //               drawSVG: '0% 100%',
        //               stroke: "#f6a734",
        //               // scrollTrigger: {
        //               //   trigger: '#section4Text2',
        //               //   start: '13000% 0%',
        //               //   end: '15000% 80%',
        //               //   scrub: 0.5,
        //               //   markers: true,
        //               // },
        //             }
        //           );
        //         }
        //       });
        //     }
        //   });

        // },
        // onReverseComplete: () => {
        //   gsap.to('#section4Text', {
        //     opacity: 1,
        //     duration: 1,
        //     yPercent: 0,
        //     filter: 'blur(0px)',
        //     onComplete: () => {
        //       gsap.to('#section4Text2', {
        //         opacity: 1,
        //         duration: 2,
        //         yPercent: 700,
        //         filter: 'blur(0px)',
        //         ease: 'power2.inOut',
        //       });
        //     }
        //   });
        //   // gsap.to('#section4Text2', {
        //   //   opacity: 0,
        //   //   duration: 1,
        //   //   yPercent: 700,
        //   //   filter: 'blur(20px)',
        //   // });
        // }
      });
    gsap.fromTo('#section4Text', {
      opacity: 1,
      yPercent: 0,
      filter: 'blur(0px)',
    }, {
      opacity: 0,
      yPercent: -300,
      filter: 'blur(20px)',
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#section4Text',
        start: '13900% -50%',
        end: '15000% 10%',
        scrub: 0.5,
        // markers: true,
      },
    });
    gsap.fromTo('#section4Text2', {
      opacity: 1,
      yPercent: 0,
      filter: 'blur(0px)',
    }, {
      opacity: 0,
      yPercent: -300,
      filter: 'blur(20px)',
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#section4Text2',
        start: '13900% -70%',
        end: '15000% 10%',
        scrub: 0.5,
        // markers: true,
      },

    });
    gsap.fromTo('#circle',
      {
        drawSVG: '30% 100%'
      },
      {
        // duration: 2,
        drawSVG: '0% 100%',
        immediateRender: false,
        // ease: 'Bounce.easeOut',
        scrollTrigger: {
          trigger: '#section4Text2',
          start: '15010% -50%',
          end: '16000% 10%',
          scrub: 0.5,
          // markers: true,
        },
        /////////////////////////////////////////////////////////////////////////////////////
        // onStart: () => {
        //   gsap.set('#vediocontainer', { zIndex: 2, })
        //   // console.log(this.sectionStatus.doubleCheckVedioPlay);

        //   gsap.fromTo('#vediocontainer', {
        //     yPercent: 200
        //   }, {
        //     yPercent: 0,
        //     ease: 'power2.inOut',
        //     position: "realtive"
        //     // scrollTrigger: {
        //     //   trigger: '#vediocontainer',
        //     //   start: '20% 80%',
        //     //   end: '80% 20%',
        //     //   scrub: 0.5,
        //     // },
        //   });
        // },
        onReverseComplete: () => {
          // gsap.to('#section4', {
          //   backgroundColor: '#292725',
          // });
        },
        onComplete: () => {
          gsap.fromTo('#circle',
            { attr: { r: 230 } },
            {
              attr: { r: 260, cy: 243 },
              scrollTrigger: {
                trigger: '#section4Text2',
                start: '400% top',
                end: '1000% 10%',
                scrub: 0.5,
                // markers: true
              }, onComplete: () => {
                this.animateTextSequence()
                // this.sharedService.updateSectionStatus('section4', true);
              }
            },
          );
        }
      }
    );

    gsap.to("#svgBorderRect", {
      strokeDashoffset: 0,
      duration: 5,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#animatedButton",
        start: "17500 80%", // starts when top of button is at 80% viewport height
        end: "18600 100%",
        toggleActions: "play none none reverse",
        // markers: true
      }, onComplete: () => {
        this.sharedService.updateSectionStatus('section3', false);
        console.log(this.sharedService.sectionStatus.value);
      }, onReverseComplete: () => {
        console.log(this.sharedService.sectionStatus.value);
        this.sharedService.resetAll()
        console.log(this.sharedService.sectionStatus.value);
        // this.sectionStatus.updateSectionStatus('section4', false);
        // console.log(this.sectionStatus.sectionStatus.value);
      }
    });
    gsap.to("#CircleButton", {
      strokeDashoffset: 0,
      duration: 5,
      opacity: 1,
      ease: "power1.inOut",
      clipPath: "inset(0 0% 0 0)",
      scrollTrigger: {
        trigger: "#animatedButton",
        start: "17600 80%", // starts when top of button is at 80% viewport height
        end: "18600 100%",
        toggleActions: "play none none reverse",
        // markers: true
      }
      , onComplete: () => {

      }
      // , onReverseComplete: () => {
      //   this.sectionStatus.updateSectionStatus('section4', false);
      // }
    });

  }

  ngOnDestroy(): void {
    this.statusSub.unsubscribe(); // Avoid memory leaks
  }



  animateTextSequence() {
    // console.log(this.characters2);
    const elements2 = this.charSpans.map(span => span.nativeElement);
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: "#CircleText1",
        start: "600% 10%",
        end: "1500% end",
        // scrub: 0.5,
        scrub: true,
        // markers: true,
        // anticipatePin: 1,
        toggleActions: "play none none reverse",
      }
    });
    elements2.forEach((el2: HTMLElement, i: number) => {
      // console.log(el2);

      tl2.fromTo(
        el2,
        {
          opacity: 0,
          y: 100,
          scale: 0.1,
          transformPerspective: 1000,
          // willChange: 'transform, opacity',

        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "back.out(1.7)",
          duration: 1.5,
          transformPerspective: 1000,
          // stagger: 0.05,
          // force3D: true,
          onComplete: () => {
            gsap.set("#CircleText2", { opacity: 1 });
            document.fonts.ready.then(() => {
              const split = SplitText.create("#CircleText2", {
                type: "chars"
              });

              gsap.fromTo(split.chars, {
                opacity: 0
              }, {
                scrollTrigger: {
                  trigger: "#CircleText2",
                  start: "700% -30%",
                  end: "3000% 10%",
                  // markers: true,
                  scrub: 0.5,
                },
                opacity: 1,
                duration: 2,
                stagger: 0.15,
                ease: "back.out(1.7)",
                onComplete: () => {
                  // this.sectionStatus.updateSectionStatus('section3', false);
                  // console.log(this.sectionStatus.getCurrentStatus()['section4']);
                  // this.sectionStatus.updateSectionStatus('section4', true);
                  // console.log(this.sectionStatus.getCurrentStatus()['section4']);
                  // console.log(this.sectionStatus.sectionStatus.value);
                  // console.log();
                  // console.log(el2);
                }
              });
            });
            // gsap.fromTo("#CircleText2", {

            // }, {})
          }
        }, i * 0.15
      );
    });
  }


  // animateTextSequence() {
  //   const elements2 = this.charSpans.map(span => span.nativeElement);

  //   // ScrollTrigger for CircleText1
  //   const tl1 = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: "#CircleText1",
  //       start: "600% 10%",
  //       end: "1500% end",
  //       scrub: 0.5,
  //       // markers: true,
  //       onLeave: () => {
  //         // Trigger CircleText2 animation once CircleText1 ends (scroll reaches end)
  //         this.animateCircleText2();
  //       }
  //     }
  //   });

  //   elements2.forEach((el: HTMLElement, i: number) => {
  //     tl1.fromTo(
  //       el,
  //       {
  //         opacity: 0,
  //         y: 200,
  //         scale: 0.1,
  //         transformPerspective: 1000,
  //       },
  //       {
  //         opacity: 1,
  //         y: 0,
  //         scale: 1,
  //         ease: "back.out(1.7)",
  //         duration: 1,
  //         transformPerspective: 1000,
  //       },
  //       i * 0.15
  //     );
  //   });
  // }

  // animateCircleText2() {
  //   document.fonts.ready.then(() => {
  //     const split = SplitText.create("#CircleText2", {
  //       type: "chars"
  //     });

  //     gsap.set("#CircleText2", { opacity: 1 });

  //     gsap.fromTo(split.chars, {
  //       opacity: 0
  //     }, {
  //       opacity: 1,
  //       duration: 2,
  //       stagger: 0.15,
  //       ease: "back.out(1.7)",
  //     });
  //   });
  // }


}
