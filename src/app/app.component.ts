import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { Component, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { Section1Component } from './sections/section1/section1.component'
import { Section3Component } from './sections/section3/section3.component';
import { Section4Component } from './sections/section4/section4.component';
import { Section5Component } from './sections/section5/section5.component';
import { Section6Component } from './sections/section6/section6.component';
import { Section7cloneComponent } from './sections/section7clone/section7clone.component';
import { Section8Component } from './sections/section8/section8.component';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { RouterModule } from '@angular/router';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { PlayComponent } from './pages/play/play.component';
import { VideoContainerComponent } from './video-container/video-container.component';
// import { RobotContainerComponent } from './shared/robot-container/robot-container.component';
// import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
@Component({
  selector: 'app-root',
  imports: [RouterModule, VideoContainerComponent, PlayComponent, Section1Component, Section3Component, Section4Component, Section5Component, Section6Component, Section7cloneComponent, Section8Component, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, AfterViewInit {
  currentpath: string = '';
  show: boolean = false;
  showVideo: boolean = false;
  constructor(private activatedRoute: ActivatedRoute, private router: Router,
    private cdf: ChangeDetectorRef) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentpath = event.urlAfterRedirects;
        if (this.currentpath.includes('play')) {
          this.show = true;
          if (this.showVideo) {
            this.showVideo = false;
            this.cdf.detectChanges();
          }
        } else {
          this.show = false;
          this.showVideo = false;
        }
      }
    });
  }

  ngOnInit(): void { }

  title = 'GrandTechnology';
  ngAfterViewInit(): void {

    const smoother = ScrollSmoother.create({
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


    gsap.fromTo("#mainLogo", {
      y: "-25%",
      visibility: "visible",
    }, {
      y: "0%",
      scrollTrigger: {
        trigger: "#section1",
        start: "250% 20%",
        end: "450% 10%",
        // markers: true,
        scrub: true,
        scroller: "#smooth-wrapper"
      },
      visibility: "visible",
      duration: 0.8,
      ease: "power2.inOut",
    });



    // gsap.config({
    //   force3D: true,
    //   autoSleep: 60,
    //   nullTargetWarn: false
    // });

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    const scrollToSection1 = () => {
      const smootherInstance = ScrollSmoother.get();
      const section = document.querySelector('#section12container');

      if (smootherInstance && section) {
        smootherInstance.scrollTo('#section12container', true);
      } else {
        setTimeout(scrollToSection1, 100);
      }
    };

    scrollToSection1();

  }

  showVideoContainerHandler() {
    this.showVideo = !this.showVideo;
  }


}
