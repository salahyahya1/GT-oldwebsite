import { Component } from '@angular/core';
import { BackgroundVideoComponent } from '../../../../shared/background-video/background-video.component';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-team-family',
  imports: [BackgroundVideoComponent],
  templateUrl: './team-family.component.html',
  styleUrl: './team-family.component.scss'
})
export class TeamFamilyComponent {
  gsapTimeLine!: GSAPTimeline;

  ngAfterViewInit(): void {
    this.initAnimations();
  }
  initAnimations() {
    this.playVideo();

    this.gsapTimeLine = gsap.timeline({
      id: 'teamFamilyTL',
      scrollTrigger: {
        id: 'teamFamilyTrigger',
        trigger: '#teamFamily',
        start: 'top top',
        end: '+=2000',
        scrub: true,
        pin: true,
        pinType: 'transform',
      },
    });

    this.gsapTimeLine.from('#teamFamilyTitle', {
      yPercent: 200,
      filter: 'blur(10px)',
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    });

    this.gsapTimeLine.from('.video-wrapper', {
      yPercent: 20,
      filter: 'blur(10px)',
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    });

    this.gsapTimeLine.to('#teamFamilyTitle', {
      margin: '0 auto 20px',
      duration: 1,
      ease: 'power2.out',
    }, '<');
  }

  playVideo() {
    const video = document.getElementById('teamFamilyVideo') as HTMLVideoElement;
    const playButton = document.getElementById('playButton') as HTMLButtonElement;
    const videoWrapper = document.getElementById('videoWrapper');

    if (video && playButton && videoWrapper) {
      // ✅ زر التشغيل في المنتصف (▶)
      playButton.addEventListener('click', (event) => {
        event.stopPropagation(); // عشان الضغط على الزر نفسه ميتحسبش كضغط على الفيديو

        video.play();
        playButton.classList.add('hidden');
      });

      // ✅ لما المستخدم يضغط على الفيديو نفسه
      videoWrapper.addEventListener('click', () => {
        if (!video.paused) {
          video.pause(); // أوقف الفيديو
          playButton.classList.remove('hidden'); // أظهر الزر ويبقى ظاهر
        }
      });

      // ✅ لو الفيديو وقف أو خلص
      video.addEventListener('pause', () => {
        playButton.classList.remove('hidden');
      });

      video.addEventListener('ended', () => {
        playButton.classList.remove('hidden');
      });
    }
  }
}
