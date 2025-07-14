import { Component, ElementRef, inject } from '@angular/core';
import SplitType from 'split-type';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-our-mission',
  standalone: true,
  templateUrl: './our-mission.component.html',
  styleUrl: './our-mission.component.scss'
})
export class OurMissionComponent {
  el: ElementRef = inject(ElementRef);

  ngAfterViewInit() {
    this.initCombinedAnimation();
  }

  initCombinedAnimation() {
    const scrollLength = 6000;
    const buttonDuration = 1.5;
    const circleStartOffset = 0.15;
    const circleDuration = 0.75;

    const sprite = this.el.nativeElement.querySelector('.sprite-container');
    const columns = 4;
    const rows = 20;
    const totalFrames = columns * rows;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#ourMission',
        start: 'top top',
        end: `+=${scrollLength}`,
        scrub: true,
        pin: true,
        pinType: 'transform',
        onUpdate: (self) => {
          const startOffset = 0.45;
          const endOffset = 1.0;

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

    // زر "Our Mission"
    timeline.fromTo(".svg-button-wrapper", {
      yPercent: 500,
      filter: 'blur(10px)',
    }, {
      yPercent: 200,
      filter: 'blur(0px)',
      ease: 'none',
      duration: buttonDuration
    });

    timeline.fromTo(".svgBorderRect", {
      strokeDasharray: 500,
      strokeDashoffset: 500,
    }, {
      strokeDashoffset: 250,
      ease: 'none',
      duration: buttonDuration
    }, `<`);

    timeline.fromTo(".CircleButton", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: circleDuration
    }, `<+${circleStartOffset}`);

    timeline.fromTo(".svgBorderRect", {
      strokeDashoffset: 250,
    }, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 2
    }, '>');
    timeline.fromTo(".svg-button-wrapper", {
      yPercent: 200,
    }, {
      yPercent: -150,
      ease: 'none',
      duration: buttonDuration
    }, '>');

    gsap.set('#CareSrvesText1', { opacity: 0 });

    timeline.fromTo('#CareSrvesText1', {
      yPercent: 0,
      autoAlpha: 0,
      filter: 'blur(10px)',
    }, {
      filter: 'blur(0px)',
      yPercent: -573,
      autoAlpha: 1,
      duration: 1.5
    }, '<+0.1');

    timeline.fromTo('#CareSrvesText1', {
      xPercent: 0,
    }, {
      xPercent: -120,
      duration: 2
    }, '>');
    timeline.from('#CareSrvesText1', {
      yPercent: -573,
      duration: 0.5,
      ease: 'none',
    });

    // first section text
    const split = new SplitType('.firstText', { types: 'words' });
    timeline.from(split.words, {
      yPercent: 0,
      opacity: 0,
      stagger: 0.06,
      duration: 1,
      ease: 'power2.out',
    }, "-=0.2");

    timeline.to('.firstContent', {
      yPercent: -100,
      duration: 2,
    });

    // second section
    timeline.from('.second-content h1', {
      yPercent: 150,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    });

    timeline.from('.second-content p', {
      yPercent: 20,
      opacity: 0,
      duration: 2,
      ease: 'power2.out',
    });

    // second section
    timeline.to('.second-content', {
      yPercent: -100,
      transform: 'scale(0.5)',
      opacity: 0,
      duration: 2,
      ease: 'power2.out',
    });
  }
}