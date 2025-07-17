import { Component, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import gsap from 'gsap';
import { CommonModule } from '@angular/common';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ReadButtonComponent } from '../../read-button/read-button.component';
import { DrowerButtonComponent } from '../../drower-button/drower-button.component';
import { AnimatedSequenceComponent } from '../../shared/animated-sequence/animated-sequence.component';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import { ScrollSmootherService } from '../../shared/services/scroll-smoother.service'
import { show_Hide_navANDmenuService } from '../../shared/services/show-hide-navAndmenu'
import { ProductDrawerBrainiacsComponent } from './drawers/product-drawer-brainiacs/product-drawer-brainiacs.component';
import { ProductDrawerIncentifyComponent } from './drawers/product-drawer-incentify/product-drawer-incentify.component';
@Component({
  selector: 'app-section7',
  standalone: true,
  imports: [
    CommonModule,
    ReadButtonComponent,
    DrowerButtonComponent,
    AnimatedSequenceComponent,
    VideoBackgroundComponent
  ],
  templateUrl: './section7.component.html',
  styleUrl: './section7.component.scss'
})
export class Section7Component {
  showDrawer = false;
  drawerComponent: any = null;
  currentDrawer!: number;
  constructor(private smootherService: ScrollSmootherService, private visibilityService: show_Hide_navANDmenuService) { }
  public section7Timeline!: GSAPTimeline;
  private completedBlocksCount = 0;
  ProductId = 0;
  show = 0;
  productName!: "Brainiacs" | "fantasy"
  selectedProductId: number | null = null;
  @ViewChild('drawer1') drawer1Ref!: ElementRef;
  @ViewChild('drawer4') drawer4Ref!: ElementRef;
  @ViewChild('ProductsTrigger', { static: true }) ProductsTrigger!: ElementRef;
  @ViewChild('section7') section7!: ElementRef;
  @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;
  videoPath: string = './website materials/footages/footage3.mp4';
  @ViewChild('leftSideDrawer1', { static: false }) leftSideDrawerRef1!: ElementRef<HTMLImageElement>;
  @ViewChild('leftSideDrawer4', { static: false }) leftSideDrawerRef4!: ElementRef<HTMLImageElement>;

  @ViewChild('sprite', { static: true }) spriteRef!: ElementRef;
  @ViewChild('sequence1', { static: true }) sequence1!: ElementRef;
  @ViewChild('myIcon', { static: true }) myIcon!: ElementRef<SVGElement>;
  @ViewChild(VideoBackgroundComponent) videoComponent!: VideoBackgroundComponent;



  public sections = [
    { bgUrl: './website materials/Divisions/divisions-01.jpg', text: 'Delivering complete telecom and IT solutions from design to support, empowering clients to stay ahead with optimized solutions.', logo: './website materials/logos/GT LOGOS All Divisions (2)-01.png' },
    { bgUrl: './website materials/Divisions/divisions-02.jpg', text: 'Your trusted partner in managing content and growing your digital presence.', logo: './website materials/logos/grand networks.png' },
    { bgUrl: './website materials/Divisions/divisions-03.jpg', text: 'Empowering businesses with tailored outsourcing solutions across IT, finance, HR, and more.', logo: './website materials/logos/GT LOGOS All Divisions (2)-03.png' },

    { bgUrl: './website materials/Divisions/divisions-04.jpg', text: 'Your growth partner in the digital space. We help brands connect, engage, and grow across digital platforms with measurable impact as we craft marketing solutions that deliver real results.', logo: './website materials/logos/GT LOGOS All Divisions (2)-04.png' },
    { bgUrl: './website materials/Divisions/divisions-05.jpg', text: 'Grand Entertainment is a specialized company in the field of visual and musical production, adhering to worldwide industry standards.', logo: './website materials/logos/GT LOGOS All Divisions (2)-05.png' },

    { bgUrl: './website materials/Divisions/divisions-06.jpg', text: 'Empowering businesses with innovative, scalable technology tailored to meet their unique goals and challenges.', logo: './website materials/logos/GT LOGOS All Divisions (2)-06.png' },
    { bgUrl: './website materials/Divisions/divisions-07.jpg', text: 'Grand Retail is a forward-thinking division of Grand Technology, focused on transforming the retail landscape through innovation and strategic growth.', logo: './website materials/logos/GT LOGOS All Divisions (2)-07.png' },

    { bgUrl: './website materials/Divisions/divisions-08.jpg', text: 'Bringing the best in mobile entertainment to telecom users worldwide.', logo: './website materials/logos/GT LOGOS All Divisions (2)-08.png' },
    { bgUrl: './website materials/Divisions/divisions-09.jpg', text: 'anything is possible with the proper dedication and planning.Our team is trained to help clients reach their ultimate goals and full potential.', logo: './website materials/logos/GT LOGOS All Divisions (2)-09.png' },
    { bgUrl: './website materials/Divisions/white-background-14532158163GC.jpg', text: '', logo: '' }
  ];
  currentImageUrl1: string = '/website materials/products images/funtasy last.png';

