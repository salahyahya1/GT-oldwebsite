import { Component } from '@angular/core';
import { VideoBackgroundComponent } from '../../../../shared/video-background/video-background.component';
import SplitType from 'split-type';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-about-grand-care',
  imports: [VideoBackgroundComponent],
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
        start: 'top top',
        end: '+=1500',
        scrub: true,
        pin: true,
        pinType: 'transform',
      },
    });

    this.gsapTimeLine.fromTo(
      '#image',
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 3, ease: 'power2.out' }
    );

    const split = new SplitType('#text', { types: 'words' });
    console.log(split);

    this.gsapTimeLine.from(split.words, {
      opacity: 0,
      stagger: 0.05,
      duration: 5,
      ease: 'power2.out',
    }, "-=0.5");
  }
}
