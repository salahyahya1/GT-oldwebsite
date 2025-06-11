import { Component, AfterViewInit } from '@angular/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ReadMoreButtonComponent } from '../../read-more-button/read-more-button.component';
import { FollowMouseButtonComponent } from '../../follow-mouse-button/follow-mouse-button.component';
import { CommonModule } from '@angular/common';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section3',
  imports: [FollowMouseButtonComponent, CommonModule],
  templateUrl: './section3.component.html',
  styleUrl: './section3.component.scss'
})
export class Section3Component implements AfterViewInit {
  ngAfterViewInit(): void {
    gsap.set('#section3Text', {
      opacity: 0,
      yPercent: 350,
      filter: 'blur(20px)',
      zIndex: 8,
    });
    gsap.to('#section3Text', {
      opacity: 1,
      duration: 1,
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#section3',
        start: 'top top',
        end: 'bottom+=50% top',
        scrub: true,
        // markers: true,
        pin: true,
        pinType: "transform",
        // pinSpacing: false,
        scroller: "#smooth-wrapper",

      },
      onStart: () => {
        this.onSectionClick();
      },
      onReverseComplete: () => {
        gsap.set('#section3Text', {
          opacity: 0,
          yPercent: 350,
          filter: 'blur(20px)',
        });
      }
    });

  }

  show: boolean = false;
  onSectionClick() {
    const body = document.body;


    document.body.addEventListener('click', (event) => {
      // Check if the click is inside the section
      // if (event.target instanceof HTMLElement && event.target.closest('#section3')) {
      this.show = true;
      console.log('Section clicked');
      const logoImage = document.getElementById('mainLogo') as HTMLImageElement | null;
      console.log('Logo Image:', logoImage);

      if (logoImage) {
        logoImage.classList.add('!hidden');
      }
      // }
    })
    // if (body.click()) {
    //   this.show = true;
    // }
    // this.show = true;
    console.log('test');
  }
}
