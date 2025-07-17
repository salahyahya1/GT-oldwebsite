import { Component } from '@angular/core';
import { AboutGrandCareComponent } from '../components/about-grand-care/about-grand-care.component';
import { CompanyStatsComponent } from '../components/company-stats/company-stats.component';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { CareSrvesisComponent } from '../../../shared/care-srvesis/care-srvesis.component';
import { OurServicesComponent } from '../components/our-services/our-services.component';
import { FooterComponent } from '../../../sections/footer/footer.component';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-grand-care-page',
  imports: [
    CommonModule,
    FooterComponent,
    AboutGrandCareComponent,
    CompanyStatsComponent,
    CareSrvesisComponent,
    OurServicesComponent
  ],
  templateUrl: './grand-care-page.component.html',
  styleUrl: './grand-care-page.component.scss'
})
export class GrandCarePageComponent {

  visibilityState: 'visible' | 'invisible' = 'visible';
  sections = [
    { id: 'grandCare', label: 'Grand Care', wholeSectionId: "grandCare" },
    { id: 'section5Text2', label: 'Numbers', wholeSectionId: "section5Text2" },
    { id: 'text1', label: 'Why Grand Care', wholeSectionId: "text1" },
    { id: 'CircleButton', label: 'Services', wholeSectionId: "CircleButton" }
  ];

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
      ScrollTrigger.refresh();
    });

  }

  scrollToSection(sectionId: string) {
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

        if (section.wholeSectionId == "section1") {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: 'top center',
            onEnter: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
            },
            onEnterBack: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
            },
            onLeave: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
            },
            onLeaveBack: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
            }
          });
        } else if (section.wholeSectionId == "section5Text2") {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: 'top top',
            end: '+=5000 400%',
            onEnter: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
            },
            onEnterBack: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
            },
            onLeave: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
            },
            onLeaveBack: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
            }
          });
        } else if (section.wholeSectionId == "section6") {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: 'top top',
            end: '+=8400 bottom',
            onEnter: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
            },
            onEnterBack: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
            },
            onLeave: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
            },
            onLeaveBack: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
            }
          });

        } else if (section.wholeSectionId == "Product1Container") {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: 'top top',
            end: '+=6200 bottom',
            onEnter: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
              label?.classList.replace('text-white', 'text-black');
            },
            onEnterBack: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
              label?.classList.replace('text-white', 'text-black');
            },
            onLeave: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
              label?.classList.replace('text-black', 'text-white');
            },
            onLeaveBack: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
              label?.classList.replace('text-black', 'text-white');
            }
          });
        } else if (section.wholeSectionId == "section8") {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: 'top top',
            end: '+=2500',
            onEnter: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
            },
            onEnterBack: () => {
              dot?.classList.add('scale-[2.5]');
              label?.classList.add('opacity-100');
            },
            onLeave: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
            },
            onLeaveBack: () => {
              dot?.classList.remove('scale-[2.5]');
              label?.classList.remove('opacity-100');
            }
          });
        }
      }
    });
  }

  ngOnDestroy(): void {
    window.location.reload();
  }

}
