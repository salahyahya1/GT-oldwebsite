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
gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-about-us-page',
  imports: [
    FooterComponent,
    CommonModule,
    OurStoryComponent,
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
  sections = [
    { id: 'grandStory', label: 'Grand Story' },
    { id: 'ceoLetter', label: 'CEO Letter' },
    { id: 'ourMission', label: 'Our Mission' },
    { id: 'vision', label: 'Vision' },
    { id: 'ourValues', label: 'Values' },
    { id: 'teamFamily', label: 'GT Family' },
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

  }

  scrollToSection(sectionId: string) {
    const target = document.getElementById(sectionId);
    if (target) {
      const smoother = (window as any).ScrollSmoother?.get?.();
      if (smoother) {
        // لو ScrollSmoother شغال استخدم scrollTo بتاعه
        smoother.scrollTo(target, true, "top");
      } else {
        // استخدم gsap scrollTo العادي
        gsap.to(window, {
          duration: 1,
          scrollTo: {
            y: target,
            // offsetY: -200
            offsetY: 0
          },
          ease: 'power2.out'
        });
      }
    }

  }

  ngOnDestroy(): void {
    window.location.reload();
  }
}
