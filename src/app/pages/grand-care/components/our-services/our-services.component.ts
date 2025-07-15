import { Component, HostListener } from '@angular/core';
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
  start: number = 400;
  mide: number = 150;
  end: number = -100;
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    if (window.innerWidth > 1199) {
      this.start = 400;
      this.mide = 150;
      this.end = -50;
    } else if (window.innerWidth <= 1199 && window.innerWidth > 991) {
      this.start = 400;
      this.mide = 100;
      this.end = -50;
    } else if (window.innerWidth <= 991 && window.innerWidth > 768) {
      this.start = 400;
      this.mide = 110;
      this.end = -50;
    } else if (window.innerWidth <= 768) {
      this.start = 500;
      this.mide = 90;
      this.end = -100;
    }
  }

  constructor() {
    if (window.innerWidth > 1199) {
      this.start = 400;
      this.mide = 150;
      this.end = -50;
    } else if (window.innerWidth <= 1199 && window.innerWidth > 991) {
      this.start = 400;
      this.mide = 100;
      this.end = -50;
    } else if (window.innerWidth <= 991 && window.innerWidth > 768) {
      this.start = 400;
      this.mide = 110;
      this.end = -50;
    } else if (window.innerWidth <= 768) {
      this.start = 500;
      this.mide = 90;
      this.end = -100;
    }
  }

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

    this.textAnimations('#text1', this.start, this.mide, this.end);
    this.textAnimations('#text2', this.start, this.mide, this.end);
    this.textAnimations('#text3', this.start, this.mide, this.end);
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
