import { Component, ElementRef, input, Input, ViewChild } from '@angular/core';
import { NgStyle } from '@angular/common';
import gsap from 'gsap';
@Component({
  selector: 'app-section6bg-changer',
  imports: [NgStyle],
  templateUrl: './section6bg-changer.component.html',
  styleUrl: './section6bg-changer.component.scss'
})
export class Section6bgChangerComponent {
  // @Input() bgUrl: string = '';
  // @Input() text: string = '';
  // @Input() logo: string = '';
  // @Input() timeline!: gsap.core.Timeline;

  // constructor(private el: ElementRef) { }

  // ngAfterViewInit(): void {
  //   const section = this.el.nativeElement.querySelector('.scroll-bg-section');
  //   if (this.timeline && section) {
  //     gsap.set('#logoText', { autoAlpha: 0 })
  //     this.timeline.fromTo('.scroll-bg-section', {
  //       autoAlpha: 0
  //     }, {
  //       autoAlpha: 1,
  //     }, '>');
  //     this.timeline.fromTo('.scroll-bg-section-text', {
  //       yPercent: 0
  //     }, {
  //       yPercent: -250,
  //     }, '<');
  //     gsap.set('.scroll-bg-section #logoText', {
  //       filter: 'blur(10px)',
  //       autoAlpha: 0,
  //       yPercent: 40,
  //     })
  //     this.timeline.fromTo('.scroll-bg-section #logoText', {
  //       filter: 'blur(10px)',
  //       autoAlpha: 0,
  //       yPercent: 40,
  //     }, {
  //       yPercent: 0,
  //       filter: 'blur(0px)',
  //       autoAlpha: 1
  //     }, '<+0.5');
  //     this.timeline.fromTo('.scroll-bg-section-text', {
  //       yPercent: -250
  //     }, {
  //       yPercent: -700,
  //     }, '>+0.6');
  //   }
  // }


  // getBackgroundStyle(): string {
  //   return `url('${this.bgUrl}')`;
  // }
  @Input() backgroundImage!: string;
  @Input() text!: string;
  @Input() logo!: string;
  @Input() index!: number;
  @Input() timeline!: gsap.core.Timeline;


  constructor(private el: ElementRef) { }

  ngAfterViewInit(): void {
    this.setupAnimation();
  }

  private setupAnimation(): void {
    // const scrollBgSection = this.el.nativeElement.querySelector('.scroll-bg-section');
    // const scrollBgSectionText = this.el.nativeElement.querySelector('.scroll-bg-section-text');
    // const logoText = this.el.nativeElement.querySelector('.logo-text');

    // Set initial state for each component instance
    // gsap.set(scrollBgSection, { autoAlpha: 0 });
    // gsap.set(logoText, {
    //   filter: 'blur(10px)',
    //   autoAlpha: 0,
    //   yPercent: 40,
    // });

    // Calculate stagger delay based on index
    // const staggerDelay = this.index * 0.1;

    // Add animations to the timeline with proper sequencing
    // this.timeline.fromTo(scrollBgSection,
    //   { autoAlpha: 0 },
    //   { autoAlpha: 1 },
    //   `>+=${staggerDelay}`
    // );

    // this.timeline.fromTo(scrollBgSectionText,
    //   { yPercent: 0 },
    //   { yPercent: -250 },
    //   `<`
    // );

    // this.timeline.fromTo(logoText,
    //   { filter: 'blur(10px)', autoAlpha: 0, yPercent: 40 },
    //   { yPercent: 0, filter: 'blur(0px)', autoAlpha: 1 },
    //   `<+0.5`
    // );

    // this.timeline.fromTo(scrollBgSectionText,
    //   { yPercent: -250 },
    //   { yPercent: -700 },
    //   `>+0.6`
    // );
    if (this.index == 1) {
      this.timeline.fromTo('.scroll-bg-section', {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
      }, '>');
      this.timeline.fromTo('.scroll-bg-section-text', {
        yPercent: 0
      }, {
        yPercent: -250,
      }, '<');
      gsap.set('.scroll-bg-section #logoText', {
        filter: 'blur(10px)',
        autoAlpha: 0,
        yPercent: 40,
      })
      this.timeline.fromTo('.scroll-bg-section #logoText', {
        filter: 'blur(10px)',
        autoAlpha: 0,
        yPercent: 40,
      }, {
        yPercent: 0,
        filter: 'blur(0px)',
        autoAlpha: 1
      }, '<+0.5');
      this.timeline.fromTo('.scroll-bg-section-text', {
        yPercent: -250
      }, {
        yPercent: -700,
      }, '>+0.6');
    }

    if (this.index > 1) {
      this.timeline.fromTo(`.scroll-bg-section${this.index}`, {
        autoAlpha: 0
      }, {
        autoAlpha: 1,
      }, `>-0.1`);
      this.timeline.fromTo(`.scroll-bg-section-text${this.index}`, {
        yPercent: 0
      }, {
        yPercent: -250,
      }, '<');
      gsap.set(`.scroll-bg-section${this.index} #logoText${this.index}`, {
        filter: 'blur(10px)',
        autoAlpha: 0,
        yPercent: 40,
      })
      this.timeline.fromTo(`.scroll-bg-section${this.index} #logoText${this.index}`, {
        filter: 'blur(10px)',
        autoAlpha: 0,
        yPercent: 40,
      }, {
        yPercent: 0,
        filter: 'blur(0px)',
        autoAlpha: 1
      }, '<+0.5');
      this.timeline.fromTo(`.scroll-bg-section-text${this.index}`, {
        yPercent: -250
      }, {
        yPercent: -700,
      }, '>+0.6');
    }

  }
}
