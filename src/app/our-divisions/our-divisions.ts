import {
  AfterViewInit,
  Component,
  ElementRef,
  PLATFORM_ID,
  ViewChild,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap/gsap-core';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
// import { TextPlugin } from 'gsap/TextPlugin';
gsap.registerPlugin(ScrollTrigger, SplitText);

@Component({
  selector: 'app-our-divisions',
  imports: [],
  templateUrl: './our-divisions.html',
  styleUrl: './our-divisions.css',
})
export class OurDivisions {
  @ViewChild('Divisions') Divisions!: ElementRef<HTMLElement>;
  private readonly platformId = inject(PLATFORM_ID);

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
const title = new SplitText('#Title', {
  type: 'chars',
});
gsap.fromTo(title.chars,{
  opacity:0,
  y:20, 
filter: 'blur(20px)',
}, {
  opacity:1,
  duration:1,
  filter: 'blur(0px)',
  y:0,
  stagger:0.1,
  ease:'power2.inOut',
  delay:1,
  scrollTrigger:{
    trigger:"#DivisionsSection",
    start:"top top",
    // markers:true,
    id:"title",
  }
});
const container = this.Divisions.nativeElement;

const sections = gsap.utils.toArray('.division');


gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: container,
    start: 'top top',
    pin: true,
    anticipatePin: 1,
    // pinSpacing: false,
    scrub: 1,
    // markers: true,
    snap: {
      snapTo: 1 / (sections.length - 1),
      duration: {
        min: 0.5,
        max: 1,
      },
      delay: 0,
      ease: 'power2.inOut',
    },
    end: () => `+=${sections.length*100}%`
  }
});
  }
}
