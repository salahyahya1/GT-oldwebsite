import { AfterViewInit, Component } from '@angular/core';
import { CubeComponent } from '../cube-comp/cube/cube.component'
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { CubeDynamicComponent } from '../../cubedynamic/cubedynamic.component';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-care-srvesis',
  imports: [
    CubeComponent,
    // CubeDynamicComponent
  ],
  templateUrl: './care-srvesis.component.html',
  styleUrl: './care-srvesis.component.scss'
})
export class CareSrvesisComponent implements AfterViewInit {

  /////

  // images = [
  //   './website materials/pranch/Grand Care/Care 1.jpg',
  //   './website materials/pranch/Grand Care/Care 2.jpg',
  //   './website materials/pranch/Grand Care/Care 3.jpg',
  //   './website materials/pranch/Grand Care/Care 4.jpg',
  //   './website materials/pranch/Grand Care/Care 5.jpg',
  //   './website materials/pranch/Grand Care/Care 6.jpg',
  //   './website materials/pranch/Grand VAS/VAS 1.jpg',
  //   './website materials/pranch/Grand VAS/VAS 2.jpg',
  //   './website materials/pranch/Grand VAS/VAS 3.jpg',
  //   './website materials/pranch/Grand VAS/VAS 4.jpg',
  //   './website materials/pranch/Grand VAS/VAS 5.jpg',
  //   './website materials/pranch/Grand VAS/VAS 6.jpg',

  // ];

  // progressValue = 0; // من 0 إلى 1، حدثها باستخدام gsap

  /////
  public CareSrves!: GSAPTimeline;
  rotaiatyDeg: number = 0
  rotaiatxDeg: number = 0
  rotaiatzDeg: number = 0
  // wholeShapeRotaionDeg: string = 'rotate-5'
  wholeShapeRotaionDeg: string = ''
  ngAfterViewInit(): void {
    this.CareSrves = gsap.timeline({
      id: 'CareSrvesTL',
      scrollTrigger: {
        id: 'CareSrvesTrigger',
        trigger: '#CareSrves',
        start: 'top top',
        end: '+=7000 bottom',
        // end: () => `+=${this.CareSrves.duration() * 1000}`,
        scrub: true,
        pin: true,
        // markers: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper",
        // onUpdate: (self) => {
        //   this.progressValue = self.progress;
        // }
      }
    });

    const buttonDuration = 1.5;
    const borderStartDuration = buttonDuration; // هيكمل لاحقًا
    const circleStartOffset = 0.15; // بعد 0.3 من بداية الأوائل
    const circleDuration = 0.75; // أقل من buttonDuration

    this.CareSrves.fromTo(".svg-button-wrapper", {
      yPercent: 500,
      filter: 'blur(10px)',
    }, {
      yPercent: 200,
      filter: 'blur(0px)',
      ease: 'none',
      duration: buttonDuration
    });


    this.CareSrves.fromTo("#svgBorderRect", {
      strokeDasharray: 500,
      strokeDashoffset: 500,
    }, {
      strokeDashoffset: 250,
      ease: 'none',
      duration: buttonDuration
    }, `<`);

    this.CareSrves.fromTo("#CircleButton", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: circleDuration
    }, `<+${circleStartOffset}`);

