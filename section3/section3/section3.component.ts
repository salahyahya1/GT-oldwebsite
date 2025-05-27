import { Component, AfterViewInit } from '@angular/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SharedService } from '../../../shared/sectionStatus';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section3',
  imports: [],
  templateUrl: './section3.component.html',
  styleUrl: './section3.component.scss'
})
export class Section3Component implements AfterViewInit {
  constructor(private sharedService: SharedService) { }
  ngAfterViewInit(): void {
    gsap.set('#section3Text', {
      opacity: 0,
      yPercent: 350,
      filter: 'blur(20px)',
    });
    gsap.set('#section3', {
      yPercent: 100
    });
    gsap.fromTo('#section3', {
      opacity: 1,
      yPercent: 100
    }, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#section3',
        start: '100% 28%',
        end: '300% center',
        scrub: true,
        // markers: true

      },
      onComplete: () => {
        gsap.to('#section3Text', {
          opacity: 1,
          duration: 1,
          yPercent: 0,
          filter: 'blur(0px)',
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '#section3',
            start: '10% 25%',
            end: '100% center',
            scrub: 0.7,
            // markers: true,
          },
          onComplete: () => {
            this.sharedService.updateSectionStatus('section3', true);
            console.log(this.sharedService.sectionStatus.value);
            // gsap.set("#section2", { visibility: "hidden", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
            // gsap.set("#section3", { visibility: "visible", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
            // this.sectionStatus.updateSectionStatus('section4', false);
            // console.log(this.sectionStatus.getCurrentStatus()['section3']);
          },
          onReverseComplete: () => {
            // gsap.set("#section3", { visibility: "hidden", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });
            // gsap.set("#section2", { visibility: "visible", position: "fixed", top: 0, left: 0, right: 0, bottom: 0 });

            // this.sectionStatus.resetAll()
            gsap.set('#section3Text', {
              opacity: 0,
              yPercent: 350,
              filter: 'blur(20px)',
            });
          }
        });
      }
    });
  }
}