  currentImageUrl2: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
  currentImageUrl3: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
  currentImageUrl4: string = '/website materials/products images/Nested-Sequence.png';
  // currentImageUrl5: string = '/website materials/products images/ezgif-275d36edaea1f0.png';
  // currentImageUrl5: string = '/website materials/products images/spritesheet-sare3sar2-01.png';
  currentImageUrl5: string = '/website materials/products images/spritesheet-sare4.png';

  currentImageUrl6: string = '/website materials/products images/PLAYIT2-red.png';
  currentImageUrl7: string = '/website materials/products images/etmn-ss2-01.png';


  ngAfterViewInit(): void {
    const [animated1, animated2, animated3, animated4, animated5, animated6, animated7] = this.animatedSequences.toArray();
    gsap.registerPlugin(ScrollTrigger);

    // Batch initial GSAP sets for better performance
    const initialElements = [
      '#productText', '#productText2', '#productText3', '#productText4',
      '#productText5', '#productText6', '#productText7',
      '#productLogo', '#productLogo2', '#productLogo3', '#productLogo4',
      '#productLogo5', '#productLogo6', '#productLogo7'
    ];

    gsap.set(initialElements, { autoAlpha: 0 });

    const buttonDuration = 1;
    const borderStartDuration = buttonDuration;
    const circleStartOffset = 0.15;
    const circleDuration = 0.75;

    let introTL = gsap.timeline();
    ScrollTrigger.create({
      id: 'introTrigger',
      trigger: '#section7',
      start: 'top top',
      end: '+=2000',
      scrub: true,
      pin: true,
      scroller: '#smooth-wrapper',
      animation: introTL,
    })

    introTL.fromTo("#whiteOverlay", {
      opacity: 1,
    }, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.out"
    });

    introTL.fromTo(".svg-button-wrapper2", {
      yPercent: 500,
      filter: 'blur(10px)'
    }, {
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'none',
      duration: 1.5
    });

    introTL.fromTo("#svgBorderRect2", {
      strokeDasharray: 500,
      strokeDashoffset: 500
    }, {
      strokeDashoffset: 250,
      ease: 'none',
      duration: 1.5
    }, '<');

