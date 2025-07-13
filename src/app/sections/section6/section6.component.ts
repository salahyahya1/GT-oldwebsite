import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
// import { Section6bgChangerComponent } from '../../shared/section6bg-changer/section6bg-changer.component';
import { ReadButtonComponent } from '../../read-button/read-button.component';

@Component({
  selector: 'app-section6',
  imports: [CommonModule, ReadButtonComponent],
  templateUrl: './section6.component.html',
  styleUrl: './section6.component.scss'
})

export class Section6Component {
  public section6Timeline!: GSAPTimeline;
  private completedBlocksCount = 0;
  DivisionId = 0
  show = 0;
  // @ViewChildren(Section6bgChangerComponent) bgChangers!: QueryList<Section6bgChangerComponent>;
  @ViewChild('DivisionsTrigger', { static: true }) DivisionsTrigger!: ElementRef
  @ViewChild('section6') section6!: ElementRef


  public sections = [
    { bgUrl: './website materials/Divisions/divisions-01.jpg', text: 'Delivering complete telecom and IT solutions from design to support, empowering clients to stay ahead with optimized solutions.', logo: './website materials/logos/GT LOGOS All Divisions (2)-01.png' },
    { bgUrl: './website materials/Divisions/divisions-02.jpg', text: 'Your trusted partner in managing content and growing your digital presence.', logo: './website materials/logos/grand networks.png' },
    { bgUrl: './website materials/Divisions/divisions-03.jpg', text: 'Empowering businesses with tailored outsourcing solutions across IT, finance, HR, and more.', logo: './website materials/logos/GT LOGOS All Divisions (2)-03.png' },

    { bgUrl: './website materials/Divisions/divisions-04.jpg', text: 'Your growth partner in the digital space. We help brands connect, engage, and grow across digital platforms with measurable impact as we craft marketing solutions that deliver real results.', logo: './website materials/logos/GT LOGOS All Divisions (2)-04.png' },
    { bgUrl: './website materials/Divisions/divisions-05.jpg', text: 'Grand Entertainment is a specialized company in the field of visual and musical production, adhering to worldwide industry standards.', logo: './website materials/logos/GT LOGOS All Divisions (2)-05.png' },

    { bgUrl: './website materials/Divisions/divisions-06.jpg', text: 'Empowering businesses with innovative, scalable technology tailored to meet their unique goals and challenges.', logo: './website materials/logos/GT LOGOS All Divisions (2)-06.png' },
    { bgUrl: './website materials/Divisions/divisions-077-075-07-07 (1).jpg', text: 'Grand Retail is a forward-thinking division of Grand Technology, focused on transforming the retail landscape through innovation and strategic growth.', logo: './website materials/logos/GT LOGOS All Divisions (2)-07.png' },

    { bgUrl: './website materials/Divisions/divisions-08.jpg', text: 'Bringing the best in mobile entertainment to telecom users worldwide.', logo: './website materials/logos/GT LOGOS All Divisions (2)-08.png' },
    { bgUrl: './website materials/Divisions/divisions-09.jpg', text: 'Anything is possible with the proper dedication and planning.Our team is trained to help clients reach their ultimate goals and full potential.', logo: './website materials/logos/GT LOGOS All Divisions (2)-09.png' },
    { bgUrl: './website materials/Divisions/white-background-14532158163GC.jpg', text: '', logo: '' }
  ];

  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);
    let mm = gsap.matchMedia();
    const finalTextScrollDuration = 1.5;
    // main timeLine

    mm.add("(max-width: 1400px)", () => {
      this.section6Timeline = gsap.timeline({
        id: 'section6TL',
        scrollTrigger: {
          id: 'section6Trigger',
          trigger: '#section6',
          start: 'top top',
          end: '+=8400 bottom',
          // end: () => `+=${this.section6Timeline.duration() * 1000}`,
          scrub: true,
          pin: true,
          // markers: true,
          pinType: 'transform',
          scroller: "#smooth-wrapper",
        }
      });
      //secondery TimeLine 

      ScrollTrigger.create({
        id: "section6 button",
        trigger: '.scroll-bg-section',
        // start: '300% 50%',
        // end: '400% 20%',
        start: '250% 50%',
        end: '1230% 20%',
        // markers: true,
        onEnter: () => {
          this.enableClickEvent(this.DivisionId);
          // this.show =1
        },
        onLeave: () => {
          this.disableClickEvent(this.DivisionId);
        },
        onEnterBack: () => {
          this.enableClickEvent(this.DivisionId);
        },
        onLeaveBack: () => {
          this.disableClickEvent(this.DivisionId);
        },

      });


      const buttonDuration = 1.5;
      const borderStartDuration = buttonDuration; // هيكمل لاحقًا
      const circleStartOffset = 0.15; // بعد 0.3 من بداية الأوائل
      const circleDuration = 0.75; // أقل من buttonDuration

      this.section6Timeline.fromTo(".svg-button-wrapper", {
        yPercent: 500,
        filter: 'blur(10px)',
      }, {
        yPercent: 0,
        filter: 'blur(0px)',
        ease: 'none',
        duration: buttonDuration
      });


      this.section6Timeline.fromTo("#svgBorderRect", {
        strokeDasharray: 500,
        strokeDashoffset: 500,
      }, {
        strokeDashoffset: 250,
        ease: 'none',
        duration: buttonDuration
      }, `<`);

      this.section6Timeline.fromTo("#CircleButton", {
        opacity: 0,
        clipPath: 'inset(0 100% 0 0)',
      }, {
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
        ease: 'none',
        duration: circleDuration
      }, `<+${circleStartOffset}`);

      this.section6Timeline.fromTo("#svgBorderRect", {
        strokeDashoffset: 250,
      }, {
        strokeDashoffset: 0,
        ease: 'none',
        duration: 2
      }, '>');

      this.section6Timeline.fromTo("#section6Text", {
        opacity: 0,
        clipPath: 'inset(0 100% 0 0)',
      }, {
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
        ease: 'none',
        duration: 0.8
      }, '<1');
      // this.section6Timeline.set("#section6TextSvg", { yPercent: 0 })
      this.section6Timeline.fromTo(".svg-button-wrapper,#section6Text", {
        yPercent: 0
      }, {
        yPercent: -700,
        filter: 'blur(10px)',
        ease: 'none',
      }, '>');

      ////////////////////////

      this.section6Timeline.set('#logoText', { autoAlpha: 0 })
      this.section6Timeline.fromTo('.scroll-bg-section', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        onStart: () => {
          this.show = 1
          this.DivisionId = 1
        },
        onReverseComplete: () => {
          this.show = 0
        }
      }, '>-0.2');
      this.section6Timeline.fromTo('.scroll-bg-section-text', {
        yPercent: 0
      }, {
        yPercent: -128,
      }, '<');

      this.section6Timeline.fromTo('#logoText', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text', {
        yPercent: -128,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');



      this.section6Timeline.fromTo('.scroll-bg-section1', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo('.scroll-bg-section-text1', {
        yPercent: 0
      }, {
        yPercent: -152,
      }, '<');

      this.section6Timeline.fromTo('#logoText1', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText1', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text1', {
        yPercent: -152,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo('.scroll-bg-section2', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo('.scroll-bg-section-text2', {
        yPercent: 0
      }, {
        yPercent: -156,
      }, '<');

      this.section6Timeline.fromTo('#logoText2', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText2', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text2', {
        yPercent: -156,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section3`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text3`, {
        yPercent: 0
      }, {
        yPercent: -134,
      }, '<');

      this.section6Timeline.fromTo(`#logoText3`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText3`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text3`, {
        yPercent: -134,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section4`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text4`, {
        yPercent: 0
      }, {
        yPercent: -137,
      }, '<');

      this.section6Timeline.fromTo(`#logoText4`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText4`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text4`, {
        yPercent: -137,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section5`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text5`, {
        yPercent: 0
      }, {
        yPercent: -147,
      }, '<');

      this.section6Timeline.fromTo(`#logoText5`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText5`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text5`, {
        yPercent: -147,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section6`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text6`, {
        yPercent: 0
      }, {
        yPercent: -131,
      }, '<');

      this.section6Timeline.fromTo(`#logoText6`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText6`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text6`, {
        yPercent: -131,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');



      this.section6Timeline.fromTo(`.scroll-bg-section7`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text7`, {
        yPercent: 0
      }, {
        yPercent: -155,
      }, '<');

      this.section6Timeline.fromTo(`#logoText7`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText7`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text7`, {
        yPercent: -155,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.1,
        duration: finalTextScrollDuration,
        onComplete: () => {
          this.disableClickEvent(this.DivisionId);
          this.show = 0
        },
        onReverseComplete: () => {
          this.enableClickEvent(this.DivisionId);
          this.show = 1
        }
      }, '>+0.8');

    })
    mm.add("(min-width: 1401px) and (max-width: 1549px)", () => {
      this.section6Timeline = gsap.timeline({
        id: 'section6TL',
        scrollTrigger: {
          id: 'section6Trigger',
          trigger: '#section6',
          start: 'top top',
          end: '+=8400 bottom',
          // end: () => `+=${this.section6Timeline.duration() * 1000}`,
          scrub: true,
          pin: true,
          // markers: true,
          pinType: 'transform',
          scroller: "#smooth-wrapper",
        }
      });
      //secondery TimeLine 
      gsap.set("#readButton", { display: 'none' })
      ScrollTrigger.create({
        trigger: '.scroll-bg-section',
        // start: '300% 50%',
        // end: '400% 20%',
        start: '230% 50%',
        end: '1230% 20%',
        onEnter: () => {
          this.enableClickEvent(this.DivisionId);
          console.log("adddddddddddded");
          gsap.set("#readButton", { display: 'block ' })
        },
        onLeave: () => {
          this.disableClickEvent(this.DivisionId);
          console.log("removedddddddddddded");
        },
        onEnterBack: () => {
          this.enableClickEvent(this.DivisionId);
        },
        onLeaveBack: () => {
          this.disableClickEvent(this.DivisionId);
        },
        // markers: true,
      });


      const buttonDuration = 1.5;
      const borderStartDuration = buttonDuration; // هيكمل لاحقًا
      const circleStartOffset = 0.15; // بعد 0.3 من بداية الأوائل
      const circleDuration = 0.75; // أقل من buttonDuration

      this.section6Timeline.fromTo(".svg-button-wrapper", {
        yPercent: 500,
        filter: 'blur(10px)',
      }, {
        yPercent: 0,
        filter: 'blur(0px)',
        ease: 'none',
        duration: buttonDuration
      });


      this.section6Timeline.fromTo("#svgBorderRect", {
        strokeDasharray: 500,
        strokeDashoffset: 500,
      }, {
        strokeDashoffset: 250,
        ease: 'none',
        duration: buttonDuration
      }, `<`);

      this.section6Timeline.fromTo("#CircleButton", {
        opacity: 0,
        clipPath: 'inset(0 100% 0 0)',
      }, {
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
        ease: 'none',
        duration: circleDuration
      }, `<+${circleStartOffset}`);

      this.section6Timeline.fromTo("#svgBorderRect", {
        strokeDashoffset: 250,
      }, {
        strokeDashoffset: 0,
        ease: 'none',
        duration: 2
      }, '>');

      this.section6Timeline.fromTo("#section6Text", {
        opacity: 0,
        clipPath: 'inset(0 100% 0 0)',
      }, {
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
        ease: 'none',
        duration: 0.8
      }, '<1');
      // this.section6Timeline.set("#section6TextSvg", { yPercent: 0 })
      this.section6Timeline.fromTo(".svg-button-wrapper,#section6Text", {
        yPercent: 0
      }, {
        yPercent: -700,
        filter: 'blur(10px)',
        ease: 'none',
      }, '>');

      ////////////////////////

      this.section6Timeline.set('#logoText', { autoAlpha: 0 })
      this.section6Timeline.fromTo('.scroll-bg-section', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        onStart: () => {
          this.show = 1
          this.DivisionId = 1
        },
        onReverseComplete: () => {
          this.show = 0
        }
      }, '>-0.2');
      this.section6Timeline.fromTo('.scroll-bg-section-text', {
        yPercent: 0
      }, {
        yPercent: -153,
      }, '<');

      this.section6Timeline.fromTo('#logoText', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text', {
        yPercent: -153,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');



      this.section6Timeline.fromTo('.scroll-bg-section1', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo('.scroll-bg-section-text1', {
        yPercent: 0
      }, {
        yPercent: -180,
      }, '<');

      this.section6Timeline.fromTo('#logoText1', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText1', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text1', {
        yPercent: -180,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo('.scroll-bg-section2', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo('.scroll-bg-section-text2', {
        yPercent: 0
      }, {
        yPercent: -180,
      }, '<');

      this.section6Timeline.fromTo('#logoText2', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText2', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text2', {
        yPercent: -180,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section3`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text3`, {
        yPercent: 0
      }, {
        yPercent: -165,
      }, '<');

      this.section6Timeline.fromTo(`#logoText3`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText3`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text3`, {
        yPercent: -165,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section4`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text4`, {
        yPercent: 0
      }, {
        yPercent: -165,
      }, '<');

      this.section6Timeline.fromTo(`#logoText4`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText4`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text4`, {
        yPercent: -180,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section5`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text5`, {
        yPercent: 0
      }, {
        yPercent: -155,
      }, '<');

      this.section6Timeline.fromTo(`#logoText5`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText5`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text5`, {
        yPercent: -155,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section6`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text6`, {
        yPercent: 0
      }, {
        yPercent: -155,
      }, '<');

      this.section6Timeline.fromTo(`#logoText6`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText6`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text6`, {
        yPercent: -155,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');



      this.section6Timeline.fromTo(`.scroll-bg-section7`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text7`, {
        yPercent: 0
      }, {
        yPercent: -170,
      }, '<');

      this.section6Timeline.fromTo(`#logoText7`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText7`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text7`, {
        yPercent: -170,
        opacity: 1
      }, {
        yPercent: -350,
        opacity: 0.1,
        duration: finalTextScrollDuration,
        onComplete: () => {
          this.disableClickEvent(this.DivisionId);
          this.show = 0
        },
        onReverseComplete: () => {
          this.enableClickEvent(this.DivisionId);
          this.show = 1
        }
      }, '>+0.8');

    })
    mm.add("(min-width: 1550px)", () => {
      this.section6Timeline = gsap.timeline({
        id: 'section6TL',
        scrollTrigger: {
          id: 'section6Trigger',
          trigger: '#section6',
          start: 'top top',
          end: '+=8400 bottom',
          // end: () => `+=${this.section6Timeline.duration() * 1000}`,
          scrub: true,
          pin: true,
          // markers: true,
          pinType: 'transform',
          scroller: "#smooth-wrapper",
        }
      });
      //secondery TimeLine 

      ScrollTrigger.create({
        trigger: '.scroll-bg-section',
        // start: '300% 50%',
        // end: '400% 20%',
        start: '250% 50%',
        end: '1230% 20%',
        onEnter: () => {
          this.enableClickEvent(this.DivisionId);

        },
        onLeave: () => {
          this.disableClickEvent(this.DivisionId);
        },
        onEnterBack: () => {
          this.enableClickEvent(this.DivisionId);
        },
        onLeaveBack: () => {
          this.disableClickEvent(this.DivisionId);
        },
        // markers: true,
      });


      const buttonDuration = 1.5;
      const borderStartDuration = buttonDuration; // هيكمل لاحقًا
      const circleStartOffset = 0.15; // بعد 0.3 من بداية الأوائل
      const circleDuration = 0.75; // أقل من buttonDuration

      this.section6Timeline.fromTo(".svg-button-wrapper", {
        yPercent: 500,
        filter: 'blur(10px)',
      }, {
        yPercent: 0,
        filter: 'blur(0px)',
        ease: 'none',
        duration: buttonDuration
      });


      this.section6Timeline.fromTo("#svgBorderRect", {
        strokeDasharray: 500,
        strokeDashoffset: 500,
      }, {
        strokeDashoffset: 250,
        ease: 'none',
        duration: buttonDuration
      }, `<`);

      this.section6Timeline.fromTo("#CircleButton", {
        opacity: 0,
        clipPath: 'inset(0 100% 0 0)',
      }, {
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
        ease: 'none',
        duration: circleDuration
      }, `<+${circleStartOffset}`);

      this.section6Timeline.fromTo("#svgBorderRect", {
        strokeDashoffset: 250,
      }, {
        strokeDashoffset: 0,
        ease: 'none',
        duration: 2
      }, '>');

      this.section6Timeline.fromTo("#section6Text", {
        opacity: 0,
        clipPath: 'inset(0 100% 0 0)',
      }, {
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
        ease: 'none',
        duration: 0.8
      }, '<1');
      // this.section6Timeline.set("#section6TextSvg", { yPercent: 0 })
      this.section6Timeline.fromTo(".svg-button-wrapper,#section6Text", {
        yPercent: 0
      }, {
        yPercent: -700,
        filter: 'blur(10px)',
        ease: 'none',
      }, '>');

      ////////////////////////

      this.section6Timeline.set('#logoText', { autoAlpha: 0 })
      this.section6Timeline.fromTo('.scroll-bg-section', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        onStart: () => {
          this.show = 1
          this.DivisionId = 1
        },
        onReverseComplete: () => {
          this.show = 0
        }
      }, '>-0.2');
      this.section6Timeline.fromTo('.scroll-bg-section-text', {
        yPercent: 0
      }, {
        yPercent: -216,
      }, '<');

      this.section6Timeline.fromTo('#logoText', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text', {
        yPercent: -216,
        opacity: 1
      }, {
        yPercent: -400,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');



      this.section6Timeline.fromTo('.scroll-bg-section1', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo('.scroll-bg-section-text1', {
        yPercent: 0
      }, {
        yPercent: -180,
      }, '<');

      this.section6Timeline.fromTo('#logoText1', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText1', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text1', {
        yPercent: -180,
        opacity: 1
      }, {
        yPercent: -450,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo('.scroll-bg-section2', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo('.scroll-bg-section-text2', {
        yPercent: 0
      }, {
        yPercent: -180,
      }, '<');

      this.section6Timeline.fromTo('#logoText2', {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo('#logoText2', {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo('.scroll-bg-section-text2', {
        yPercent: -180,
        opacity: 1
      }, {
        yPercent: -450,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section3`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text3`, {
        yPercent: 0
      }, {
        yPercent: -165,
      }, '<');

      this.section6Timeline.fromTo(`#logoText3`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText3`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text3`, {
        yPercent: -165,
        opacity: 1
      }, {
        yPercent: -450,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section4`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text4`, {
        yPercent: 0
      }, {
        yPercent: -165,
      }, '<');

      this.section6Timeline.fromTo(`#logoText4`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText4`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text4`, {
        yPercent: -180,
        opacity: 1
      }, {
        yPercent: -450,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section5`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text5`, {
        yPercent: 0
      }, {
        yPercent: -155,
      }, '<');

      this.section6Timeline.fromTo(`#logoText5`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText5`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text5`, {
        yPercent: -155,
        opacity: 1
      }, {
        yPercent: -450,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');


      this.section6Timeline.fromTo(`.scroll-bg-section6`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text6`, {
        yPercent: 0
      }, {
        yPercent: -155,
      }, '<');

      this.section6Timeline.fromTo(`#logoText6`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText6`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text6`, {
        yPercent: -155,
        opacity: 1
      }, {
        yPercent: -450,
        opacity: 0.2,
        duration: finalTextScrollDuration
      }, '>+0.8');



      this.section6Timeline.fromTo(`.scroll-bg-section7`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        duration: 0.7
      }, '>-0.67');
      this.section6Timeline.fromTo(`.scroll-bg-section-text7`, {
        yPercent: 0
      }, {
        yPercent: -170,
      }, '<');

      this.section6Timeline.fromTo(`#logoText7`, {

        autoAlpha: 0
      }, {

        autoAlpha: 1
      }, '<+0.3');
      this.section6Timeline.fromTo(`#logoText7`, {

        filter: 'blur(10px)',
      }, {

        filter: 'blur(0px)',

      }, '<+0.01');
      this.section6Timeline.fromTo(`.scroll-bg-section-text7`, {
        yPercent: -170,
        opacity: 1
      }, {
        yPercent: -450,
        opacity: 0.1,
        duration: finalTextScrollDuration,
        onComplete: () => {
          this.disableClickEvent(this.DivisionId);
          this.show = 0
          gsap.set("#readButton", { display: 'none' })
        },
        onReverseComplete: () => {
          this.enableClickEvent(this.DivisionId);
          this.show = 1
        }
      }, '>+0.8');
    });


    // for (let x = ; x < 8; x++) {
    //   this.section6Timeline.fromTo(`.scroll-bg-section4`, {
    //     autoAlpha: 0
    //   }, {
    //     autoAlpha: 1,
    //     onStart: () => {
    //       this.DivisionId = x++;
    //     }
    //   }, '>-0.1');
    //   this.section6Timeline.fromTo(`.scroll-bg-section-text5`, {
    //     yPercent: 0
    //   }, {
    //     yPercent: -250,
    //   }, '<');
    //   gsap.set(`.scroll-bg-section${x} #logoText${x}`, {
    //     filter: 'blur(10px)',
    //     autoAlpha: 0,
    //     yPercent: 40,
    //   })
    //   this.section6Timeline.fromTo(`.scroll-bg-section${x} #logoText${x}`, {
    //     filter: 'blur(10px)',
    //     autoAlpha: 0,
    //     yPercent: 40,
    //   }, {
    //     yPercent: 0,
    //     filter: 'blur(0px)',
    //     autoAlpha: 1
    //   }, '<+0.5');
    //   this.section6Timeline.fromTo(`.scroll-bg-section-text${x}`, {
    //     yPercent: -250
    //   }, {
    //     yPercent: -700,
    //   }, '>+0.6');

    //   // if (x == 7) {
    //   //   // for (let i = 1; i < 8; i++) {
    //   //   //   this.section6Timeline.fromTo(`scroll-bg-section${i}`, {
    //   //   //     zIndex: -1
    //   //   //   }, {
    //   //   //     zIndex: -2
    //   //   //   })
    //   //   // }
    //   //   this.section6Timeline.fromTo(`.scroll-bg-section${x}`, {
    //   //     opacity: 1
    //   //   }, {
    //   //     backgroundColor: 'white',
    //   //     // autoAlpha: 0
    //   //     zIndex: 1,
    //   //     opacity: 0
    //   //   }, '>+0.6');

    //   //   // this.section6Timeline.fromTo(`.scroll-bg-section${x}`,{

    //   //   // },{})
    //   // }
    // this.section6Timeline.fromTo(`.scroll-bg-section${x}`, {
    //   autoAlpha: 0
    // }, {
    //   autoAlpha: 1,

    // }, '>-0.67');
    // this.section6Timeline.fromTo(`.scroll-bg-section-text${x}`, {
    //   yPercent: 0
    // }, {
    //   yPercent: -165,
    // }, '<');

    // this.section6Timeline.fromTo(`#logoText${x}`, {

    //   autoAlpha: 0
    // }, {

    //   autoAlpha: 1
    // }, '<+0.3');
    // this.section6Timeline.fromTo(`#logoText${x}`, {

    //   filter: 'blur(10px)',
    // }, {

    //   filter: 'blur(0px)',

    // }, '<+0.01');
    // this.section6Timeline.fromTo(`.scroll-bg-section-text${x}`, {
    //   yPercent: -180,
    //   opacity: 1
    // }, {
    //   yPercent: -350,
    //   opacity: 0.2,
    //   duration: 0.8
    // }, '>+0.8');
    // }
  }
  private handleClick = (event: Event) => {
    window.open('/play', '_blank');
  };

  enableClickEvent(Id: number) {
    this.section6.nativeElement.addEventListener('click', this.handleClick);
    // console.log(Id);
    // console.log("clicked");

  }

  disableClickEvent(Id: number) {
    this.section6.nativeElement.removeEventListener('click', this.handleClick);
    // console.log(Id);
  }

}
