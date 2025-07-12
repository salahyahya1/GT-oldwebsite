import { Component } from '@angular/core';
import { BackgroundVideoComponent } from '../../../../shared/background-video/background-video.component';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-our-values',
  imports: [BackgroundVideoComponent],
  templateUrl: './our-values.component.html',
  styleUrl: './our-values.component.scss'
})
export class OurValuesComponent {
  gsapTimeLine!: GSAPTimeline;

  ngAfterViewInit(): void {
    this.initAnimations();
  }

  initAnimations() {
    this.gsapTimeLine = gsap.timeline({
      id: 'ourValuesTL',
      scrollTrigger: {
        id: 'ourValuesTrigger2',
        trigger: '#ourValues',
        start: 'top top',
        end: '+=5000',
        scrub: true,
        pin: true,
        pinType: 'transform',
      },
    });

    this.gsapTimeLine.from('#ourValuesTitle', {
      yPercent: 500,
      filter: 'blur(5px)',
      duration: 1,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#ourValuesText1', {
      margin: '0 0 0 -80%',
      duration: 5,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#ourValuesText2', {
      margin: '0 0 0 -80%',
      duration: 5,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#ourValuesText3', {
      margin: '0 0 0 -80%',
      duration: 5,
      ease: 'power2.out',
    });
  }
}
