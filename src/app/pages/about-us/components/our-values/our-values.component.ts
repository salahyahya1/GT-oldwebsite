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

    gsap.set('#ourValuesText1', { xPercent: 400 })
    this.gsapTimeLine.fromTo('#ourValuesText1', {
      filter: 'blur(5px)',
      xPercent: 400,
    }, {
      filter: 'blur(0)',
      xPercent: 100,
      duration: 2, onStart: () => {
        this.wholeShapeRotaionDeg = 'rotate-0'
        this.rotaiatxDeg = -Math.PI / 2
      }, onReverseComplete: () => {
        this.rotaiatxDeg = 0

      }
    }, '>');
    this.gsapTimeLine.fromTo('#ourValuesText1', {
      filter: 'blur(0)',
      xPercent: 100,
    }, {
      filter: 'blur(5px)',
      xPercent: -120,
      duration: 2
    }, '>0.7');


    gsap.set('#ourValuesText2', { xPercent: 400 })
    this.gsapTimeLine.fromTo('#ourValuesText2', {
      filter: 'blur(5px)',
      xPercent: 400,
    }, {
      filter: 'blur(0)',
      xPercent: 100,
      duration: 2, onStart: () => {
        this.wholeShapeRotaionDeg = 'rotate-0'
        this.rotaiatxDeg = -Math.PI / 2
      }, onReverseComplete: () => {
        this.rotaiatxDeg = 0

      }
    }, '>');
    this.gsapTimeLine.fromTo('#ourValuesText2', {
      filter: 'blur(0)',
      xPercent: 100,
    }, {
      filter: 'blur(5px)',
      xPercent: -120,
      duration: 2
    }, '>0.7');

    gsap.set('#ourValuesText3', { xPercent: 400 })
    this.gsapTimeLine.fromTo('#ourValuesText3', {
      filter: 'blur(5px)',
      xPercent: 400,
    }, {
      filter: 'blur(0)',
      xPercent: 100,
      duration: 2, onStart: () => {
        this.wholeShapeRotaionDeg = 'rotate-0'
        this.rotaiatxDeg = -Math.PI / 2
      }, onReverseComplete: () => {
        this.rotaiatxDeg = 0

      }
    }, '>');
    this.gsapTimeLine.fromTo('#ourValuesText3', {
      filter: 'blur(0)',
      xPercent: 100,
    }, {
      filter: 'blur(5px)',
      xPercent: -120,
      duration: 2
    }, '>0.7');
  }
}
