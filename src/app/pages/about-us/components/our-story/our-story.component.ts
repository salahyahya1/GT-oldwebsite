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
  split!: any
  split2!: any
  ngAfterViewInit(): void {
    this.initAnimations();
    // this.hoverEffictAnimation()
  }

  initAnimations() {
    this.gsapTimeLine = gsap.timeline({
      id: 'aboutUsTL',
      scrollTrigger: {
        id: 'aboutUsTrigger',
        trigger: '#aboutUs',
        start: 'top top',
        end: '+=8000',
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

    // this.hoverEffictAnimation('char1', 'text1');
    // this.hoverEffictAnimation('char2', 'text2');
    // this.hoverEffictAnimation('char3', 'text3');
    // this.hoverEffictAnimation('char4', 'text4');
    // this.hoverEffictAnimation('char5', 'text5');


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
      duration: 2,
    });


    this.split = new SplitType(pSelector, { types: 'words' });
    this.gsapTimeLine.from(this.split.words, {
      opacity: 0,
      stagger: 0.06,
      duration: 1,
      ease: 'power2.out',
    }, "-=0.2");


    this.gsapTimeLine.to(this.split.words, {
      opacity: 0,
      duration: 0.1
    }
    );

    this.gsapTimeLine.to(charSelector, {
      color: '#808080',
      transform: 'scale(1)'
    });


  }

  // hoverEffictAnimation(charSelector: string = '', pSelector: string = '') {
  //   const char = document.getElementById(charSelector);
  //   const text = document.getElementById(pSelector);
  //   // this.split2 = new SplitType(pSelector, { types: 'words' });
  //   if (!char || !text) {
  //     console.warn('Element not found:', charSelector, pSelector);
  //     return;
  //   }
  //   // let split: any;
  //   char.addEventListener("mouseenter", () => {
  //     gsap.to(char, {
  //       scale: 1.5,
  //       color: "#fca61f",
  //       duration: 0.3,
  //       ease: "power2.out"
  //     });
  //     // if (!this.split) {
  //     //   split = new SplitType(text, { types: 'words' });
  //     // }
  //     // if (char.style.opacity != '0') {
  //     this.split = new SplitType(pSelector, { types: 'words' });

  //     gsap.to(this.split.words, {
  //       opacity: 1,
  //       y: 0,
  //       duration: 0.3,
  //       ease: "power2.out"
  //     });
  //     // }
  //   });

  //   char.addEventListener("mouseleave", () => {
  //     gsap.to(char, {
  //       scale: 1,
  //       color: "#808080",
  //       duration: 0.3,
  //       ease: "power2.inOut"
  //     });

  //     gsap.to(this.split.words, {
  //       opacity: 0,
  //       y: 10,
  //       duration: 0.3,
  //       ease: "power2.inOut"
  //     });
  //   });
  // }

}
