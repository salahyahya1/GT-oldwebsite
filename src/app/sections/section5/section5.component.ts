import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import ScrollTrigger from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import { ExperienceBlockComponent } from '../../shared/experience-block/experience-block.component';
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, TextPlugin);
@Component({
  selector: 'app-section5',
  imports: [ExperienceBlockComponent, CommonModule],
  templateUrl: './section5.component.html',
  styleUrl: './section5.component.scss'
})
export class Section5Component {

  private ctx!: gsap.Context;
  public section5Timeline!: GSAPTimeline;
  private completedBlocksCount = 0;
  experienceBlocks = [
    { title: '', count: "+20", unit: 'Years of Experience', postionOfnumber: 160, lastSlide: false },
    { title: '', count: '+100', unit: 'Partners', postionOfnumber: 48, lastSlide: false },
    { title: '', count: '+40K', unit: 'Development Hours', postionOfnumber: 55, lastSlide: false },
    { title: '', count: '+20', unit: 'Countries', postionOfnumber: 48, lastSlide: false },
    { title: '', count: '+100', unit: 'Million transactions', postionOfnumber: 48, lastSlide: true },
  ];
  ngAfterViewInit(): void {
    // requestAnimationFrame(() => {
    //   this.initAnimations();
    // });
    // const existingTrigger = ScrollTrigger.getById('section5Trigger');
    // if (existingTrigger) {
    //   existingTrigger.kill(true);
    // }
    // if (this.section5Timeline) {
    //   this.section5Timeline.kill();
    // }
    setTimeout(() => {
      this.section5Timeline = gsap.timeline({
        id: 'section5TL',
        scrollTrigger: {
          id: 'section5Trigger',
          trigger: '#section5',
          start: 'top top',
          end: '+=5000 400%',
          scrub: true,
          pin: true,
          // markers: true,
          pinType: 'transform',
          scroller: "#smooth-wrapper",
        }
      });
      this.section5Timeline.fromTo('#section5Text1', {
        opacity: 0,
        yPercent: 100,
        filter: 'blur(20px)',
        clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)',
      }, {
        yPercent: 1,
        filter: 'blur(0px)',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        opacity: 1,
        duration: 0.5,
        ease: 'none',
      });
      this.section5Timeline.fromTo('#section5Text2', {
        opacity: 0,
        yPercent: 100
      }, {
        yPercent: 0,
        opacity: 1,
        // duration: 1,
        duration: 0.7,
        ease: 'power2.inOut',
      }, '<+0.1');
      this.section5Timeline.fromTo('#section5TextContainer', {
        yPercent: 0
      }, {
        yPercent: -150,
        ease: 'power2.inOut',
      });
    });
    // this.onExperienceBlockAnimationDone()

    // this.section5Timeline.fromTo('#section5Bottom1', {
    //   clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)', opacity: 0, filter: 'blur(2px)', yPercent: 50,
    // }, {
    //   clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', opacity: 1, filter: 'blur(0)', yPercent: -50,
    // }, '>');
    // this.section5Timeline.fromTo('#section5Bottom2', {
    //   opacity: 0, yPercent: 0,
    // }, {
    //   opacity: 1, yPercent: -10,
    // }, '>');
    // this.section5Timeline.fromTo('#section5Bottom', {
    //   opacity: 1,
    //   yPercent: 0,
    // }, {
    //   opacity: 0,
    //   yPercent: -50,
    // }, '>');
    // this.animateExperienceBlock('#section5Bottom1', '#section5Bottom2', '#section5Bottom', '>');
  }
  onExperienceBlockAnimationDone() {

    this.completedBlocksCount++;
    if (this.completedBlocksCount === this.experienceBlocks.length) {
      this.startAfterBlocksAnimation();
    }
  }

  startAfterBlocksAnimation() {
    this.section5Timeline.fromTo('#section5TextContainer', {
      yPercent: -150,
      opacity: 1
    }, {
      yPercent: -300,
      opacity: 0,
      ease: 'none',
    }, '<-0.2');
  }
  // private animateExperienceBlock(textId: string, numberId: string, containerId: string, delay: string | number) {
  //   this.section5Timeline.fromTo(textId, {
  //     clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)',
  //     opacity: 0,
  //     filter: 'blur(2px)',
  //     yPercent: 50,
  //   }, {
  //     clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
  //     opacity: 1,
  //     filter: 'blur(0)',
  //     yPercent: -50,
  //   }, delay);

  //   this.section5Timeline.fromTo(numberId, {
  //     opacity: 0,
  //     yPercent: 0,
  //   }, {
  //     opacity: 1,
  //     yPercent: -10,
  //   }, '>');

  //   this.section5Timeline.fromTo(containerId, {
  //     opacity: 1,
  //     yPercent: 0,
  //   }, {
  //     opacity: 0,
  //     yPercent: -50,
  //   }, '>');
  // }
  initAnimations() {


  }
}

