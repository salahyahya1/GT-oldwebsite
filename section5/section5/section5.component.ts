import { AfterViewInit, Component } from '@angular/core';
import { SharedService } from '../../../shared/sectionStatus';
import { Subscription } from 'rxjs';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-section5',
  imports: [],
  templateUrl: './section5.component.html',
  styleUrl: './section5.component.scss'
})
export class Section5Component implements AfterViewInit {
  constructor(private sectionStatus: SharedService) { }
  private statusSub!: Subscription;

  ngAfterViewInit(): void {
    this.statusSub = this.sectionStatus.sectionStatus$.subscribe(status => {
      // console.log(status['section4']);
      // console.log(this.sectionStatus.getCurrentStatus()['section4']);
      if (status['section4']) {
        gsap.fromTo('#section5', {
          opacity: 1,
          yPercent: 100
        }, {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '#section5',
            start: '0% 90%',
            end: '80% 20%',
            scrub: 0.5,
            // markers: true
          }, onComplete: () => {
            this.sectionStatus.updateSectionStatus('section4', false);
          }, onReverseComplete: () => {
            this.sectionStatus.updateSectionStatus('section4', true);
          }
          // onComplete: () => {
          //   //   gsap.fromTo('#section5Text', {
          //   //     opacity: 0,
          //   //     yPercent: 700,
          //   //     filter: 'blur(20px)',
          //   //     visibility: 'hidden',
          //   //   }, {
          //   //     opacity: 1,
          //   //     duration: 1,
          //   //     visibility: 'visible',
          //   //     yPercent: 0,
          //   //     filter: 'blur(0px)',
          //   //     ease: 'power2.inOut',
          //   //     scrollTrigger: {
          //   //       trigger: '#section5Text',
          //   //       start: '0% 25%',
          //   //       end: '500% 0%',
          //   //       scrub: 0.7,
          //   //       // markers: true,
          //   //     },
          //   //     onComplete: () => {

          //   //     },
          //   //     onReverseComplete: () => {

          //   //     }
          //   //   });
          // }
        });
      }
    });
    // gsap.set("section5Text1", { opacity: 0 })
    gsap.set("section5Text2", { opacity: 0 })
    gsap.fromTo('#section5Text1', {
      opacity: 0,
      // yPercent: 1004
      filter: 'blur(20px)',
      clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)',
    }, {
      // yPercent: 1,
      filter: 'blur(0px)',
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      opacity: 1,
      duration: 1,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#section5',
        start: '3010% 80%',
        end: '3150% 20%',
        scrub: 0.5,
        // markers: true
      },
    });
    // gsap.fromTo('#section5Text2', {
    //   opacity: 1,
    //   yPercent: 100
    // }, {
    //   yPercent: 0,
    //   opacity: 1,
    //   duration: 1,
    //   ease: 'power2.inOut',
    //   scrollTrigger: {
    //     trigger: '#section5',
    //     start: '3000% 90%',
    //     end: '3080% 20%',
    //     scrub: 0.5,
    //     // markers: true
    //   }
    // });
  }
}