    introTL.fromTo("#CircleButton2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)'
    }, {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0)',
      ease: 'none',
      duration: 0.75
    }, '<+0.15');

    introTL.fromTo("#svgBorderRect2", {
      strokeDashoffset: 250
    }, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 2
    }, '>');

    introTL.fromTo("#section7Text1", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)'
    }, {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0)',
      ease: 'none',
      duration: 1
    }, '<');

    introTL.fromTo("#section7Text2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: 1
    }, '<1');

    introTL.fromTo(".svg-button-wrapper2", {
      yPercent: 0
    }, {
      yPercent: -500,
      filter: 'blur(10px)',
      ease: 'none',
      duration: 0.3
    }, '>');

    introTL.fromTo("#section7Text", {
      yPercent: 0
    }, {
      yPercent: -400,
      filter: 'blur(10px)',
      ease: 'none',
      duration: 1,
      onStart: () => {
        setTimeout(() => {
          gsap.set("#Product1Container", { zIndex: 2, backgroundColor: "white" })
        }, 1000);
      },
      onComplete: () => {
        this.videoPath = "";


      },
      onReverseComplete: () => {
        gsap.set("#Product1Container", { zIndex: 0, backgroundColor: "transparent" })
        this.videoPath = './website materials/footages/footage3.mp4';

      }
    }, '<');

    this.section7Timeline = gsap.timeline({
      id: 'section7TL',
      scrollTrigger: {
        id: 'section7Trigger',
        trigger: '#section7',
        start: () => {
          return "-=1";
        },
        end: '+=6000',
        scrub: true,
        pin: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper",
        // onEnter: () => {
        //   gsap.set("#Product1Container", { zIndex: 2, backgroundColor: "white" })
        // },
        // onLeave: () => {
        //   this.disableClickEvent();
        // },
        // onEnterBack: () => {
        //   this.enableClickEvent();
        // },
        // onLeaveBack: () => {
        //   this.disableClickEvent();
        // },
      }
      // , onStart: () => {
      //   gsap.set("#Product1Container", { zIndex: 2, backgroundColor: "white" })
      // }
      // , onReverseComplete: () => {
      //   gsap.set("#Product1Container", { zIndex: 0, backgroundColor: "transparent" })
      // }
    });

    // Optimized product triggers with reduced redundancy
    this.createProductTriggers(animated1, animated2, animated3, animated4, animated5, animated6, animated7);



  }

  private createProductTriggers(animated1: any, animated2: any, animated3: any, animated4: any, animated5: any, animated6: any, animated7: any) {
    const productConfigs = [
      {
        id: 'product1Trigger',
        trigger: "#Product1Container",
        start: "250% top",
        end: "360% 10%",
        animated: animated1,
        textId: "#productText",
        logoId: "#productLogo",
        show: 1
      },
      {
        id: 'product2Trigger',
        trigger: "#Product2Container",
        start: "365% top",
        end: "435% 10%",
        animated: animated2,
        textId: "#productText2",
        logoId: "#productLogo2",
        show: 0
      },
      {
        id: 'product3Trigger',
        trigger: "#Product3Container",
        start: "440% top",
        end: "510% 10%",
        animated: animated3,
        textId: "#productText3",
        logoId: "#productLogo3",
        show: 0
      },
      {
        id: 'product4Trigger',
        trigger: "#Product4Container",
        start: "510% top",
        end: "580% 10%",
        animated: animated4,
        textId: "#productText4",
        logoId: "#productLogo4",
        show: 0
      },
      {
        id: 'product5Trigger',
        trigger: "#Product5Container",
        start: "585% top",
        end: "655% 10%",
        animated: animated5,
        textId: "#productText5",
        logoId: "#productLogo5",
        show: 0
      },
      {
        id: 'product6Trigger',
        trigger: "#Product6Container",
        start: "660% top",
        end: "730% 10%",
        animated: animated6,
        textId: "#productText6",
        logoId: "#productLogo6",
        show: 0
      },
      {
        id: 'product7Trigger',
        trigger: "#Product7Container",
        start: "735% top",
        end: "805% 10%",
        animated: animated7,
        textId: "#productText7",
        logoId: "#productLogo7",
        show: 0
      }
    ];

    productConfigs.forEach((config, index) => {
      let logoDone = false;
      let forwardDone = false;

      const ShowText = () => {
        const trigger = ScrollTrigger.getById(config.id);
        if (logoDone && forwardDone && trigger?.isActive) {
          gsap.fromTo(config.textId, {
            yPercent: 30,
            autoAlpha: 0
          }, {
            yPercent: 20,
            autoAlpha: 1,
            duration: 0.4 // Reduced from 0.5
          });
        }
      };

      ScrollTrigger.create({
        id: config.id,
        trigger: config.trigger,
        start: config.start,
        end: config.end,
        scrub: false,
        scroller: "#smooth-wrapper",
        onEnter: () => {
          if (config.show === 1) {
            this.show = 1;
            // this.enableClickEvent();
          }

          this.hideAllProductVisuals();
          logoDone = false;
          forwardDone = false;

          // Hide previous animation if not first
          if (index > 0) {
            const prevConfig = productConfigs[index - 1];
            prevConfig.animated.playReverseAnimation();
            prevConfig.animated.hideproduct();
          }
          gsap.set(config.trigger, { zIndex: 2 });
          productConfigs.forEach((c, i) => {
            if (i !== index) {
              gsap.set(c.trigger, { zIndex: 0 });
            }
          });
          config.animated.playForwardAnimation().then(() => {
            forwardDone = true;
            ShowText();
          });

          gsap.fromTo(config.logoId, {
            yPercent: 0,
            filter: 'blur(5px)',
            autoAlpha: 0
          }, {
            autoAlpha: 1,
            filter: 'blur(0px)',
            yPercent: 30,
            duration: 0.4, // Reduced from 0.5
            delay: 0.4, // Reduced from 0.5
            ease: 'none',
            onComplete: () => {
              logoDone = true;
              ShowText();
            }
          });
        },
        onLeave: () => {
          config.animated.hideproduct();
          gsap.set([config.textId, config.logoId], {
            autoAlpha: 0,
            yPercent: 0,
          });
        },
        onLeaveBack: () => {
          config.animated.hideproduct();
          gsap.set([config.textId, config.logoId], {
            autoAlpha: 0,
            yPercent: 0,
          });
        },
        onEnterBack: () => {
          config.animated.playForwardAnimation();
          config.animated.showproduct();
          gsap.set([config.textId, config.logoId], {
            autoAlpha: 1,
            filter: 'blur(0px)',
          });

          gsap.set(config.trigger, { zIndex: 2 });
          productConfigs.forEach((c, i) => {
            if (i !== index) {
              gsap.set(c.trigger, { zIndex: 0 });
            }
          });
        }
      });
    });
  }


  private hideAllProductVisuals = () => {
    const elements = [
      '#productText', '#productText2', '#productText3', '#productText4',
      '#productText5', '#productText6', '#productText7',
      '#productLogo', '#productLogo2', '#productLogo3', '#productLogo4',
      '#productLogo5', '#productLogo6', '#productLogo7',
    ];

    gsap.killTweensOf(elements);
    gsap.set(elements, {
      autoAlpha: 0,
      yPercent: 0,
    });
  };


  openDrawer(productId: number) {
    this.currentDrawer = productId
    if (productId == 1) {
      this.visibilityService.setVisibility('invisible');
      gsap.set("#readButton", { display: 'none' })
      this.show = 0

      setTimeout(() => {
        if (this.drawer1Ref) {
          gsap.to(this.drawer1Ref.nativeElement, {
            xPercent: -100,
            duration: 0.8,
            ease: "power3.out", onComplete: () => {

              this.initDrawer1ScrollTrigger();
              console.log("dbbb");

            }

          });
        }
      });

      // this.show = 0;
      this.selectedProductId = productId;

      // // امنع سكرول الصفحة
      document.body.style.overflow = 'hidden';
      const smoother = this.smootherService.getSmoother();

      smoother.paused(true);
      console.log("drawer1Ref");


    } else if (productId == 4) {
      this.visibilityService.setVisibility('invisible');
      gsap.set("#readButton", { display: 'none' })
      this.show = 0

      // setTimeout(() => {
      //   if (this.drawer4Ref) {
      //     gsap.to(this.drawer4Ref.nativeElement, {
      //       xPercent: 0,
      //       duration: 0.8,
      //       ease: "power3.out"
      //     });
      //   }
      // });
      setTimeout(() => {
        if (this.drawer4Ref) {
          gsap.to(this.drawer4Ref.nativeElement, {
            xPercent: 0,
            duration: 0.8,
            ease: "power3.out", onComplete: () => {

              this.initDrawer4ScrollTrigger();

            }

          });
        }
      });

      // this.show = 0;
      this.selectedProductId = productId;

      // // امنع سكرول الصفحة
      document.body.style.overflow = 'hidden';
      const smoother = this.smootherService.getSmoother();

      smoother.paused(true);
      console.log("drawer4Ref");
    }

  }



  initDrawer1ScrollTrigger() {
    // console.log("changed");
    if (!this.leftSideDrawerRef1) return;
    console.log("changed");
    ScrollTrigger.create({
      trigger: '.drawer1-section3',
      start: 'top center',
      end: 'bottom center',
      scroller: '#drawer1ScrollContainer',
      onEnter: () => {
        const image = this.leftSideDrawerRef1.nativeElement;
        image.src =
          './products/FUNTASY/mockups/mockup-funtasy-2.jpg';
        image.classList.remove('translate-x-[-378px]')
        image.classList.remove('translate-y-[-81px]')
        image.classList.add('w-[30%]')
      },
      onLeaveBack: () => {
        const image = this.leftSideDrawerRef1.nativeElement;
        image.src =
          './products/FUNTASY/mockups/mockup-funtasy-1.jpg';
        image.classList.add('translate-x-[-378px]')
        image.classList.add('translate-y-[-81px]')
        image.classList.remove('w-[30%]')
        // image.classList.remove('translate-x-[-378px] translate-y-[-81px]')
      },
      // scroller: '#smooth-wrapper',
      // markers: true,
    });

  }
  initDrawer4ScrollTrigger() {
    // console.log("changed");
    if (!this.leftSideDrawerRef4) return;
    console.log("changed");
    ScrollTrigger.create({
      trigger: '.drawer4-section3',
      start: 'top center',
      end: 'bottom center',
      // markers: true,
      scroller: '#drawer4ScrollContainer',
      onEnter: () => {
        const image = this.leftSideDrawerRef4.nativeElement;
        image.src =
          './products/brainiacs/MOCKUPS/MOCKUP (1).jpg';
        image.classList.remove('translate-x-[-378px]')
        image.classList.remove('translate-y-[-81px]')
        image.classList.add('translate-x-[-396px]')
        image.classList.add('translate-y-[-50px]')
        image.classList.add('w-[80%]')

      },
      onLeaveBack: () => {
        const image = this.leftSideDrawerRef4.nativeElement;
        image.src =
          './products/brainiacs/MOCKUPS/MOCKUP (2).jpg';
        image.classList.add('translate-x-[-378px]')
        image.classList.add('translate-y-[-81px]')
        image.classList.remove('translate-x-[-396px]')
        image.classList.remove('translate-y-[-50px]')
        image.classList.remove('w-[80%]')
      },
      // scroller: '#smooth-wrapper',
      // markers: true,
    });

  }

  closeDrawer(productId: number) {
    document.body.style.overflow = 'auto';
    gsap.set("#readButton", { display: 'block' });
    this.show = 1;
    this.selectedProductId = null;
    if (this.drawer1Ref) {
      gsap.to(this.drawer1Ref.nativeElement, {
        xPercent: 100,
        duration: 0.8,
        ease: "power3.out"
      });
    }
    if (this.drawer4Ref) {
      gsap.to(this.drawer4Ref.nativeElement, {
        xPercent: 100,
        duration: 0.8,
        ease: "power3.out"
      });
    }

    const smoother = this.smootherService.getSmoother();
    smoother.paused(false);
    this.visibilityService.setVisibility('visible');

  }

}







