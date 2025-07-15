import { Component } from '@angular/core';
import { VideoBackgroundComponent } from '../../../../shared/video-background/video-background.component';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { BackgroundVideoComponent } from '../../../../shared/background-video/background-video.component';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-our-services',
  imports: [BackgroundVideoComponent],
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
        end: '+=6000',
        scrub: true,
        pin: true,
        pinType: 'transform',
      },
    });

    this.gsapTimeLine.from('h1', {
      yPercent: 500,
      filter: 'blur(5px)',
      duration: 2,
      ease: 'power2.out',
    });

    this.textAnimations('#text1', 400, 150, 0);
    this.textAnimations('#text2', 400, 150, 0);
    this.textAnimations('#text3', 400, 150, 0);
  }

  textAnimations(textSelector: string = '', s: number = 500, m: number = 100, e: number = -150, duration: number = 2) {
    gsap.set(textSelector, { xPercent: s })
    this.gsapTimeLine.fromTo(textSelector, {
      filter: 'blur(5px)',
      xPercent: s,
    }, {
      filter: 'blur(0)',
      xPercent: m,
      duration: duration,
    }, '>');
    this.gsapTimeLine.fromTo(textSelector, {
      filter: 'blur(0)',
      xPercent: m,
    }, {
      filter: 'blur(5px)',
      xPercent: e,
      duration: duration
    }, '>0.7');
  }
}
