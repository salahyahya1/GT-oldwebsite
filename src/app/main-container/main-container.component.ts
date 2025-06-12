import { Component } from '@angular/core';
import { Section1Component } from '../sections/section1/section1.component';
import { RouterModule } from '@angular/router';
import { Section3Component } from '../sections/section3/section3.component';
import { Section4Component } from '../sections/section4/section4.component';
import { Section5Component } from '../sections/section5/section5.component';
import { Section6Component } from '../sections/section6/section6.component';
import { Section7Component } from '../sections/section7/section7.component';
import { Section8Component } from '../sections/section8/section8.component';
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
@Component({
  selector: 'app-main-container',
  imports: [RouterModule, Section1Component, Section3Component, Section4Component, Section5Component, Section6Component, Section7Component, Section8Component],

  templateUrl: './main-container.component.html',
  styleUrl: './main-container.component.scss'
})
export class MainContainerComponent {
  title = 'GrandTechnology';
  ngAfterViewInit(): void {
    gsap.set("#mainLogo", {
      y: "-25%",
    });
    // gsap.fromTo("#mainLogo", {
    //   y: "-25%",
    //   visibility: "visible",
    // }, {
    //   y: "0%",
    //   scrollTrigger: {
    //     trigger: "#section1",
    //     start: "top 20%",
    //     end: "bottom 10%",
    //     markers: true,
    //     scrub: true
    //     // scroller: "#smooth-wrapper"
    //   },
    //   visibility: "visible",
    //   duration: 0.8,
    //   ease: "power2.inOut",
    // });
  }
  // ngAfterViewInit(): void {
  //   ScrollSmoother.create({
  //     wrapper: "#smooth-wrapper",
  //     content: "#smooth-content",
  //     smooth: 1.2,
  //     effects: true,
  //     normalizeScroll: true,
  //     ignoreMobileResize: true,
  //     smoothTouch: 0.1,
  //   });

  //   requestAnimationFrame(() => {
  //     ScrollTrigger.refresh();
  //   });


  //   gsap.fromTo("#mainLogo", {
  //     y: "-25%",
  //     visibility: "visible",
  //   }, {
  //     y: "0%",
  //     scrollTrigger: {
  //       trigger: "#section1",
  //       start: "250% 20%",
  //       end: "450% 10%",
  //       // markers: true,
  //       scrub: true
  //       // scroller: "#smooth-wrapper"
  //     },
  //     visibility: "visible",
  //     duration: 0.8,
  //     ease: "power2.inOut",
  //   });

  //   // gsap.config({
  //   //   force3D: true,
  //   //   autoSleep: 60,
  //   //   nullTargetWarn: false
  //   // });
  // }


}