// import { Component, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
// import gsap from 'gsap';
// import { CommonModule } from '@angular/common';
// import ScrollTrigger from 'gsap/ScrollTrigger';
// import { ReadButtonComponent } from '../../read-button/read-button.component';
// import { DrowerButtonComponent } from '../../drower-button/drower-button.component';
// import { AnimatedSequenceComponent } from '../../shared/animated-sequence/animated-sequence.component';
// import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
// import { ScrollSmootherService } from '../../shared/services/scroll-smoother.service'
// import { show_Hide_navANDmenuService } from '../../shared/services/show-hide-navAndmenu'
// import { ProductDrawerBrainiacsComponent } from './drawers/product-drawer-brainiacs/product-drawer-brainiacs.component';
// import { ProductDrawerIncentifyComponent } from './drawers/product-drawer-incentify/product-drawer-incentify.component';
// @Component({
//   selector: 'app-section7',
//   standalone: true,
//   imports: [
//     CommonModule,
//     ReadButtonComponent,
//     DrowerButtonComponent,
//     AnimatedSequenceComponent,
//     VideoBackgroundComponent
//   ],
//   templateUrl: './section7.component.html',
//   styleUrl: './section7.component.scss'
// })
// export class Section7Component {
//   showDrawer = false;
//   drawerComponent: any = null;

