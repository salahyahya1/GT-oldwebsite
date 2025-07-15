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
  wholeShapeRotaionDeg: string = 'rotate-5';
  rotaiatxDeg: number = 0;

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

    this.textAnimations('#ourValuesText1');
    this.textAnimations('#ourValuesText2');
    this.textAnimations('#ourValuesText3');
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
