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
  private videoElement!: HTMLVideoElement;
  el: ElementRef = inject(ElementRef);

  ngAfterViewInit() {
    this.videoElement = this.el.nativeElement.querySelector('video');

    this.videoElement.addEventListener('loadedmetadata', () => {
      this.initCombinedAnimation();
    });

    // أوقف التشغيل التلقائي
    this.videoElement.pause();
  }

  initCombinedAnimation() {
    const realVideoDuration = this.videoElement.duration;
    const fakeDuration = 5;
    const scrollLength = 4000;

    const buttonDuration = 1.5;
    const circleStartOffset = 0.15;
    const circleDuration = 0.75;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#ourMission',
        start: 'top top',
        end: `+=${scrollLength}`,
        scrub: true,
        pin: true,
        pinType: 'transform',
        onUpdate: (self) => {
          const totalScrollProgress = self.progress;

          // خلي الفيديو يشتغل لما نوصل 50% من التايملاين
          const videoStartAt = 0.55; // من نصف التايملاين
          const videoEndAt = 1.0;   // لحد نهاية التايملاين

          if (totalScrollProgress >= videoStartAt && totalScrollProgress <= videoEndAt) {
            const localProgress = (totalScrollProgress - videoStartAt) / (videoEndAt - videoStartAt);
            const mappedTime = localProgress * fakeDuration;

            if (!isNaN(realVideoDuration)) {
              const realTime = (mappedTime / fakeDuration) * realVideoDuration;
              this.videoElement.currentTime = realTime;
            }
          }
        }
      }
    });

    // Start animation elements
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


    //first section
    const split = new SplitType('.firstText', { types: 'words' });
    timeline.from(split.words, {
      yPercent: 0,
      opacity: 0,
      stagger: 0.06,
      duration: 0.5,
      ease: 'power2.out',
    }, "-=0.2");

    timeline.to('.firstContent', {
      yPercent: -100,
      duration: 2,
    });


    //second section
    timeline.from('.second-content h1', {
      yPercent: 150,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
    });

    timeline.from('.second-content p', {
      yPercent: 30,
      opacity: 0,
      duration: 2,
      ease: 'power2.out',
    });

  }
}