//   constructor(private smootherService: ScrollSmootherService, private visibilityService: show_Hide_navANDmenuService) { }
//   public section7Timeline!: GSAPTimeline;
//   private completedBlocksCount = 0;
//   ProductId = 0;
//   show = 0;
//   selectedProductId: number | null = null;
//   @ViewChild('ProductsTrigger', { static: true }) ProductsTrigger!: ElementRef;
//   @ViewChild('section7') section7!: ElementRef;
//   @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;
//   videoPath: string = './website materials/footages/footage3.mp4';





//   public sections = [
//     { bgUrl: './website materials/Divisions/divisions-01.jpg', text: 'Delivering complete telecom and IT solutions from design to support, empowering clients to stay ahead with optimized solutions.', logo: './website materials/logos/GT LOGOS All Divisions (2)-01.png' },
//     { bgUrl: './website materials/Divisions/divisions-02.jpg', text: 'Your trusted partner in managing content and growing your digital presence.', logo: './website materials/logos/grand networks.png' },
//     { bgUrl: './website materials/Divisions/divisions-03.jpg', text: 'Empowering businesses with tailored outsourcing solutions across IT, finance, HR, and more.', logo: './website materials/logos/GT LOGOS All Divisions (2)-03.png' },

//     { bgUrl: './website materials/Divisions/divisions-04.jpg', text: 'Your growth partner in the digital space. We help brands connect, engage, and grow across digital platforms with measurable impact as we craft marketing solutions that deliver real results.', logo: './website materials/logos/GT LOGOS All Divisions (2)-04.png' },
//     { bgUrl: './website materials/Divisions/divisions-05.jpg', text: 'Grand Entertainment is a specialized company in the field of visual and musical production, adhering to worldwide industry standards.', logo: './website materials/logos/GT LOGOS All Divisions (2)-05.png' },

//     { bgUrl: './website materials/Divisions/divisions-06.jpg', text: 'Empowering businesses with innovative, scalable technology tailored to meet their unique goals and challenges.', logo: './website materials/logos/GT LOGOS All Divisions (2)-06.png' },
//     { bgUrl: './website materials/Divisions/divisions-07.jpg', text: 'Grand Retail is a forward-thinking division of Grand Technology, focused on transforming the retail landscape through innovation and strategic growth.', logo: './website materials/logos/GT LOGOS All Divisions (2)-07.png' },

//     { bgUrl: './website materials/Divisions/divisions-08.jpg', text: 'Bringing the best in mobile entertainment to telecom users worldwide.', logo: './website materials/logos/GT LOGOS All Divisions (2)-08.png' },
//     { bgUrl: './website materials/Divisions/divisions-09.jpg', text: 'anything is possible with the proper dedication and planning.Our team is trained to help clients reach their ultimate goals and full potential.', logo: './website materials/logos/GT LOGOS All Divisions (2)-09.png' },
//     { bgUrl: './website materials/Divisions/white-background-14532158163GC.jpg', text: '', logo: '' }
//   ];
//   currentImageUrl1: string = '/website materials/products images/funtasy last.png';

