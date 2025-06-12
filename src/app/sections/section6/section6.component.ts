import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Section6bgChangerComponent } from '../../shared/section6bg-changer/section6bg-changer.component';
import { ReadButtonComponent } from '../../read-button/read-button.component';

@Component({
  selector: 'app-section6',
  imports: [Section6bgChangerComponent, CommonModule, ReadButtonComponent],
  templateUrl: './section6.component.html',
  styleUrl: './section6.component.scss'
})

export class Section6Component {
  public section6Timeline!: GSAPTimeline;
  private completedBlocksCount = 0;
  DivisionId = 0
  show = 0;
  @ViewChildren(Section6bgChangerComponent) bgChangers!: QueryList<Section6bgChangerComponent>;
  @ViewChild('DivisionsTrigger', { static: true }) DivisionsTrigger!: ElementRef


  public sections = [
    { bgUrl: './website materials/Divisions/divisions-01.jpg', text: 'Delivering complete telecom and IT solutions from design to support, empowering clients to stay ahead with optimized solutions', logo: './website materials/logos/GT LOGOS All Divisions (2)-01.png' },
    { bgUrl: './website materials/Divisions/divisions-02.jpg', text: 'Your trusted partner in managing content and growing your digital presence', logo: './website materials/logos/GT LOGOS All Divisions (2)-02.png' },
    { bgUrl: './website materials/Divisions/divisions-03.jpg', text: 'Empowering businesses with tailored outsourcing solutions across IT, finance, HR, and more  ', logo: './website materials/logos/GT LOGOS All Divisions (2)-03.png' },

    { bgUrl: './website materials/Divisions/divisions-04.jpg', text: 'anything is possible with the proper dedication and planning.Our team is trained to help clients reach their ultimate goals and full potential', logo: './website materials/logos/GT LOGOS All Divisions (2)-04.png' },
    { bgUrl: './website materials/Divisions/divisions-05.jpg', text: 'Grand Entertainment is a specialized company in the field of visual and musical production, adhering to worldwide industry standards.', logo: './website materials/logos/GT LOGOS All Divisions (2)-05.png' },

    { bgUrl: './website materials/Divisions/divisions-06.jpg', text: 'Empowering businesses with innovative, scalable technology tailored to meet their unique goals and challenges', logo: './website materials/logos/GT LOGOS All Divisions (2)-06.png' },
    { bgUrl: './website materials/Divisions/divisions-07.jpg', text: 'Grand Retail is a forward-thinking division of Grand Technology, focused on transforming the retail landscape through innovation and strategic growth.', logo: './website materials/logos/GT LOGOS All Divisions (2)-07.png' },

    { bgUrl: './website materials/Divisions/divisions-08.jpg', text: 'Bringing the best in mobile entertainment to telecom users worldwide', logo: './website materials/logos/GT LOGOS All Divisions (2)-08.png' },
    { bgUrl: './website materials/Divisions/divisions-09.jpg', text: 'anything is possible with the proper dedication and planning.Our team is trained to help clients reach their ultimate goals and full potential', logo: './website materials/logos/GT LOGOS All Divisions (2)-09.png' },
    { bgUrl: './website materials/Divisions/white-background-14532158163GC.jpg', text: '', logo: '' }
  ];

