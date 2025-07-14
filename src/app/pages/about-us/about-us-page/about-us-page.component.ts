import { Component } from '@angular/core';
import { OurStoryComponent } from '../components/our-story/our-story.component';
import { GrandTechnologyComponent } from '../components/grand-technology/grand-technology.component';
import { TeamFamilyComponent } from '../components/team-family/team-family.component';
import { OurValuesComponent } from '../components/our-values/our-values.component';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { OurMissionComponent } from '../components/our-mission/our-mission.component';
import { GrandStoryComponent } from '../components/grand-story/grand-story.component';
@Component({
  selector: 'app-about-us-page',
  imports: [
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
  constructor() {
    let x = setTimeout(() => {
      window.location.reload();
    }, 1000);
    clearTimeout(x)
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

  ngOnDestroy(): void {
    window.location.reload();
  }
}
