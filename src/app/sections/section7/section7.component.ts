import { Component, ElementRef, ViewChild } from '@angular/core';
import gsap from 'gsap';
import { CommonModule } from '@angular/common';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
@Component({
  selector: 'app-section7',
  imports: [VideoBackgroundComponent, CommonModule],
  templateUrl: './section7.component.html',
  styleUrl: './section7.component.scss'
})
export class Section7Component {
  public section7Timeline!: GSAPTimeline;



  @ViewChild('sprite', { static: true }) spriteRef!: ElementRef;

  // إعدادات السبرايت شيت
  frameWidth = 300;
  frameHeight = 300;
  totalFrames = 33;
  columns = 6;


  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);
    this.section7Timeline = gsap.timeline({
      id: 'section7TL',
      scrollTrigger: {
        id: 'section7Trigger',
        trigger: '#section7',
        start: 'top top',
        end: '+=10000 bottom',
        scrub: true,
        pin: true,
        markers: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper",
      }
    });


    const buttonDuration = 1.5;
    const borderStartDuration = buttonDuration; // هيكمل لاحقًا
    const circleStartOffset = 0.15; // بعد 0.3 من بداية الأوائل
    const circleDuration = 0.75; // أقل من buttonDuration

    this.section7Timeline.fromTo(".svg-button-wrapper2", {
      yPercent: 500,
      filter: 'blur(10px)',
    }, {
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'none',
      duration: buttonDuration
    });


    this.section7Timeline.fromTo("#svgBorderRect2", {
      strokeDasharray: 500,
      strokeDashoffset: 500,
    }, {
      strokeDashoffset: 250,
      ease: 'none',
      duration: buttonDuration
    }, `<`);

    this.section7Timeline.fromTo("#CircleButton2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: circleDuration
    }, `<+${circleStartOffset}`);

    this.section7Timeline.fromTo("#svgBorderRect2", {
      strokeDashoffset: 250,
    }, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 2
    }, '>');

    this.section7Timeline.fromTo("#section7Text1", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: 1
    }, '<1');
    this.section7Timeline.fromTo("#section7Text2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: 1
    }, '<1');
    // this.section7Timeline.set("#section6TextSvg", { yPercent: 0 })
    this.section7Timeline.fromTo(".svg-button-wrapper2", {
      yPercent: 0
    }, {
      yPercent: -500,
      filter: 'blur(10px)',
      ease: 'none',
    }, '>');
    this.section7Timeline.fromTo("#section7Text", {
      yPercent: 0
    }, {
      yPercent: -400,
      filter: 'blur(10px)',
      ease: 'none',
      duration: 1.5
    }, '<');
    this.section7Timeline.fromTo("#Product1Container", {
      backgroundColor: 'transparent'
    }, {
      backgroundColor: 'white'
    }, '>-1');



    const el = this.spriteRef.nativeElement;

    gsap.to(this, {
      frame: this.totalFrames - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: '150% top',
        end: '500% end',
        scrub: true,
        markers: true
      },
      onUpdate: () => {
        const currentFrame = Math.floor(this.frame);
        const col = currentFrame % this.columns;
        const row = Math.floor(currentFrame / this.columns);
        const x = -col * this.frameWidth;
        const y = -row * this.frameHeight;

        el.style.backgroundPosition = `${x}px ${y}px`;
      }
    });
  }

  frame = 0;

}