//   currentImageUrl2: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
//   currentImageUrl3: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
//   currentImageUrl4: string = '/website materials/products images/Nested-Sequence.png';
//   // currentImageUrl5: string = '/website materials/products images/ezgif-275d36edaea1f0.png';
//   // currentImageUrl5: string = '/website materials/products images/spritesheet-sare3sar2-01.png';
//   currentImageUrl5: string = '/website materials/products images/spritesheet-sare4.png';

//   currentImageUrl6: string = '/website materials/products images/PLAYIT2-red.png';
//   currentImageUrl7: string = '/website materials/products images/etmn-ss2-01.png';

//   @ViewChild('sprite', { static: true }) spriteRef!: ElementRef;
//   @ViewChild('sequence1', { static: true }) sequence1!: ElementRef;
//   @ViewChild('myIcon', { static: true }) myIcon!: ElementRef<SVGElement>;
//   @ViewChild(VideoBackgroundComponent) videoComponent!: VideoBackgroundComponent;

//   ngAfterViewInit(): void {
//     const [animated1, animated2, animated3, animated4, animated5, animated6, animated7] = this.animatedSequences.toArray();
//     gsap.registerPlugin(ScrollTrigger);

//     // Batch initial GSAP sets for better performance
//     const initialElements = [
//       '#productText', '#productText2', '#productText3', '#productText4',
//       '#productText5', '#productText6', '#productText7',
//       '#productLogo', '#productLogo2', '#productLogo3', '#productLogo4',
//       '#productLogo5', '#productLogo6', '#productLogo7'
//     ];

//     gsap.set(initialElements, { autoAlpha: 0 });

//     const buttonDuration = 1;
//     const borderStartDuration = buttonDuration;
//     const circleStartOffset = 0.15;
//     const circleDuration = 0.75;

//     let introTL = gsap.timeline();
//     ScrollTrigger.create({
//       id: 'introTrigger',
//       trigger: '#section7',
//       start: 'top top',
//       end: '+=2000',
//       scrub: true,
//       pin: true,
//       scroller: '#smooth-wrapper',
//       animation: introTL,
//     })

//     introTL.fromTo("#whiteOverlay", {
//       opacity: 1,
//     }, {
//       opacity: 0,
//       duration: 0.2,
//       ease: "power2.out"
//     });

//     introTL.fromTo(".svg-button-wrapper2", {
//       yPercent: 500,
//       filter: 'blur(10px)'
//     }, {
//       yPercent: 0,
//       filter: 'blur(0px)',
//       ease: 'none',
//       duration: 1.5
//     });

//     introTL.fromTo("#svgBorderRect2", {
//       strokeDasharray: 500,
//       strokeDashoffset: 500
//     }, {
//       strokeDashoffset: 250,
//       ease: 'none',
//       duration: 1.5
//     }, '<');

//     introTL.fromTo("#CircleButton2", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)'
//     }, {
//       opacity: 1,
//       clipPath: 'inset(0 0% 0 0)',
//       ease: 'none',
//       duration: 0.75
//     }, '<+0.15');

//     introTL.fromTo("#svgBorderRect2", {
//       strokeDashoffset: 250
//     }, {
//       strokeDashoffset: 0,
//       ease: 'none',
//       duration: 2
//     }, '>');

//     introTL.fromTo("#section7Text1", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)'
//     }, {
//       opacity: 1,
//       clipPath: 'inset(0 0% 0 0)',
//       ease: 'none',
//       duration: 1
//     }, '<');

//     introTL.fromTo("#section7Text2", {
//       opacity: 0,
//       clipPath: 'inset(0 100% 0 0)',
//     }, {
//       opacity: 1,
//       clipPath: "inset(0 0% 0 0)",
//       ease: 'none',
//       duration: 1
//     }, '<1');

//     introTL.fromTo(".svg-button-wrapper2", {
//       yPercent: 0
//     }, {
//       yPercent: -500,
//       filter: 'blur(10px)',
//       ease: 'none',
//       duration: 0.3
//     }, '>');

//     introTL.fromTo("#section7Text", {
//       yPercent: 0
//     }, {
//       yPercent: -400,
//       filter: 'blur(10px)',
//       ease: 'none',
//       duration: 1,
//       onComplete: () => {
//         this.videoPath = "";

//         gsap.set("#Product1Container", { zIndex: 2, backgroundColor: "white" })
//       },
//       onReverseComplete: () => {
//         gsap.set("#Product1Container", { zIndex: 0, backgroundColor: "transparent" })
//         this.videoPath = './website materials/footages/footage3.mp4';

