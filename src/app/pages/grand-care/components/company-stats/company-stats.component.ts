import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import ScrollTrigger from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import { ExperienceBlockComponent } from '../../../../shared/experience-block/experience-block.component';
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, TextPlugin);

@Component({
  selector: 'app-company-stats',
  imports: [ExperienceBlockComponent, CommonModule],
  templateUrl: './company-stats.component.html',
  styleUrl: './company-stats.component.scss'
})
export class CompanyStatsComponent {

  private ctx!: gsap.Context;
  public section5Timeline!: GSAPTimeline;
  private completedBlocksCount = 0;

  experienceBlocks = [
    { title: '', count: "+50", unit: 'Global Operations', postionOfnumber: 160, lastSlide: false },
    { title: '', count: '+530', unit: 'Workforce', postionOfnumber: 48, lastSlide: false },
    { title: '', count: '+100', unit: 'Happy Clients', postionOfnumber: 55, lastSlide: false },
    { title: '', count: '98%', unit: 'satisfaction rate', postionOfnumber: 48, lastSlide: false },
  ];
  ngAfterViewInit(): void {
    setTimeout(() => {
      this.section5Timeline = gsap.timeline({
        id: 'section5TL',
        scrollTrigger: {
          id: 'section5Trigger',
          trigger: '#section5',
          start: 'top top',
          end: '+=5000 400%',
          scrub: true,
          pin: true,
          // markers: false,
          pinType: 'transform',
          scroller: "#smooth-wrapper",
        }
      });
      this.section5Timeline.fromTo('#section5Text1', {
        opacity: 0,
        yPercent: 100,
        filter: 'blur(20px)',
        clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)',
      }, {
        yPercent: 1,
        filter: 'blur(0px)',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        opacity: 1,
        duration: 0.5,
        ease: 'none',
      });
      this.section5Timeline.fromTo('#section5Text2', {
        opacity: 0,
        yPercent: 100
      }, {
        yPercent: 0,
        opacity: 1,
        // duration: 1,
        duration: 0.7,
        ease: 'power2.inOut',
      }, '<+0.1');
      this.section5Timeline.fromTo('#section5TextContainer', {
        yPercent: 0
      }, {
        yPercent: -150,
        ease: 'power2.inOut',
      });
    });
  }

  onExperienceBlockAnimationDone() {

    this.completedBlocksCount++;
    if (this.completedBlocksCount === this.experienceBlocks.length) {
      this.startAfterBlocksAnimation();
    }
  }

  startAfterBlocksAnimation() {
    this.section5Timeline.fromTo('#section5TextContainer', {
      yPercent: -150,
      opacity: 1
    }, {
      yPercent: -300,
      opacity: 0,
      ease: 'none',
    }, '<-0.2');
  }

  initAnimations() { }

}
