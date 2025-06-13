import { Component } from '@angular/core';
import gsap from 'gsap';
@Component({
  selector: 'app-section8',
  imports: [],
  templateUrl: './section8.component.html',
  styleUrl: './section8.component.scss'
})
export class Section8Component {
  public section8Timeline!: GSAPTimeline;
  ngAfterViewInit(): void {
    this.section8Timeline = gsap.timeline({
      id: 'section8TL',
      scrollTrigger: {
        id: 'section8Trigger',
        trigger: '#section8',
        start: 'top top',
        end: '+=2900 bottom',
        scrub: true,
        pin: true,
        // markers: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper",
      }
    });
    this.section8Timeline.fromTo('#section8Text1', {
      yPercent: 0,
      filter: 'blur(7px)',
      opacity: 0
    }, {
      yPercent: -600,
      filter: 'blur(0px)',
      opacity: 1,
      marginBottom: '16px'
    })
    this.section8Timeline.fromTo('#section8Text2', {
      yPercent: 0,
      filter: 'blur(7px)',
      opacity: 0
    }, {
      yPercent: -1070,
      filter: 'blur(0px)',
      opacity: 1,
      ease: 'back.out(1.2)'
    })
    this.section8Timeline.fromTo('#section8Text1', {
      yPercent: -600,
      filter: 'blur(0px)',
      opacity: 1,
      marginBottom: '16px'
    }, {
      yPercent: -720,
      marginBottom: '0px'
    })
    this.section8Timeline.fromTo('#section8', {
      backgroundColor: '#282828',
      color: 'white'
    }, {
      backgroundColor: 'white',
      color: 'black'
    }, '>-0.5')
    this.section8Timeline.fromTo('#section8Text2', {
      yPercent: -1070,
      filter: 'blur(0px)',
      opacity: 1,
    }, {
      yPercent: -1330,
      ease: 'none',
      duration: 0.4
    }, '>+0.5')

    this.section8Timeline.fromTo('#logosRow1', {
      xPercent: 200,
      opacity: 0,
    }, {
      xPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'none'
    }, '>-0.5')
    this.section8Timeline.fromTo('#logosRow2', {
      xPercent: -200,
      opacity: 0,
    }, {
      xPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'none'
    }, '>-0.4')
    this.section8Timeline.fromTo('#logosRow3', {
      xPercent: 200,
      opacity: 0,
    }, {
      xPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'none'
    }, '>-0.3')
  }
}