//       }
//     }, '<');

//     this.section7Timeline = gsap.timeline({
//       id: 'section7TL',
//       scrollTrigger: {
//         id: 'section7Trigger',
//         trigger: '#section7',
//         start: () => {
//           return "-=1";
//         },
//         end: '+=6000',
//         scrub: true,
//         pin: true,
//         pinType: 'transform',
//         scroller: "#smooth-wrapper",
//         // onLeave: () => {
//         //   this.disableClickEvent();
//         // },
//         // onEnterBack: () => {
//         //   this.enableClickEvent();
//         // },
//         // onLeaveBack: () => {
//         //   this.disableClickEvent();
//         // },
//       }
//     });

//     // Optimized product triggers with reduced redundancy
//     this.createProductTriggers(animated1, animated2, animated3, animated4, animated5, animated6, animated7);
//   }

//   private createProductTriggers(animated1: any, animated2: any, animated3: any, animated4: any, animated5: any, animated6: any, animated7: any) {
//     const productConfigs = [
//       {
//         id: 'product1Trigger',
//         trigger: "#Product1Container",
//         start: "250% top",
//         end: "360% 10%",
//         animated: animated1,
//         textId: "#productText",
//         logoId: "#productLogo",
//         show: 1
//       },
//       {
//         id: 'product2Trigger',
//         trigger: "#Product2Container",
//         start: "365% top",
//         end: "435% 10%",
//         animated: animated2,
//         textId: "#productText2",
//         logoId: "#productLogo2",
//         show: 0
//       },
//       {
//         id: 'product3Trigger',
//         trigger: "#Product3Container",
//         start: "440% top",
//         end: "510% 10%",
//         animated: animated3,
//         textId: "#productText3",
//         logoId: "#productLogo3",
//         show: 0
//       },
//       {
//         id: 'product4Trigger',
//         trigger: "#Product4Container",
//         start: "510% top",
//         end: "580% 10%",
//         animated: animated4,
//         textId: "#productText4",
//         logoId: "#productLogo4",
//         show: 0
//       },
//       {
//         id: 'product5Trigger',
//         trigger: "#Product5Container",
//         start: "585% top",
//         end: "655% 10%",
//         animated: animated5,
//         textId: "#productText5",
//         logoId: "#productLogo5",
//         show: 0
//       },
//       {
//         id: 'product6Trigger',
//         trigger: "#Product6Container",
//         start: "660% top",
//         end: "730% 10%",
//         animated: animated6,
//         textId: "#productText6",
//         logoId: "#productLogo6",
//         show: 0
//       },
//       {
//         id: 'product7Trigger',
//         trigger: "#Product7Container",
//         start: "735% top",
//         end: "805% 10%",
//         animated: animated7,
//         textId: "#productText7",
//         logoId: "#productLogo7",
//         show: 0
//       }
//     ];

//     productConfigs.forEach((config, index) => {
//       let logoDone = false;
//       let forwardDone = false;

//       const ShowText = () => {
//         const trigger = ScrollTrigger.getById(config.id);
//         if (logoDone && forwardDone && trigger?.isActive) {
//           gsap.fromTo(config.textId, {
//             opacity: 0,
//             yPercent: 50,
//             filter: 'blur(10px)',
//           }, {
//             opacity: 1,
//             yPercent: 0,
//             filter: 'blur(0px)',
//             duration: 0.6,
//             ease: 'power2.out',
//           });

//         }
//       };

//       ScrollTrigger.create({
//         id: config.id,
//         trigger: config.trigger,
//         start: config.start,
//         end: config.end,
//         scrub: false,
//         scroller: "#smooth-wrapper",
//         onEnter: () => {
//           if (config.show === 1) {
//             this.show = 1;
//             // this.enableClickEvent();
//           }

//           this.hideAllProductVisuals();
//           logoDone = false;
//           forwardDone = false;

//           // Hide previous animation if not first
//           if (index > 0) {
//             const prevConfig = productConfigs[index - 1];
//             prevConfig.animated.playReverseAnimation();
//             prevConfig.animated.hideproduct();
//           }
//           gsap.set(config.trigger, { zIndex: 2 });
//           productConfigs.forEach((c, i) => {
//             if (i !== index) {
//               gsap.set(c.trigger, { zIndex: 0 });
//             }
//           });
//           config.animated.playForwardAnimation().then(() => {
//             forwardDone = true;
//             ShowText();
//           });

//           gsap.fromTo(config.logoId, {
//             opacity: 0,
//             scale: 0.8,
//             yPercent: 50,
//             filter: 'blur(10px)',
//           }, {
//             opacity: 1,
//             scale: 1,
//             yPercent: 0,
//             filter: 'blur(0px)',
//             duration: 0.6,
//             ease: 'power2.out',
//             onComplete: () => {
//               logoDone = true;
//               ShowText();
//             }
//           });

