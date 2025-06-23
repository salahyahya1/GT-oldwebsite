import { Component, AfterViewInit, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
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
  @Output() showVideoContainer = new EventEmitter<void>();
  @ViewChild('section3') section3!: ElementRef;
  private section3Timeline!: GSAPTimeline;
  visiblty: number = 0;
  ngAfterViewInit(): void {
    gsap.set('#section3Text', {
      opacity: 0,
      yPercent: 350,
      filter: 'blur(20px)',
      zIndex: 8,
    });

    this.section3Timeline = gsap.timeline({
      id: 'section3TL',
      scrollTrigger: {
        id: 'section3Trigger',
        trigger: '#section3',
        start: 'top top',
        end: '+=1300',
        scrub: true,
        pin: true,
        // markers: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper",
        onLeave: () => {
          this.removeClickListener();
          this.visiblty = 0
        },
        onLeaveBack: () => {
          this.removeClickListener();
          this.visiblty = 0
        },
        onEnterBack: () => {
          this.addClickListener();
          this.visiblty = 1
        },
      },
    });
    gsap.to('#section3Text', {
      opacity: 1,
      duration: 2,
      yPercent: 0,
      filter: 'blur(0px)',
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#section3',
        start: 'top',
        end: 'bottom top',
        scrub: true,
        // markers: true,
        // pinType: "transform",
        // pinSpacing: false,
        // scroller: "#smooth-wrapper",
        // onEnter: () => {
        //   this.addClickListener();
        // },
        // onEnterBack: () => {
        //   this.addClickListener();
        // },
        // onLeave: () => {
        //   this.removeClickListener();
        // },
        // onLeaveBack: () => {
        //   this.removeClickListener();
        // }
      },
      onComplete: () => {
        this.addClickListener();
        console.log("complete");
        this.visiblty = 1
      },
      onReverseComplete: () => {
        // this.addClickListener();
        // this.visiblty = 1
        // this.removeClickListener();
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
    const logoImage = document.getElementById('mainLogo') as HTMLImageElement | null;
    // console.log('Logo Image:', logoImage);
    if (logoImage) {
      logoImage.classList.remove('!hidden');
    }
    this.show = false;
  }




  clickHandler = (event: Event) => {
    // if (this.section3.nativeElement.contains(event.target)) {
    this.show = true;
    const logoImage = document.getElementById('mainLogo') as HTMLImageElement | null;
    if (logoImage) {
      logoImage.classList.add('!hidden');
      this.showVideoContainer.emit();
    }
    // }
  };

  addClickListener() {
    this.section3.nativeElement.addEventListener('click', this.clickHandler);
    console.log('Click listener added');
  }

  removeClickListener() {
    this.section3.nativeElement.removeEventListener('click', this.clickHandler);
    console.log('Click listener removed');
    this.destroy();
  }
  onPlayClick() {
    this.show = true;
    const logoImage = document.getElementById('mainLogo') as HTMLImageElement | null;
    if (logoImage) {
      logoImage.classList.add('!hidden');
    }
    this.showVideoContainer.emit();
  }

}
