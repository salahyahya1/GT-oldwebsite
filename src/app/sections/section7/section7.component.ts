import { Component, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import gsap from 'gsap';
import { CommonModule } from '@angular/common';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { ProductItemComponent } from '../../shared/product-item/product-item.component';
import { AnimatedSequenceComponent } from '../../shared/animated-sequence/animated-sequence.component';
import { Router } from '@angular/router';
import { ReadButtonComponent } from '../../read-button/read-button.component';
@Component({
  selector: 'app-section7',
  imports: [VideoBackgroundComponent, CommonModule, AnimatedSequenceComponent, ReadButtonComponent],
  templateUrl: './section7.component.html',
  styleUrl: './section7.component.scss'
})
export class Section7Component {
  constructor(private router: Router) { }
  public section7Timeline!: GSAPTimeline;
  show = 0;

  // currentImageUrl1: string = '/website materials/products images/ezgif-29a6e3a1f068d0.png';
  currentImageUrl1: string = '/website materials/products images/funtasy last.png';

  currentImageUrl2: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
  currentImageUrl3: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
  currentImageUrl4: string = '/website materials/products images/Nested-Sequence.png';
  // currentImageUrl5: string = '/website materials/products images/ezgif-275d36edaea1f0.png';
  // currentImageUrl5: string = '/website materials/products images/spritesheet-sare3sar2-01.png';
  currentImageUrl5: string = '/website materials/products images/spritesheet-sare4.png';

  currentImageUrl6: string = '/website materials/products images/PLAYIT2-red.png';
  currentImageUrl7: string = '/website materials/products images/etmn-ss.png';
  // currentImageUrl7: string = '/website materials/products images/etmn-ss - Copy.png';
  // currentImageUrl: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
  // currentImageUrl1: string = '/website materials/products images/ezgif-24f1a35741a66b.png';
  // currentImageUrl2: string = '/website materials/products images/ezgif-29a6e3a1f068d0.png';
  // currentImageUrl3: string = '/website materials/products images/ezgif-2d2d592b3c242f.png';
  // @ViewChild(AnimatedSequenceComponent) animatedSequence!: AnimatedSequenceComponent;
  @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;

  @ViewChild('sprite', { static: true }) spriteRef!: ElementRef;
  @ViewChild('sequence1', { static: true }) sequence1!: ElementRef;
  @ViewChild('myIcon', { static: true }) myIcon!: ElementRef<SVGElement>;

  @ViewChild('section7') section7!: ElementRef;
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
      filter: 'blur(10px)',
    }, {
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'none',
      duration: buttonDuration
    });

    introTL.fromTo("#svgBorderRect2", {
      strokeDasharray: 500,
      strokeDashoffset: 500,
    }, {
      strokeDashoffset: 250,
      ease: 'none',
      duration: buttonDuration
    }, `<`);

    introTL.fromTo("#CircleButton2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: circleDuration
    }, `<+${circleStartOffset}`);

    introTL.fromTo("#svgBorderRect2", {
      strokeDashoffset: 250,
    }, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 0.8
    }, '>+0.1');

    introTL.fromTo("#section7Text1", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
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
      duration: 1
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
        onLeave: () => {
          this.disableClickEvent();
        },
        onEnterBack: () => {
          this.enableClickEvent();
        },
        onLeaveBack: () => {
          this.disableClickEvent();
        },
      }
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
            this.enableClickEvent();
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

  private handleClick = (event: Event) => {
    window.open('/play', '_blank');
  };

  enableClickEvent() {
    this.section7.nativeElement.addEventListener('click', this.handleClick);


  }

  disableClickEvent() {
    this.section7.nativeElement.removeEventListener('click', this.handleClick);


  }
}