//         },
//         onLeave: () => {
//           config.animated.hideproduct();
//           gsap.set([config.textId, config.logoId], {
//             autoAlpha: 0,
//             yPercent: 0,
//           });
//         },
//         onLeaveBack: () => {
//           config.animated.hideproduct();
//           gsap.set([config.textId, config.logoId], {
//             autoAlpha: 0,
//             yPercent: 0,
//           });
//         },
//         onEnterBack: () => {
//           config.animated.playForwardAnimation();
//           config.animated.showproduct();
//           gsap.set([config.textId, config.logoId], {
//             autoAlpha: 1,
//             filter: 'blur(0px)',
//           });

//           gsap.set(config.trigger, { zIndex: 2 });
//           productConfigs.forEach((c, i) => {
//             if (i !== index) {
//               gsap.set(c.trigger, { zIndex: 0 });
//             }
//           });
//         }
//       });
//     });
//   }


//   private hideAllProductVisuals = () => {
//     const elements = [
//       '#productText', '#productText2', '#productText3', '#productText4',
//       '#productText5', '#productText6', '#productText7',
//       '#productLogo', '#productLogo2', '#productLogo3', '#productLogo4',
//       '#productLogo5', '#productLogo6', '#productLogo7',
//     ];

//     gsap.killTweensOf(elements);
//     gsap.set(elements, {
//       autoAlpha: 0,
//       yPercent: 0,
//     });
//   };

//   // private handleClick = (event: Event) => {
//   //   // window.open('/play', '_blank');
//   //   this.visibilityService.setVisibility('invisible');
//   //   gsap.set("#readButton", { display: 'none' })
//   //   this.show = 0
//   //   this.disableClickEvent(),
//   //     gsap.to("#drawerContainer", {
//   //       xPercent: -100
//   //     })
//   //   // this.show = 0;


//   //   // // امنع سكرول الصفحة
//   //   document.body.style.overflow = 'hidden';

//   //   const smoother = this.smootherService.getSmoother();
//   //   smoother.paused(true);


//   // };

//   // handleClick = (event: Event) => {
//   //   this.selectedProductId = this.ProductId; // أو أي آيدي منتج عند الضغط
//   //   this.visibilityService.setVisibility('invisible');
//   //   this.show = 0;
//   //   this.disableClickEvent();
//   //   gsap.set("#readButton", { display: 'none' });

//   //   gsap.to("#drawerContainer", {
//   //     xPercent: -100
//   //   });

//   //   document.body.style.overflow = 'hidden';
//   //   const smoother = this.smootherService.getSmoother();
//   //   smoother.paused(true);
//   // }

//   // closeDrawer() {
//   //   document.body.style.overflow = 'auto';
//   //   gsap.set("#readButton", { display: 'block' })
//   //   this.show = 1
//   //   gsap.to("#drawerContainer", {
//   //     xPercent: 100, onComplete: () => {
//   //       this.enableClickEvent();
//   //     }
//   //   })
//   //   console.log("clicked");
//   //   const smoother = this.smootherService.getSmoother();
//   //   smoother.paused(false);
//   //   this.visibilityService.setVisibility('visible');
//   // }
//   // closeDrawer() {
//   //   document.body.style.overflow = 'auto';
//   //   gsap.set("#readButton", { display: 'block' });
//   //   this.show = 1;
//   //   this.selectedProductId = null;

//   //   gsap.to("#drawerContainer", {
//   //     xPercent: 100,
//   //     onComplete: () => this.enableClickEvent()
//   //   });

//   //   const smoother = this.smootherService.getSmoother();
//   //   smoother.paused(false);
//   //   this.visibilityService.setVisibility('visible');
//   // }

//   // enableClickEvent() {
//   //   this.section7.nativeElement.addEventListener('click', this.handleClick);


//   // }

//   // disableClickEvent() {
//   //   this.section7.nativeElement.removeEventListener('click', this.handleClick);


//   // }

//   openDrawer(productId: number) {
//     switch (productId) {
//       case 1:
//         this.drawerComponent = ProductDrawerBrainiacsComponent;
//         break;
//       case 2:
//         this.drawerComponent = ProductDrawerIncentifyComponent;
//         break;
//     }
//     const smoother = this.smootherService.getSmoother();
//     this.showDrawer = true;
//     smoother.paused(true);
//     console.log("dlsndlj");

//   }

//   closeDrawer() {
//     const smoother = this.smootherService.getSmoother();
//     smoother.paused(false);
//     this.showDrawer = false;
//     this.drawerComponent = null;

//   }

// }







