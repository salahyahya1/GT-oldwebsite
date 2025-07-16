import { Component, ElementRef } from '@angular/core';
import SplitType from 'split-type';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-grand-story',
  imports: [],
  templateUrl: './grand-story.component.html',
  styleUrl: './grand-story.component.scss'
})
export class GrandStoryComponent {

  timeline!: GSAPTimeline;

  constructor(private el: ElementRef) { }

  ngAfterViewInit() {
    this.initCombinedAnimation();

    gsap.to(window, {
      scrollTo: { y: 1950 },
      duration: 3,    
      ease: 'power2.out'
    });
  }

  initCombinedAnimation() {
    const scrollLength = 8000;

    const sprite = this.el.nativeElement.querySelector('.grand-story-sprite-container');
    const columns = 4;
    const rows = 14;
    const totalFrames = columns * rows;

    this.timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#grandStory',
        start: 'top top',
        end: `+=${scrollLength}`,
        scrub: true,
        pin: true,
        pinType: 'transform',
        onUpdate: (self) => {
          const startOffset = 0.0;
          const endOffset = 1;

          const relativeProgress = gsap.utils.clamp(
            0,
            1,
            (self.progress - startOffset) / (endOffset - startOffset)
          );

          if (relativeProgress >= 0 && relativeProgress <= 1) {
            const currentFrame = Math.floor(relativeProgress * (totalFrames - 1));
            const col = currentFrame % columns;
            const row = Math.floor(currentFrame / columns);
            const x = (col / (columns - 1)) * 100;
            const y = (row / (rows - 1)) * 100;
            sprite.style.backgroundPosition = `${x}% ${y}%`;
          }
        }
      }
    });

    this.firstSectionAnimation();

    this.timeline.to('.grand-story-sprite-container', {
      top: '0%',
      left: '30%',
      duration: 1,
      ease: 'power2.out',
    });

    this.secondSectionAnimation();
  }

  firstSectionAnimation() {
    this.timeline.fromTo('.aboutUsTitle', {
      opacity: 0,
    }, {
      opacity: 1,
    });

    this.timeline.from('.aboutUsTitle', {
      yPercent: 300,
      filter: 'blur(5px)',
      duration: 3,
      ease: 'power2.out',
    });

    this.viewChars(0.5);

    this.animationFun('.char1', '.text1');
    this.animationFun('.char2', '.text2');
    this.animationFun('.char3', '.text3');
    this.animationFun('.char4', '.text4');
    this.animationFun('.char5', '.text5');

    this.timeline.to('.firstSection', {
      yPercent: -100,
      ease: 'power2.out',
    });
  }

  viewChars(duration: number = 1) {
    this.timeline.to('.char1', {
      opacity: 1,
      duration,
      ease: 'power2.out',
    });

    this.timeline.to('.char2', {
      opacity: 1,
      duration,
      ease: 'power2.out',
    });

    this.timeline.to('.char3', {
      opacity: 1,
      duration,
      ease: 'power2.out',
    });

    this.timeline.to('.char4', {
      opacity: 1,
      duration,
      ease: 'power2.out',
    });

    this.timeline.to('.char5', {
      opacity: 1,
      duration,
      ease: 'power2.out',
    });
  }

  animationFun(charSelector: string = '', pSelector: string = '') {
    this.timeline.to(charSelector, {
      color: '#fca61f',
      transform: 'scale(2)',
      duration: 2
    });

    const split = new SplitType(pSelector, { types: 'words' });
    this.timeline.from(split.words, {
      opacity: 0,
      stagger: 0.06,
      duration: 0.5,
      ease: 'power2.out',
    }, "-=0.2");

    this.timeline.to(split.words, {
      opacity: 0,
      duration: 0.1
    });

    this.timeline.to(charSelector, {
      color: '#808080',
      transform: 'scale(1)'
    });
  }

  secondSectionAnimation() {
    this.timeline.to('.secondSection', {
      transform: 'translateY(-0%)',
      duration: 1,
      ease: 'power2.out',
    }, '<');

    this.timeline.from('.grandTechTitle', {
      yPercent: 300,
      filter: 'blur(10px)',
      duration: 2,
      opacity: 0,
      ease: 'power2.out',
    }, '-=2');

    this.timeline.from('.grandTechImage', {
      yPercent: 50,
      filter: 'blur(10px)',
      opacity: 0,
      duration: 3,
      ease: 'power2.out',
    });

    this.timeline.from('.grandTechParagraph', {
      yPercent: 80,
      filter: 'blur(5px)',
      opacity: 0,
      duration: 3,
      ease: 'power2.out',
    });

    this.timeline.from('.grandTechParagraph2', {
      yPercent: 80,
      filter: 'blur(5px)',
      opacity: 0,
      duration: 3,
      ease: 'power2.out',
    });
  }
}