import { Component } from '@angular/core';
import { VideoBackgroundComponent } from '../../../../shared/video-background/video-background.component';
import SplitType from 'split-type';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-our-services',
  imports: [VideoBackgroundComponent],
  templateUrl: './our-services.component.html',
  styleUrl: './our-services.component.scss'
})
export class OurServicesComponent {
  gsapTimeLine!: GSAPTimeline;


  ngAfterViewInit(): void {
    this.initAnimations();
  }

  initAnimations() {
    this.gsapTimeLine = gsap.timeline({
      id: 'grandCare2TL',
      scrollTrigger: {
        id: 'grandCareTrigger2',
        trigger: '#grandCare2',
        start: 'top top',
        end: '+=4000',
        scrub: true,
        pin: true,
        pinType: 'transform',
      },
    });

    this.gsapTimeLine.from('h1', {
      yPercent: 500,
      filter: 'blur(5px)',
      duration: 5,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#text1', {
      margin: '0 0 0 -90%',
      duration: 5,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#text2', {
      margin: '0 0 0 -90%',
      duration: 5,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#text3', {
      margin: '0 0 0 -90%',
      duration: 5,
      ease: 'power2.out',
    });
  }
}
