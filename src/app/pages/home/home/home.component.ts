import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { Component, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';

import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { RouterModule } from '@angular/router';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PlayComponent } from '../../play/play.component';
import { VideoContainerComponent } from '../../../video-container/video-container.component';
import { Section1Component } from '../../../sections/section1/section1.component';
import { Section3Component } from '../../../sections/section3/section3.component';
import { Section4Component } from '../../../sections/section4/section4.component';
import { Section5Component } from '../../../sections/section5/section5.component';
import { Section6Component } from '../../../sections/section6/section6.component';
import { Section7Component } from '../../../sections/section7/section7.component';
import { Section7cloneComponent } from '../../../sections/section7clone/section7clone.component';
import { Section8Component } from '../../../sections/section8/section8.component';
import { FooterComponent } from '../../../sections/footer/footer.component';
import { CubeComponent } from '../../../shared/cube-comp/cube/cube.component';
import { CareSrvesisComponent } from '../../../shared/care-srvesis/care-srvesis.component';
import { ScrollSmootherService } from '../../../shared/services/scroll-smoother.service'
import { show_Hide_navANDmenuService } from '../../../shared/services/show-hide-navAndmenu'
@Component({
  selector: 'app-home',
  imports: [
    CareSrvesisComponent,
    RouterModule,
    CommonModule,
    ReactiveFormsModule,
    FooterComponent,
    VideoContainerComponent,
    PlayComponent,
    Section1Component,
    Section3Component,
    Section4Component,
    Section5Component,
    Section6Component,
    Section7Component,
    Section7cloneComponent,
    Section8Component,
    CubeComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  contactForm!: FormGroup;
  @ViewChild('mainLogo') mainLogo!: ElementRef;
  @ViewChild('navbarMenu') navbarMenu!: ElementRef;
  @ViewChild('menuButton') menuButton!: ElementRef;
  currentpath: string = '';
  show: boolean = false;
  showVideo: boolean = false;
  title = 'GrandTechnology';

  visibilityState: 'visible' | 'invisible' = 'visible';


  constructor(private activatedRoute: ActivatedRoute, private router: Router,
    private cdf: ChangeDetectorRef, private fb: FormBuilder, private smootherService: ScrollSmootherService, private visibilityService: show_Hide_navANDmenuService) {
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

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      input1: ['', [Validators.required, Validators.minLength(3)]],
      input2: ['', [Validators.required, Validators.minLength(3)]],
      input3: ['', [Validators.email, Validators.required]],
      input4: ['', [Validators.maxLength(100)]]
    });
    this.visibilityService.visibility$.subscribe(value => {
      this.visibilityState = value;
    });
  }

  sections = [
    { id: 'section4Text2', label: 'About Us', wholeSectionId: "section4" },
    { id: 'section5Text1', label: 'Numbers', wholeSectionId: "section5" },
    { id: 'CircleButton', label: 'Divisions', wholeSectionId: "section6" },
    { id: 'CircleButton2', label: 'Products', wholeSectionId: "Product1Container" },
    { id: 'section8', label: 'Partners', wholeSectionId: "section8" },
  ];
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

    this.smootherService.setSmoother(smoother);
    const dot = document.getElementById('dot-' + this.sections[0].wholeSectionId)?.querySelector('.dot') as HTMLElement;
    const label = document.getElementById('dot-' + this.sections[0].wholeSectionId)?.querySelector('.dot-label') as HTMLElement;
    if (this.sections[0].wholeSectionId == "section4") {
      ScrollTrigger.create({
        trigger: this.sections[0].wholeSectionId,
        start: '-100% center',
        // end: 'bottom center',
        // markers: true,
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
  toggleNavbar() {
    console.log();
    // this.menuButton.nativeElement.textContent = "CLOSE"
    this.menuButton.nativeElement.innerHTML = "<i class='fa fa-close'></i>"
    gsap.to('#navbarMenu', { width: 350, duration: 1 })
    if (this.navbarMenu.nativeElement.clientWidth == 0) {

    } else if (this.navbarMenu.nativeElement.clientWidth == 350 && this.menuButton.nativeElement.innerHTML.includes("fa-close")) {
      this.menuButton.nativeElement.innerHTML = "Menu"
      gsap.to('#navbarMenu', { width: 0, duration: 1 })
    }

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
    this.sections.forEach((section) => {
      const sectionEl = document.getElementById(section.wholeSectionId);
      const dotWrapper = document.getElementById('dot-' + section.wholeSectionId);
      console.log(sectionEl);
      console.log(dotWrapper);
      if (sectionEl && dotWrapper) {
        const dot = dotWrapper.querySelector('.dot') as HTMLElement;
        const label = dotWrapper.querySelector('.dot-label') as HTMLElement;


        if (section.wholeSectionId == "section4") {
          ScrollTrigger.create({
            trigger: this.sections[0].id,
            start: '-100% center',
            end: '+=7050',
            // end: 'bottom center',
            // markers: true,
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
        } else if (section.wholeSectionId == "section5") {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: 'top top',
            end: '+=5000 400%',
            // markers: true,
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
            // markers: true,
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
            // markers: true,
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
            // markers: true,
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


  showVideoContainerHandler() {
    this.showVideo = !this.showVideo;
  }

  ngOnDestroy(): void {
    window.location.reload();
  }
}
