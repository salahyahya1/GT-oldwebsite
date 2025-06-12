import { Component, AfterViewInit, Output, EventEmitter } from '@angular/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ReadMoreButtonComponent } from '../../read-more-button/read-more-button.component';
import { FollowMouseButtonComponent } from '../../follow-mouse-button/follow-mouse-button.component';
import { CommonModule } from '@angular/common';
import { VideoContainerComponent } from '../../video-container/video-container.component';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section3',
  imports: [FollowMouseButtonComponent, VideoContainerComponent, CommonModule],
  templateUrl: './section3.component.html',
  styleUrl: './section3.component.scss'
})
export class Section3Component implements AfterViewInit {
  @Output() showVideoContainer = new EventEmitter<void>();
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
        onEnter: () => {
          this.addClickListener();
        },
        onEnterBack: () => {
          this.addClickListener();
        },
        onLeave: () => {
          this.removeClickListener();
        },
        onLeaveBack: () => {
          this.removeClickListener();
        }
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
  // onSectionClick() {
  //   const body = document.body;
  //   const closeButton = document.getElementById('closeButton') as HTMLButtonElement | null;
  //   console.log('Close Button:', closeButton);

  //   document.body.addEventListener('click', (event) => {

  //     if (body.contains(event.target as Node)) {
  //       this.show = true;
  //       console.log('Section clicked');
  //       const logoImage = document.getElementById('mainLogo') as HTMLImageElement | null;
  //       console.log('Logo Image:', logoImage);

  //       if (logoImage) {
  //         logoImage.classList.add('!hidden');
  //         this.showVideoContainer.emit();
  //       }

  //     }


  //     // }
  //   })

  //   console.log('test');

  // }

  destroy() {
    const body = document.body;
    const logoImage = document.getElementById('mainLogo') as HTMLImageElement | null;
    console.log('Logo Image:', logoImage);
    if (logoImage) {
      logoImage.classList.remove('!hidden');
    }
    this.show = false;
  }




  clickHandler = (event: Event) => {
    const body = document.body;
    if (body.contains(event.target as Node)) {
      this.show = true;
      const logoImage = document.getElementById('mainLogo') as HTMLImageElement | null;
      if (logoImage) {
        logoImage.classList.add('!hidden');
        this.showVideoContainer.emit();
      }
    }
  };

  addClickListener() {
    document.body.addEventListener('click', this.clickHandler);
    console.log('Click listener added');
  }

  removeClickListener() {
    document.body.removeEventListener('click', this.clickHandler);
    console.log('Click listener removed');
    this.destroy(); // رجع الوضع زي ما كان
  }

}
