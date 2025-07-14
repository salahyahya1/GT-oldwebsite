import { Component } from '@angular/core';
import { BackgroundVideoComponent } from '../../../../shared/background-video/background-video.component';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-grand-technology',
  imports: [BackgroundVideoComponent],
  templateUrl: './grand-technology.component.html',
  styleUrl: './grand-technology.component.scss'
})
export class GrandTechnologyComponent {
  gsapTimeLine!: GSAPTimeline;

  ngAfterViewInit(): void {
    this.initAnimations();
  }

  initAnimations() {
    this.gsapTimeLine = gsap.timeline({
      id: 'grandTechTL',
      scrollTrigger: {
        id: 'grandTechTrigger',
        trigger: '#grandTech',
        start: 'top top',
        end: '+=3000',
        scrub: true,
        pin: true,
        pinType: 'transform',
      },
    });

    this.gsapTimeLine.from('#grandTechTitle', {
      yPercent: 300,
      filter: 'blur(10px)',
      duration: 1,
      opacity: 0,
      ease: 'power2.out',
    });

    this.gsapTimeLine.from('#grandTechImage', {
      yPercent: 50,
      filter: 'blur(10px)',
      opacity: 0,
      duration: 2,
      ease: 'power2.out',
    });

    this.gsapTimeLine.from('#grandTechParagraph', {
      yPercent: 80,
      filter: 'blur(5px)',
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    });

    this.gsapTimeLine.from('#grandTechParagraph2', {
      yPercent: 80,
      filter: 'blur(5px)',
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    });

  }
}
