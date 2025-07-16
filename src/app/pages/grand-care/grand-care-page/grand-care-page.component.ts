import { Component } from '@angular/core';
import { AboutGrandCareComponent } from '../components/about-grand-care/about-grand-care.component';
import { CompanyStatsComponent } from '../components/company-stats/company-stats.component';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { CareSrvesisComponent } from '../../../shared/care-srvesis/care-srvesis.component';
import { OurServicesComponent } from '../components/our-services/our-services.component';
import { FooterComponent } from '../../../sections/footer/footer.component';

@Component({
  selector: 'app-grand-care-page',
  imports: [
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

  ngOnDestroy(): void {
    window.location.reload();
  }

}
