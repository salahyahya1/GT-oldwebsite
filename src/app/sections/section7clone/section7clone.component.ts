import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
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
  selector: 'app-section7clone',
  standalone: true,
  imports: [CommonModule, ReadButtonComponent, DrowerButtonComponent, AnimatedSequenceComponent, VideoBackgroundComponent],
  templateUrl: './section7clone.component.html',
  styleUrl: './section7clone.component.scss'
})
export class Section7cloneComponent implements AfterViewInit {
  public section7Timeline!: GSAPTimeline;
  private completedBlocksCount = 0;
  ProductId = 0;
  show = 0;
  showDrawer = false;
  drawerComponent: any = null;
  videoPath: string = './website materials/footages/footage3.mp4';
  @ViewChild('ProductsTrigger', { static: true }) ProductsTrigger!: ElementRef;
  @ViewChild('section7') section7!: ElementRef;
  @ViewChildren(AnimatedSequenceComponent) animatedSequences!: QueryList<AnimatedSequenceComponent>;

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


  constructor(private smootherService: ScrollSmootherService, private visibilityService: show_Hide_navANDmenuService) { }
  ngAfterViewInit(): void {
    const [animated1, animated2, animated3, animated4, animated5, animated6, animated7] = this.animatedSequences.toArray();
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    const finalTextScrollDuration = 1.5;

    // mm.add("(max-width: 1549px)", () => {
    this.section7Timeline = gsap.timeline({
      id: 'section7TL',
      scrollTrigger: {
        id: 'section7Trigger',
        trigger: '#section7',
        start: 'top top',
        end: '+=8450 bottom',
        scrub: true,
        pin: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper"
      }
    });

    ScrollTrigger.create({
      trigger: '.scroll-bg-product',
      start: '250% 50%',
      end: '1230% 20%',
      markers: true,
      // onEnter: () => this.enableClickEvent(this.ProductId),
      // onLeave: () => this.disableClickEvent(this.ProductId),
      // onEnterBack: () => this.enableClickEvent(this.ProductId),
      // onLeaveBack: () => this.disableClickEvent(this.ProductId),
    });
    this.section7Timeline.fromTo("#whiteOverlay", {
      opacity: 1,
    }, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.out"
    });
    this.section7Timeline.fromTo(".svg-button-wrapper2", {
      yPercent: 500,
      filter: 'blur(10px)'
    }, {
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'none',
      duration: 1.5
    });

    this.section7Timeline.fromTo("#svgBorderRect2", {
      strokeDasharray: 500,
      strokeDashoffset: 500
    }, {
      strokeDashoffset: 250,
      ease: 'none',
      duration: 1.5
    }, '<');