    this.CareSrves.fromTo("#svgBorderRect", {
      strokeDashoffset: 250,
    }, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 2
    }, '>');
    this.CareSrves.fromTo(".svg-button-wrapper", {
      yPercent: 200,
    }, {
      yPercent: -150,
      ease: 'none',
      duration: buttonDuration
    }, '>');
    gsap.set('#CareSrvesText1', { opacity: 0 })
    this.CareSrves.fromTo('#CareSrvesText1', {
      yPercent: 0,
      autoAlpha: 0,
      filter: 'blur(10px)',
    }, {
      filter: 'blur(0px)',
      yPercent: -573,
      autoAlpha: 1,
      duration: 1.5
    }, '<+0.1');
    this.CareSrves.fromTo('#CareSrvesText1', {
      xPercent: 0,
    }, {
      xPercent: -120,
      duration: 2
    }, '>');
    gsap.set('#cubeContainer', { xPercent: 300 })
    this.CareSrves.fromTo('#cubeContainer', {
      xPercent: 300,
    }, {
      xPercent: 0,
      duration: 2
    }, '<-0.1');
    this.CareSrves.fromTo('#CareSrvesText1', {
      xPercent: -120,
    }, {
      xPercent: -300,
      duration: 2, onComplete: () => {
        // this.wholeShapeRotaionDeg = 'rotate-0'
        // this.rotaiatyDeg = -Math.PI / 2
        // this.wholeShapeRotaionDeg = '-rotate-5'
      }, onReverseComplete: () => {
        // this.wholeShapeRotaionDeg = 'rotate-5'
        // this.rotaiatyDeg = 0

      }
    }, '>0.7');
    this.CareSrves.to(this, {
      rotaiatyDeg: -Math.PI / 2,
      duration: 2,
      ease: "none"
    }, '<');
    gsap.set('#CareSrvesText2', { xPercent: 300 })
    this.CareSrves.fromTo('#CareSrvesText2', {
      xPercent: 300,
    }, {
      xPercent: -120,
      duration: 2
    }, '>');
    gsap.set('#CareSrvesText2', { xPercent: 300 })
    this.CareSrves.fromTo('#CareSrvesText2', {
      xPercent: -120,
    }, {
      xPercent: -300,
      duration: 2
    }, '>0.7');

    gsap.set('#CareSrvesText3', { xPercent: 300 })
    this.CareSrves.fromTo('#CareSrvesText3', {
      xPercent: 300,
    }, {
      xPercent: -120,
      duration: 2, onStart: () => {
        // this.wholeShapeRotaionDeg = 'rotate-0'
        // this.rotaiatxDeg = -Math.PI / 2
        // this.wholeShapeRotaionDeg = '-rotate-5'
      }, onReverseComplete: () => {
        // this.wholeShapeRotaionDeg = 'rotate-5'
        // this.rotaiatxDeg = 0

      }
    }, '>');
    this.CareSrves.fromTo(this, {
      // rotaiatxDeg: Math.PI / 2,
      rotaiatyDeg: -Math.PI / 2,
    }, {
      // rotaiatxDeg: Math.PI / 2,
      rotaiatyDeg: -Math.PI,
      duration: 2,
      ease: "none"
    }, '<');
    this.CareSrves.fromTo('#CareSrvesText3', {
      xPercent: -120,
    }, {
      xPercent: -300,
      duration: 2
    }, '>0.7');


    gsap.set('#CareSrvesText4', { xPercent: 300 })
    this.CareSrves.fromTo('#CareSrvesText4', {
      xPercent: 300,
    }, {
      xPercent: -120,
      duration: 2
    }, '>');
    this.CareSrves.to(this, {
      // rotaiatxDeg: -Math.PI / 2,
      rotaiatxDeg: Math.PI / 2,
      duration: 2,
      ease: "none"
    }, '<');
    this.CareSrves.fromTo('#CareSrvesText4', {
      xPercent: -120,
    }, {
      xPercent: -300,
      duration: 2
    }, '>0.7');


    gsap.set('#CareSrvesText5', { xPercent: 300 })
    this.CareSrves.fromTo('#CareSrvesText5', {
      xPercent: 300,
    }, {
      xPercent: -120,
      duration: 2
    }, '>');
    this.CareSrves.to(this, {
      rotaiatzDeg: -Math.PI / 2,
      duration: 2,
      ease: "none"
    }, '<');
    // this.CareSrves.fromTo(this, {
    //   rotaiatxDeg: Math.PI / 2,
    //   // rotaiatyDeg: -Math.PI,
    // }, {
    //   rotaiatxDeg: -Math.PI,
    //   // rotaiatyDeg: -Math.PI / 2,
    //   duration: 2,
    //   ease: "none"
    // }, '<');
    this.CareSrves.fromTo('#CareSrvesText5', {
      xPercent: -120,
    }, {
      xPercent: -300,
      duration: 2
    }, '>0.7');





    gsap.set('#CareSrvesText6', { xPercent: 300 })
    this.CareSrves.fromTo('#CareSrvesText6', {
      xPercent: 300,
    }, {
      xPercent: -120,
      duration: 2
    }, '>');
    this.CareSrves.fromTo(this, {
      // rotaiatxDeg: Math.PI / 2,
      rotaiatzDeg: -Math.PI / 2,
    }, {
      // rotaiatxDeg: Math.PI / 2,
      rotaiatzDeg: -Math.PI,
      duration: 2,
      ease: "none"
    }, '<');
    this.CareSrves.fromTo('#CareSrvesText6', {
      xPercent: -120,
    }, {
      xPercent: -120,
      duration: 2
    }, '>0.7');
  }
}
