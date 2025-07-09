import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { Component, OnInit, AfterViewInit, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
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
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { FooterComponent } from './sections/footer/footer.component'
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CubeComponent } from './shared/cube-comp/cube/cube.component'
// import { RobotContainerComponent } from './shared/robot-container/robot-container.component';
// import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);
@Component({
  selector: 'app-root',
  imports: [RouterModule, ReactiveFormsModule, CubeComponent, FooterComponent, VideoContainerComponent, PlayComponent, Section1Component, Section3Component, Section4Component, Section5Component, Section6Component, Section7cloneComponent, Section8Component, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, AfterViewInit {
  contactForm!: FormGroup;
  @ViewChild('mainLogo') mainLogo!: ElementRef;
  @ViewChild('navbarMenu') navbarMenu!: ElementRef;
  @ViewChild('menuButton') menuButton!: ElementRef;
  currentpath: string = '';
  show: boolean = false;
  showVideo: boolean = false;
  constructor(private activatedRoute: ActivatedRoute, private router: Router,
    private cdf: ChangeDetectorRef, private fb: FormBuilder) {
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
  }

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


    // gsap.fromTo("#mainLogo", {
    //   y: "-25%",
    //   visibility: "visible",
    // }, {
    //   y: "0%",
    //   scrollTrigger: {
    //     trigger: "#section1",
    //     start: "250% 20%",
    //     end: "450% 10%",
    //     // markers: true,
    //     scrub: true,
    //     scroller: "#smooth-wrapper"
    //   },
    //   visibility: "visible",
    //   duration: 0.8,
    //   ease: "power2.inOut",
    // });



    // gsap.config({
    //   force3D: true,
    //   autoSleep: 60,
    //   nullTargetWarn: false
    // });

    // if ('scrollRestoration' in history) {
    //   history.scrollRestoration = 'manual';
    // }

    // const scrollToSection1 = () => {
    //   const smootherInstance = ScrollSmoother.get();
    //   const section = document.querySelector('#section12container');

    //   if (smootherInstance && section) {
    //     smootherInstance.scrollTo('#section12container', true);
    //   } else {
    //     setTimeout(scrollToSection1, 100);
    //   }
    // };

    // scrollToSection1();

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
    console.log(this.navbarMenu.nativeElement.clientWidth);

    // this.navbarMenu.nativeElement.classList.replace('w-[0px]', 'w-[500px]');
    // console.log(this.mainLogo);
  }

  sections = [
    { id: 'section1', label: 'Section 1' },
    // { id: 'section2', label: 'Section 2' },
    { id: 'section3', label: 'Section 3' },
    { id: 'section4', label: 'Section 4' },
    { id: 'section5', label: 'Section 5' },
    { id: 'section6', label: 'Section 6' },
    { id: 'section7', label: 'Section 7' },
    { id: 'section8', label: 'Section 8' },
    { id: 'Footer', label: 'Footer' },
  ];

  // scrollToSection(sectionId: string) {
  //   const target = document.getElementById(sectionId);
  //   if (target) {
  //     const smoother = (window as any).ScrollSmoother?.get?.();
  //     if (smoother) {
  //       smoother.scrollTo(target);
  //     } else {
  //       target.scrollIntoView({ behavior: "smooth" });
  //     }
  //   }
  // }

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



  showVideoContainerHandler() {
    this.showVideo = !this.showVideo;
  }



  formVisible = false;

  openForm() {
    this.formVisible = true;
  }

  closeForm() {
    this.formVisible = false;
  }
  onSubmit(event: Event) {
    event.preventDefault();
    if (this.contactForm.valid) {
      const formData = this.contactForm.value;
      console.log('Form Data:', formData);


      this.contactForm.reset();
      this.closeForm();
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
