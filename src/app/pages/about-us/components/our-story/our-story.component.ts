import { Component } from '@angular/core';
import { BackgroundVideoComponent } from '../../../../shared/background-video/background-video.component';
import SplitType from 'split-type';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-our-story',
  imports: [BackgroundVideoComponent],
  templateUrl: './our-story.component.html',
  styleUrl: './our-story.component.scss'
})
export class OurStoryComponent {
  gsapTimeLine!: GSAPTimeline;

  ngAfterViewInit(): void {
    this.initAnimations();
  }

  initAnimations() {
    this.gsapTimeLine = gsap.timeline({
      id: 'aboutUsTL',
      scrollTrigger: {
        id: 'aboutUsTrigger',
        trigger: '#aboutUs',
        start: 'top top',
        end: '+=10000',
        scrub: true,
        pin: true,
        pinType: 'transform',
      },
    });

    this.gsapTimeLine.fromTo('#aboutUsTitle', {
      opacity: 0,
    }, {
      opacity: 1,
    });

    this.gsapTimeLine.from('#aboutUsTitle', {
      yPercent: 300,
      filter: 'blur(5px)',
      duration: 3,
      ease: 'power2.out',
    });

    this.viewChars(1);

    this.animationFun('#char1', '#text1');
    this.animationFun('#char2', '#text2');
    this.animationFun('#char3', '#text3');
    this.animationFun('#char4', '#text4');
    this.animationFun('#char5', '#text5');

  }

  viewChars(duration: number = 1) {
    this.gsapTimeLine.to('#char1', {
      opacity: 1,
      duration: duration,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#char2', {
      opacity: 1,
      duration: duration,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#char3', {
      opacity: 1,
      duration: duration,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#char4', {
      opacity: 1,
      duration: duration,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#char5', {
      opacity: 1,
      duration: duration,
      ease: 'power2.out',
    });
  }

  animationFun(charSelector: string = '', pSelector: string = '') {
    this.gsapTimeLine.to(charSelector, {
      color: '#fca61f',
      transform: 'scale(2)',
      duration: 2
    });

    const split = new SplitType(pSelector, { types: 'words' });
    this.gsapTimeLine.from(split.words, {
      opacity: 0,
      stagger: 0.06,
      duration: 1,
      ease: 'power2.out',
    }, "-=0.2");


    this.gsapTimeLine.to(split.words, {
      opacity: 0,
      duration: 0.1
    }
    );

    this.gsapTimeLine.to(charSelector, {
      color: '#808080',
      transform: 'scale(1)'
    });


  }
}
