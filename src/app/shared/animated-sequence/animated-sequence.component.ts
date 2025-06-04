import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild,
  Renderer2,
  OnDestroy,
  Input
} from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-animated-sequence',
  templateUrl: './animated-sequence.component.html',
  styleUrls: ['./animated-sequence.component.scss'],
})
export class AnimatedSequenceComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('imageContainer', { static: true }) imageContainer!: ElementRef;

  @Input() totalFrames = 33;
  @Input() currentFrame = 0;
  @Input() frameWidth = 400;
  @Input() frameHeight = 400;
  @Input() framesPerRow = 5;
  @Input() imageUrl: string = ''; // Add this new input property
  @Input() spriteWidth: number = 2000; // Add this for sprite sheet width
  @Input() spriteHeight: number = 2800; // Add this for sprite sheet height
  currentImageUrl: string = '/website materials/products images/use this/ezgif-2d2d592b3c242f.png';


  private scrollTrigger!: ScrollTrigger;

  constructor(private renderer: Renderer2) {
    gsap.registerPlugin(ScrollTrigger);
  }

  ngOnInit(): void { }
  private initialized = false;
  ngAfterViewInit(): void {
    if (this.initialized) return;
    this.initialized = true;


    this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
    this.setupFrames();
    this.setupScrollAnimation();
  }

  ngOnDestroy(): void {
    this.scrollTrigger?.kill();
  }
  changeImageUrl(newUrl: string) {
    this.currentImageUrl = newUrl;
  }

  // setupFrames() {
  //   const container = this.imageContainer?.nativeElement;
  //   if (!container) {
  //     console.warn('imageContainer is null');
  //     return;
  //   }
  //   // this.renderer.addClass(container, this.spriteClass);
  //   container.innerHTML = '';

  //   for (let i = 1; i <= this.totalFrames; i++) {
  //     const frame = this.renderer.createElement('div');
  //     this.renderer.addClass(frame, 'frame');
  //     frame.id = `frame-${i}`;

  //     const index = i - 1;
  //     const row = Math.floor(index / this.framesPerRow);
  //     const col = index % this.framesPerRow;

  //     const posX = -col * this.frameWidth;
  //     const posY = -row * this.frameHeight;

  //     this.renderer.setStyle(
  //       frame,
  //       'backgroundPosition',
  //       `${posX}px ${posY}px`
  //     );

  //     container.appendChild(frame);
  //   }
  // }
  // قيمة افتراضية

  // setupFrames() {
  //   const container = this.imageContainer?.nativeElement;
  //   if (!container) {
  //     console.warn('imageContainer is null');
  //     return;
  //   }

  //   container.innerHTML = '';

  //   for (let i = 1; i <= this.totalFrames; i++) {
  //     const frame = this.renderer.createElement('div');
  //     this.renderer.addClass(frame, 'frame');
  //     frame.id = `frame-${i}`;

  //     const index = i - 1;
  //     const row = Math.floor(index / this.framesPerRow);
  //     const col = index % this.framesPerRow;

  //     const posX = -col * this.frameWidth;
  //     const posY = -row * this.frameHeight;


  //     this.renderer.setStyle(
  //       frame,
  //       'backgroundPosition',
  //       `${posX}px ${posY}px`
  //     );

  //     container.appendChild(frame);
  //   }
  // }
  setupFrames() {
    const container = this.imageContainer?.nativeElement;
    if (!container) {
      console.warn('imageContainer is null');
      return;
    }

    container.innerHTML = '';

    for (let i = 1; i <= this.totalFrames; i++) {
      const frame = this.renderer.createElement('div');
      this.renderer.addClass(frame, 'frame');
      frame.id = `frame-${i}`;

      const index = i - 1;
      const row = Math.floor(index / this.framesPerRow);
      const col = index % this.framesPerRow;

      const posX = -col * this.frameWidth;
      const posY = -row * this.frameHeight;

      // Set the background image URL
      this.renderer.setStyle(frame, 'background-image', `url('${this.imageUrl}')`);
      this.renderer.setStyle(frame, 'background-size', `${this.spriteWidth}px ${this.spriteHeight}px`);
      this.renderer.setStyle(
        frame,
        'backgroundPosition',
        `${posX}px ${posY}px`
      );

      container.appendChild(frame);
    }
  }
  startAnimation(): void {

  }
  setupScrollAnimation() {
    const container = this.imageContainer.nativeElement;

    let played = false;

    let animationInterval: any = null;
    // this.scrollTrigger = ScrollTrigger.create({
    //   trigger: container,
    //   start: '1010% 10%',
    //   end: '1010% 10%',
    //   markers: true,
    //   onEnter: () => {
    //     if (!played) {
    //       played = true;

    //       if (animationInterval) {

    //         clearInterval(animationInterval);
    //       }
    //       this.playForwardAnimation();
    //     }
    //   },
    //   onLeaveBack: () => {
    //     if (played) {
    //       played = false;
    //       if (animationInterval) {
    //         clearInterval(animationInterval);
    //       }
    //       this.playReverseAnimation();
    //     }
    //   },
    // });

  }





  isPlayingForward = false;
  isPlayingReverse = false;
  showFrame(frameNumber: number) {
    frameNumber = Math.max(1, Math.min(frameNumber, this.totalFrames));

    const frames = document.querySelectorAll('.frame');
    frames.forEach((frame) => frame.classList.remove('active'));

    const frame = document.getElementById(`frame-${frameNumber}`);
    if (!frame) return;

    frame.classList.add('active');
  }

  playForwardAnimation() {
    this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
    let currentFrame = 1;
    this.isPlayingForward = true;
    this.isPlayingReverse = false;

    const animate = () => {
      if (!this.isPlayingForward) return;

      this.showFrame(currentFrame);
      currentFrame++;

      if (currentFrame <= this.totalFrames) {
        setTimeout(animate, 40);
      } else {
        this.showFrame(this.totalFrames);
        this.isPlayingForward = false;

      }
    };

    animate();
  }

  playReverseAnimation() {
    let currentFrame = this.totalFrames;
    this.isPlayingForward = false;
    this.isPlayingReverse = true;

    const animate = () => {
      if (!this.isPlayingReverse) return;

      this.showFrame(currentFrame);
      currentFrame--;

      if (currentFrame >= 1) {
        setTimeout(animate, 30);
        this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      } else {
        this.showFrame(1);
        this.isPlayingReverse = false;
        this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      }
    };

    animate();
  }
  hideproduct() {
    this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
  }
  showproduct() {
    this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
  }
  playForwardAnimation2() {
    this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
    let currentFrame = 1;
    this.isPlayingForward = true;
    this.isPlayingReverse = false;

    const animate = () => {
      if (!this.isPlayingForward) return;

      this.showFrame(currentFrame);
      currentFrame++;

      if (currentFrame <= this.totalFrames) {
        setTimeout(animate, 40);
      } else {
        this.showFrame(this.totalFrames);
        this.isPlayingForward = false;

      }
    };

    animate();
  }

  playReverseAnimation2() {
    let currentFrame = this.totalFrames;
    this.isPlayingForward = false;
    this.isPlayingReverse = true;

    const animate = () => {
      if (!this.isPlayingReverse) return;

      this.showFrame(currentFrame);
      currentFrame--;

      if (currentFrame >= 1) {
        setTimeout(animate, 30);
        this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      } else {
        this.showFrame(1);
        this.isPlayingReverse = false;
        this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      }
    };

    animate();
  }
  hideproduct2() {
    this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
  }
  showproduct2() {
    this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
  }
  // playReverseAnimation(): Promise<void> {
  //   return new Promise((resolve) => {
  //     let currentFrame = this.totalFrames;
  //     this.isPlayingForward = false;
  //     this.isPlayingReverse = true;

  //     const frameDuration = 20; // جعلناها أسرع لتتناسب مع التوقيت

  //     const animate = () => {
  //       if (!this.isPlayingReverse) return;

  //       this.showFrame(currentFrame);
  //       currentFrame--;

  //       if (currentFrame >= 1) {
  //         setTimeout(animate, frameDuration);
  //       } else {
  //         this.showFrame(1);
  //         this.isPlayingReverse = false;
  //         this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
  //         resolve(); // نعلم بأن الانيميشن انتهى
  //       }
  //     };

  //     animate();
  //   });
  // }
}