  ngAfterViewInit(): void {

    //main timeLine
    this.section6Timeline = gsap.timeline({
      id: 'section6TL',
      scrollTrigger: {
        id: 'section6Trigger',
        trigger: '#section6',
        start: 'top top',
        end: '+=10000 bottom',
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
      trigger: this.DivisionsTrigger.nativeElement,
      // start: '300% 50%',
      // end: '400% 20%',
      start: '280% 50%',
      end: '1400% 20%',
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


    // this.section6Timeline.fromTo(".svg-button-wrapper", {
    //   yPercent: 500,
    //   filter: 'blur(10px)',
    // }, {
    //   yPercent: 0, filter: 'blur(0px)',
    //   ease: 'none',
    //   duration: 3
    // });
    // this.section6Timeline.fromTo("#svgBorderRect", {
    //   strokeDasharray: 500,
    //   strokeDashoffset: 500,
    // }, {
    //   strokeDashoffset: 0,
    //   ease: 'none',
    // }, '<');
    // this.section6Timeline.fromTo("#CircleButton", {
    //   opacity: 0,
    //   clipPath: 'inset(0 100% 0 0)',
    // }, {
    //   opacity: 1,
    //   ease: 'none',
    //   clipPath: "inset(0 0% 0 0)",
    // }, '<-0.1');
    // this.section6Timeline.fromTo("#section6Text", {
    //   opacity: 0,
    //   clipPath: 'inset(0 100% 0 0)',
    // }, {
    //   opacity: 1,
    //   ease: 'none',
    //   clipPath: "inset(0 0% 0 0)",
    // }, '>-0.1');


    // gsap.to("#svgBorderRect", {
    //   strokeDashoffset: 0,
    //   duration: 5,
    //   ease: "power1.inOut",
    // });
    // gsap.to("#CircleButton", {
    //   strokeDashoffset: 0,
    //   duration: 5,
    //   opacity: 1,
    //   ease: "power1.inOut",
    //   clipPath: "inset(0 0% 0 0)",
    // });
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
      duration: 1
    }, '<1');
    // this.section6Timeline.set("#section6TextSvg", { yPercent: 0 })
    this.section6Timeline.fromTo(".svg-button-wrapper,#section6Text", {
      yPercent: 0
    }, {
      yPercent: -700,
      filter: 'blur(10px)',
      ease: 'none',
    }, '>');
    // this.section6Timeline.fromTo("", {
    //   yPercent: 0
    // }, {
    //   yPercent: -700,
    //   filter: 'blur(10px)',
    //   ease: 'none',
    // }, '>');
    // this.section6Timeline.fromTo('#logoimage', {
    //   yPercent: 120
    // }, {
    //   yPercent: 0,
    //   duration: 1
    // }, '>');




    this.section6Timeline.fromTo('.scroll-bg-section', {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      onStart: () => {
        this.DivisionId = 1
        this.show = 1
      },
      onReverseComplete: () => {
        this.show = 0
      }
    }, '>');
    this.section6Timeline.fromTo('.scroll-bg-section-text', {
      yPercent: 0
    }, {
      yPercent: -250,
    }, '<');
    gsap.set('.scroll-bg-section #logoText', {
      filter: 'blur(10px)',
      autoAlpha: 0,
      yPercent: 40,
    })
    this.section6Timeline.fromTo('.scroll-bg-section #logoText', {
      filter: 'blur(10px)',
      autoAlpha: 0,
      yPercent: 40,
    }, {
      yPercent: 0,
      filter: 'blur(0px)',
      autoAlpha: 1
    }, '<+0.5');
    this.section6Timeline.fromTo('.scroll-bg-section-text', {
      yPercent: -250
    }, {
      yPercent: -700,
    }, '>+0.6');



    for (let x = 1; x < 8; x++) {
      this.section6Timeline.fromTo(`.scroll-bg-section${x}`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
        onStart: () => {
          this.DivisionId = x++;
        }
      }, '>-0.1');
      this.section6Timeline.fromTo(`.scroll-bg-section-text${x}`, {
        yPercent: 0
      }, {
        yPercent: -250,
      }, '<');
      gsap.set(`.scroll-bg-section${x} #logoText${x}`, {
        filter: 'blur(10px)',
        autoAlpha: 0,
        yPercent: 40,
      })
      this.section6Timeline.fromTo(`.scroll-bg-section${x} #logoText${x}`, {
        filter: 'blur(10px)',
        autoAlpha: 0,
        yPercent: 40,
      }, {
        yPercent: 0,
        filter: 'blur(0px)',
        autoAlpha: 1
      }, '<+0.5');
      this.section6Timeline.fromTo(`.scroll-bg-section-text${x}`, {
        yPercent: -250
      }, {
        yPercent: -700,
      }, '>+0.6');

      // if (x == 7) {
      //   // for (let i = 1; i < 8; i++) {
      //   //   this.section6Timeline.fromTo(`scroll-bg-section${i}`, {
      //   //     zIndex: -1
      //   //   }, {
      //   //     zIndex: -2
      //   //   })
      //   // }
      //   this.section6Timeline.fromTo(`.scroll-bg-section${x}`, {
      //     opacity: 1
      //   }, {
      //     backgroundColor: 'white',
      //     // autoAlpha: 0
      //     zIndex: 1,
      //     opacity: 0
      //   }, '>+0.6');

      //   // this.section6Timeline.fromTo(`.scroll-bg-section${x}`,{

      //   // },{})
      // }
    }
  }
  private handleClick = (event: Event) => {
    window.open('/play', '_blank');
  };

  enableClickEvent(Id: number) {
    document.body.addEventListener('click', this.handleClick);
    console.log(Id);

  }

  disableClickEvent(Id: number) {
    document.body.removeEventListener('click', this.handleClick);
    console.log(Id);

  }

}
