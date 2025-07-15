import { Component } from '@angular/core';
import SplitType from 'split-type';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { BackgroundVideoComponent } from '../../../../shared/background-video/background-video.component';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-about-grand-care',
  imports: [BackgroundVideoComponent],
  templateUrl: './about-grand-care.component.html',
  styleUrl: './about-grand-care.component.scss'
})
export class AboutGrandCareComponent {

  gsapTimeLine!: GSAPTimeline;


  ngAfterViewInit(): void {
    this.initAnimations();
  }

  initAnimations() {
    this.gsapTimeLine = gsap.timeline({
      id: 'grandCareTL',
      scrollTrigger: {
        id: 'grandCareTrigger',
        trigger: '#grandCare',
        start: '-1% top',
        end: '+=100',
        // scrub: true,
        // pin: true,
        pinType: 'transform',
      },
    });

    this.gsapTimeLine.fromTo(
      '#image',
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 2, ease: 'power2.out' }
    );

    const split = new SplitType('#text', { types: 'words' });

    this.gsapTimeLine.from(split.words, {
      opacity: 0,
      stagger: 0.05,
      duration: 4,
      ease: 'power2.out',
    }, "-=0.5");
  }
}
