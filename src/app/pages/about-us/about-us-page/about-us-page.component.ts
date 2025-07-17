import { Component } from '@angular/core';
import { OurStoryComponent } from '../components/our-story/our-story.component';
import { GrandTechnologyComponent } from '../components/grand-technology/grand-technology.component';
import { TeamFamilyComponent } from '../components/team-family/team-family.component';
import { OurValuesComponent } from '../components/our-values/our-values.component';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { OurMissionComponent } from '../components/our-mission/our-mission.component';
import { GrandStoryComponent } from '../components/grand-story/grand-story.component';
import { CommonModule } from '@angular/common';
import { show_Hide_navANDmenuService } from '../../../shared/services/show-hide-navAndmenu';
import { FooterComponent } from '../../../sections/footer/footer.component';
import gsap from 'gsap';
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

@Component({
  selector: 'app-about-us-page',
  imports: [
    FooterComponent,
    CommonModule,
    // OurStoryComponent,
    GrandTechnologyComponent,
    TeamFamilyComponent,
    OurValuesComponent,
    OurMissionComponent,
    GrandStoryComponent
  ],
  templateUrl: './about-us-page.component.html',
  styleUrl: './about-us-page.component.scss'
})
export class AboutUsPageComponent {

  visibilityState: 'visible' | 'invisible' = 'visible';
  sections: any[] = [
    { id: 'grandStoryMain', label: 'Grand Story', wholeSectionId: 'grandStoryMain' },
    { id: 'ceoLetter', label: 'CEO Letter', wholeSectionId: 'ceoLetter' },
    { id: 'ourMission', label: 'Our Mission', wholeSectionId: 'ourMission' },
    // { id: 'vision', label: 'Vision', wholeSectionId: 'vision' },
    { id: 'ourValuesText1', label: 'Our Values', wholeSectionId: 'ourValues' },
    { id: 'teamFamilyTitle', label: 'GT Family', wholeSectionId: 'teamFamily' },
  ];

  constructor(private visibilityService: show_Hide_navANDmenuService) {
    let x = setTimeout(() => {
      window.location.reload();
    }, 1000);
    clearTimeout(x);
    this.visibilityService.visibility$.subscribe(value => {
      this.visibilityState = value;
    });
  }
  ngAfterViewInit(): void {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.2,
      effects: true,
      normalizeScroll: true,
      ignoreMobileResize: true,
      smoothTouch: 0.1,
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
    console.log(document.getElementById('CircleButton'));

  }

  scrollToSection(sectionId: string) {
    if (sectionId == "ceoLetter") { } else {
      const target = document.getElementById(sectionId);
      if (target) {
        const smoother = (window as any).ScrollSmoother?.get?.();
        if (smoother) {
          smoother.scrollTo(target, true, "top");
        } else {
          gsap.to(window, {
            duration: 1,
            scrollTo: {
              y: target,
              offsetY: 0
            },
            ease: 'power2.out'
          });
        }
      }
      this.sections.forEach((section) => {
        const sectionEl = document.getElementById(section.wholeSectionId);
        const dotWrapper = document.getElementById('dot-' + section.wholeSectionId);
        if (sectionEl && dotWrapper) {
          const dot = dotWrapper.querySelector('.dot') as HTMLElement;
          const label = dotWrapper.querySelector('.dot-label') as HTMLElement;
          // if (section.wholeSectionId == "grandStory") {
          //   ScrollTrigger.create({
          //     trigger: sectionEl,
          //     start: 'top center',
          //     onEnter: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //     },
          //     onEnterBack: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //     },
          //     onLeave: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //     },
          //     onLeaveBack: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //     }
          //   });
          // } else if (section.wholeSectionId == "grandTech") {
          //   ScrollTrigger.create({
          //     trigger: sectionEl,
          //     start: 'top top',
          //     end: '+=5000 bottom',
          //     onEnter: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //     },
          //     onEnterBack: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //     },
          //     onLeave: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //     },
          //     onLeaveBack: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //     }
          //   });
          // } else if (section.wholeSectionId == "ourMission") {
          //   ScrollTrigger.create({
          //     trigger: sectionEl,
          //     start: 'top top',
          //     end: '+=8400 bottom',
          //     onEnter: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //     },
          //     onEnterBack: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //     },
          //     onLeave: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //     },
          //     onLeaveBack: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //     }
          //   });

          // } else if (section.wholeSectionId == "vision") {
          //   ScrollTrigger.create({
          //     trigger: sectionEl,
          //     start: 'top top',
          //     end: '+=6200 bottom',
          //     onEnter: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //       label?.classList.replace('text-white', 'text-black');
          //     },
          //     onEnterBack: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //       label?.classList.replace('text-white', 'text-black');
          //     },
          //     onLeave: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //       label?.classList.replace('text-black', 'text-white');
          //     },
          //     onLeaveBack: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //       label?.classList.replace('text-black', 'text-white');
          //     }
          //   });
          // } else if (section.wholeSectionId == "teamFamilyTitle") {
          //   ScrollTrigger.create({
          //     trigger: sectionEl,
          //     start: 'top top',
          //     end: '+=2500',
          //     onEnter: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //     },
          //     onEnterBack: () => {
          //       dot?.classList.add('scale-[2.5]');
          //       label?.classList.add('opacity-100');
          //     },
          //     onLeave: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //     },
          //     onLeaveBack: () => {
          //       dot?.classList.remove('scale-[2.5]');
          //       label?.classList.remove('opacity-100');
          //     }
          //   });
          // }
        }
      });
    }

  }

  ngOnDestroy(): void {
    window.location.reload();
  }
}