    this.section7Timeline.fromTo("#CircleButton2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)'
    }, {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0)',
      ease: 'none',
      duration: 0.75
    }, '<+0.15');

    this.section7Timeline.fromTo("#svgBorderRect2", {
      strokeDashoffset: 250
    }, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 2
    }, '>');

    this.section7Timeline.fromTo("#section7Text1", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)'
    }, {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0)',
      ease: 'none',
      duration: 0.8
    }, '<1');

    this.section7Timeline.fromTo("#section7Text2", {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
    }, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      ease: 'none',
      duration: 1
    }, '<1');
    this.section7Timeline.fromTo(".svg-button-wrapper2", {
      yPercent: 0
    }, {
      yPercent: -500,
      filter: 'blur(10px)',
      ease: 'none',
      duration: 0.3
    }, '>');

    this.section7Timeline.fromTo("#section7Text", {
      yPercent: 0
    }, {
      yPercent: -400,
      filter: 'blur(10px)',
      ease: 'none',
      duration: 1
    }, '<');

    // First Product animation
    this.section7Timeline.set('#logoText', { autoAlpha: 0 });
    this.section7Timeline.fromTo('.scroll-bg-product', {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      onStart: () => {
        this.show = 1;
        // this.ProductId = 1;
        // animated1?.playReverseAnimation()

      },
      onReverseComplete: () => {
        this.show = 0;
      }
    }, '>-0.2');

    this.section7Timeline.fromTo('.scroll-bg-product-text', {
      yPercent: 0
    }, {
      yPercent: -153,
      onStart: () => { animated1?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo('#logoText', {
      autoAlpha: 0
    }, {
      autoAlpha: 1
    }, '<+0.3');

    this.section7Timeline.fromTo('#logoText', {
      filter: 'blur(10px)'
    }, {
      filter: 'blur(0px)'
    }, '<+0.01');

    this.section7Timeline.fromTo('.scroll-bg-product-text', {
      yPercent: -153,
      opacity: 1
    }, {
      yPercent: -350,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');

    // Product 2 animation
    this.section7Timeline.fromTo('.scroll-bg-product1', {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');

    this.section7Timeline.fromTo('.scroll-bg-product-text1', {
      yPercent: 0
    }, {
      yPercent: -180,
      onStart: () => { animated2?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo('#logoText1', {
      autoAlpha: 0
    }, {
      autoAlpha: 1
    }, '<+0.3');

    this.section7Timeline.fromTo('#logoText1', {
      filter: 'blur(10px)'
    }, {
      filter: 'blur(0px)'
    }, '<+0.01');

    this.section7Timeline.fromTo('.scroll-bg-product-text1', {
      yPercent: -180,
      opacity: 1
    }, {
      yPercent: -370,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');



    this.section7Timeline.fromTo('.scroll-bg-product2', {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo('.scroll-bg-product-text2', {
      yPercent: 0
    }, {
      yPercent: -180,
      onStart: () => { animated3?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo('#logoText2', {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo('#logoText2', {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo('.scroll-bg-product-text2', {
      yPercent: -180,
      opacity: 1
    }, {
      yPercent: -370,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');


    this.section7Timeline.fromTo(`.scroll-bg-product3`, {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo(`.scroll-bg-product-text3`, {
      yPercent: 0
    }, {
      yPercent: -205,
      onStart: () => { animated4?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo(`#logoText3`, {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo(`#logoText3`, {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo(`.scroll-bg-product-text3`, {
      yPercent: -205,
      opacity: 1
    }, {
      yPercent: -400,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');


    // });


    this.section7Timeline.fromTo(`.scroll-bg-product4`, {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo(`.scroll-bg-product-text4`, {
      yPercent: 0
    }, {
      yPercent: -195,
      onStart: () => {
        animated5?.playForwardAnimation()
        // gsap.set("#drawerdiv", { position: "absolute" })
      }
    }, '<');

    this.section7Timeline.fromTo(`#logoText4`, {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo(`#logoText4`, {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo(`.scroll-bg-product-text4`, {
      yPercent: -195,
      opacity: 1
    }, {
      yPercent: -400,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');



    this.section7Timeline.fromTo(`.scroll-bg-product5`, {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo(`.scroll-bg-product-text5`, {
      yPercent: 0
    }, {
      yPercent: -168,
      onStart: () => { animated6?.playForwardAnimation() }
    }, '<');

    this.section7Timeline.fromTo(`#logoText5`, {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo(`#logoText5`, {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo(`.scroll-bg-product-text5`, {
      yPercent: -168,
      opacity: 1
    }, {
      yPercent: -400,
      opacity: 0,
      duration: finalTextScrollDuration
    }, '>+0.8');











    this.section7Timeline.fromTo(`.scroll-bg-product6`, {
      autoAlpha: 0
    }, {
      autoAlpha: 1,
      duration: 0.7
    }, '>-0.67');
    this.section7Timeline.fromTo(`.scroll-bg-product-text7`, {
      yPercent: 0
    }, {
      yPercent: -213,
      onStart: () => { animated7?.playForwardAnimationiTEM() }
    }, '<');

    this.section7Timeline.fromTo(`#logoText6`, {

      autoAlpha: 0
    }, {

      autoAlpha: 1
    }, '<+0.3');
    this.section7Timeline.fromTo(`#logoText6`, {

      filter: 'blur(10px)',
    }, {

      filter: 'blur(0px)',

    }, '<+0.01');
    this.section7Timeline.fromTo(`.scroll-bg-product-text7`, {
      yPercent: -213,
      opacity: 1
    }, {
      yPercent: -400,
      opacity: 0.2,
      duration: finalTextScrollDuration
    }, '>+0.8');

  }

  // private handleClick = (event: Event) => {
  //   // window.open('/play', '_blank');
  //   this.visibilityService.setVisibility('invisible');
  //   gsap.set("#readButton", { display: 'none' })
  //   this.show = 0
  //   this.disableClickEvent(this.ProductId),
  //     gsap.to("#drawerContainer", {
  //       xPercent: -100
  //     })
  //   // this.show = 0;


  //   // // امنع سكرول الصفحة
  //   document.body.style.overflow = 'hidden';

  //   const smoother = this.smootherService.getSmoother();
  //   smoother.paused(true);


  // };
  // closeDrawer() {
  //   document.body.style.overflow = 'auto';
  //   gsap.set("#readButton", { display: 'block' })
  //   this.show = 1
  //   gsap.to("#drawerContainer", {
  //     xPercent: 100, onComplete: () => {
  //       this.enableClickEvent(this.ProductId);
  //     }
  //   })
  //   console.log("clicked");
  //   const smoother = this.smootherService.getSmoother();
  //   smoother.paused(false);
  //   this.visibilityService.setVisibility('visible');
  // }
  // enableClickEvent(Id: number) {
  //   this.section7.nativeElement.addEventListener('click', this.handleClick);
  // }

  // disableClickEvent(Id: number) {
  //   this.section7.nativeElement.removeEventListener('click', this.handleClick);
  // }
  openDrawer(productId: number) {
    switch (productId) {
      case 1:
        this.drawerComponent = ProductDrawerBrainiacsComponent;
        break;
      case 2:
        this.drawerComponent = ProductDrawerIncentifyComponent;
        break;
    }
    const smoother = this.smootherService.getSmoother();
    this.showDrawer = true;
    smoother.paused(true);
    console.log("dlsndlj");

  }

  closeDrawer() {
    const smoother = this.smootherService.getSmoother();
    smoother.paused(false);
    this.showDrawer = false;
    this.drawerComponent = null;

  }
}
