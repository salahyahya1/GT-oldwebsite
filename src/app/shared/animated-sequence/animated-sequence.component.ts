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
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-animated-sequence',
  templateUrl: './animated-sequence.component.html',
  styleUrls: ['./animated-sequence.component.scss'],
  imports: [CommonModule]
})
export class AnimatedSequenceComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('imageContainer', { static: true }) imageContainer!: ElementRef;

  @Input() componentId: string = 'default';
  @Input() overFlow: string = 'overflow-visible';
  @Input() totalFrames = 57;
  @Input() currentFrame = 0;
  @Input() frameWidth = 400;
  @Input() frameHeight = 400;
  @Input() framesPerRow = 5;
  @Input() imageUrl: string = '';
  @Input() spriteWidth: number = 3302;
  @Input() spriteHeight: number = 4834;
  currentImageUrl: string = '/website materials/products images/use this/ezgif-2d2d592b3c242f.png';
  showText = 0
  lastfram!: number

  private scrollTrigger!: ScrollTrigger;

  constructor(private renderer: Renderer2) {
    gsap.registerPlugin(ScrollTrigger);
  }

  ngOnChanges() {
    if (this.initialized) {
      this.setupFrames();
    }
  }
  ngOnInit(): void { }
  private initialized = false;
  ngAfterViewInit(): void {
    if (this.initialized) return;
    this.initialized = true;

    const container = this.imageContainer?.nativeElement;
    if (container) {
      this.renderer.setStyle(container, 'width', `${this.frameWidth}px`);
      this.renderer.setStyle(container, 'height', `${this.frameHeight}px`);
    }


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

  //     // Set the background image URL
  //     this.renderer.setStyle(frame, 'background-image', `url('${this.imageUrl}')`);
  //     this.renderer.setStyle(frame, 'background-size', `${this.spriteWidth}px ${this.spriteHeight}px`);
  //     this.renderer.setStyle(
  //       frame,
  //       'backgroundPosition',
  //       `${posX}px ${posY}px`
  //     );

  //     container.appendChild(frame);
  //   }
  // }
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
  //     const frameId = `frame-${i}-comp-${this.componentId}`;
  //     frame.id = frameId;

  //     const index = i - 1;
  //     const row = Math.floor(index / this.framesPerRow);
  //     const col = index % this.framesPerRow;

  //     const posX = -col * this.frameWidth;
  //     const posY = -row * this.frameHeight;

  //     this.renderer.setStyle(frame, 'background-image', `url('${this.imageUrl}')`);
  //     this.renderer.setStyle(frame, 'background-size', `${this.spriteWidth}px ${this.spriteHeight}px`);
  //     this.renderer.setStyle(frame, 'background-position', `${posX}px ${posY}px`);

  //     container.appendChild(frame);
  //   }
  // }

  public updateFrameFromScroll(progress: number) {
    const frameIndex = Math.floor(progress * (this.totalFrames - 1)) + 1;
    this.showFrame(frameIndex);
  }


  setupFrames() {
    const container = this.imageContainer.nativeElement;
    container.innerHTML = '';

    const frame = this.renderer.createElement('div');
    this.renderer.addClass(frame, 'sprite-frame');

    this.renderer.setStyle(frame, 'width', `${this.frameWidth}px`);
    this.renderer.setStyle(frame, 'height', `${this.frameHeight}px`);
    this.renderer.setStyle(frame, 'background-image', `url('${this.imageUrl}')`);
    this.renderer.setStyle(frame, 'background-size', `${this.spriteWidth}px ${this.spriteHeight}px`);

    this.renderer.appendChild(container, frame);
  }




  setupScrollAnimation() {
    const container = this.imageContainer.nativeElement;

    let played = false;

    let animationInterval: any = null;
  }





  isPlayingForward = false;
  isPlayingReverse = false;
  // showFrame(frameNumber: number) {
  //   frameNumber = Math.max(1, Math.min(frameNumber, this.totalFrames));

  //   const frames = document.querySelectorAll('.frame');
  //   frames.forEach((frame) => frame.classList.remove('active'));

  //   const frame = document.getElementById(`frame-${frameNumber}`);
  //   if (!frame) return;

  //   frame.classList.add('active');
  // }
  // showFrame(frameNumber: number) {
  //   frameNumber = Math.max(1, Math.min(frameNumber, this.totalFrames));
  //   const container = this.imageContainer?.nativeElement;
  //   const frames = container.querySelectorAll('.frame');
  //   frames.forEach((frame: HTMLElement) => frame.classList.remove('active'));

  //   const frameId = `frame-${frameNumber}-comp-${this.componentId}`;
  //   const frame = container.querySelector(`#${frameId}`);
  //   if (!frame) return;

  //   frame.classList.add('active');
  // }
  showFrame(frameNumber: number) {
    const frame = this.imageContainer.nativeElement.querySelector('.sprite-frame');
    if (!frame) return;

    const index = frameNumber - 1;
    const row = Math.floor(index / this.framesPerRow);
    const col = index % this.framesPerRow;

    const posX = -col * this.frameWidth;
    const posY = -row * this.frameHeight;

    this.renderer.setStyle(frame, 'background-position', `${posX}px ${posY}px`);
  }


  // playForwardAnimation() {
  //   this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
  //   let currentFrame = 1;
  //   this.isPlayingForward = true;
  //   this.isPlayingReverse = false;

  //   const animate = () => {
  //     if (!this.isPlayingForward) return;

  //     this.showFrame(currentFrame);
  //     currentFrame++;
  //     this.lastfram = 0;

  //     if (currentFrame <= this.totalFrames) {
  //       setTimeout(animate, 45);
  //       return 0;
  //     } else {
  //       this.showFrame(this.totalFrames);
  //       this.isPlayingForward = false;
  //       this.lastfram = currentFrame
  //       console.log(this.lastfram);
  //       return this.lastfram = currentFrame;


  //     }

  //   };

  //   animate();
  //   return 1
  // }

  // playForwardAnimation(): Promise<void> {
  //   this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
  //   let currentFrame = 1;
  //   this.isPlayingForward = true;
  //   this.isPlayingReverse = false;

  //   return new Promise((resolve) => {
  //     const animate = () => {
  //       if (!this.isPlayingForward) {
  //         resolve();
  //         return;
  //       }

  //       this.showFrame(currentFrame);
  //       currentFrame++;

  //       if (currentFrame <= this.totalFrames) {
  //         requestAnimationFrame(animate); 
  //       } else {
  //         this.showFrame(this.totalFrames);
  //         this.isPlayingForward = false;
  //         resolve();
  //       }
  //     };

  //     requestAnimationFrame(animate);
  //   });
  // }

  playForwardAnimation(): Promise<void> {
    this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
    let currentFrame = 1;
    const frameDuration = 35; // بالميلي ثانية

    this.isPlayingForward = true;
    this.isPlayingReverse = false;

    return new Promise((resolve) => {
      let lastTime = performance.now();

      const animate = (time: number) => {
        if (!this.isPlayingForward) {
          resolve();
          return;
        }

        if (time - lastTime >= frameDuration) {
          this.showFrame(currentFrame);
          currentFrame++;
          lastTime = time;
        }

        if (currentFrame <= this.totalFrames) {
          requestAnimationFrame(animate);
        } else {
          this.showFrame(this.totalFrames);
          this.isPlayingForward = false;
          resolve();
        }
      };

      requestAnimationFrame(animate);
    });
  }
  playForwardAnimationiTEM(): Promise<void> {
    this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
    let currentFrame = 1;
    const frameDuration = 45; // بالميلي ثانية

    this.isPlayingForward = true;
    this.isPlayingReverse = false;

    return new Promise((resolve) => {
      let lastTime = performance.now();

      const animate = (time: number) => {
        if (!this.isPlayingForward) {
          resolve();
          return;
        }

        if (time - lastTime >= frameDuration) {
          this.showFrame(currentFrame);
          currentFrame++;
          lastTime = time;
        }

        if (currentFrame <= this.totalFrames) {
          requestAnimationFrame(animate);
        } else {
          this.showFrame(this.totalFrames);
          this.isPlayingForward = false;
          resolve();
        }
      };

      requestAnimationFrame(animate);
    });
  }

  // playForwardAnimation2(): Promise<void> {
  //   this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
  //   let currentFrame = 13;
  //   const frameDuration = 35; // بالميلي ثانية

  //   this.isPlayingForward = true;
  //   this.isPlayingReverse = false;

  //   return new Promise((resolve) => {
  //     let lastTime = performance.now();

  //     const animate = (time: number) => {
  //       if (!this.isPlayingForward) {
  //         resolve();
  //         return;
  //       }

  //       if (time - lastTime >= frameDuration) {
  //         this.showFrame(currentFrame);
  //         currentFrame++;
  //         lastTime = time;
  //       }

  //       if (currentFrame < this.totalFrames) {
  //         requestAnimationFrame(animate);
  //       } else {
  //         if (currentFrame == this.totalFrames) {
  //           this.currentFrame = 36;
  //           requestAnimationFrame(animate);
  //         } else {
  //           this.showFrame(this.totalFrames);
  //           this.isPlayingForward = false;
  //           resolve();
  //         }
  //       }
  //     };

  //     requestAnimationFrame(animate);
  //   });
  // }
  playForwardAnimation2(loopTimes: number = 1): Promise<void> {
    this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
    let startFrameFirstTime: number = 13;
    let startFrameLoop: number = 52;
    const frameDuration = 35; // بالميلي ثانية
    const endFrame = this.totalFrames;
    // const endFrame = 64;
    const endFrameLoop: number = 64;
    this.isPlayingForward = true;
    this.isPlayingReverse = false;

    return new Promise((resolve) => {
      let lastTime = performance.now();
      let currentFrame = startFrameFirstTime;
      let loopsDone = 0;
      let isFirstRun = true;
      let currentEndFrame = this.totalFrames;

      const animate = (time: number) => {
        if (!this.isPlayingForward) {
          resolve();
          return;
        }

        if (time - lastTime >= frameDuration) {
          this.showFrame(currentFrame);
          currentFrame++;
          lastTime = time;
        }

        if (currentFrame > endFrame) {
          loopsDone++;

          if (loopsDone >= loopTimes) {
            this.isPlayingForward = false;
            resolve();
            return;
          } else {
            isFirstRun = false;
            currentFrame = startFrameLoop;
            currentEndFrame = endFrameLoop;
          }
        }

        requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
    });
  }




  // playForwardAnimation2(): Promise<void> {
  //   return new Promise((resolve) => {
  //     // Delay 2 ثانية في البداية
  //     setTimeout(() => {
  //       this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
  //       let currentFrame = 13;
  //       const frameDuration = 35;

  //       this.isPlayingForward = true;
  //       this.isPlayingReverse = false;

  //       let lastTime = performance.now();

  //       const animate = (time: number) => {
  //         if (!this.isPlayingForward) {
  //           resolve();
  //           return;
  //         }

  //         if (time - lastTime >= frameDuration) {
  //           this.showFrame(currentFrame);
  //           currentFrame++;
  //           lastTime = time;
  //         }

  //         if (currentFrame < this.totalFrames) {
  //           requestAnimationFrame(animate);
  //         } else {
  //           if (currentFrame == this.totalFrames) {
  //             this.currentFrame = 36;
  //             requestAnimationFrame(animate);
  //           } else {
  //             this.showFrame(this.totalFrames);
  //             this.isPlayingForward = false;
  //             resolve();
  //           }
  //         }
  //       };

  //       requestAnimationFrame(animate);
  //     }, 2000);
  //   });
  // }

  // playForwardAnimation3(): Promise<void> {
  //   this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
  //   let currentFrame = 1;
  //   const frameDuration = 30; // بالميلي ثانية

  //   this.isPlayingForward = true;
  //   this.isPlayingReverse = false;

  //   return new Promise((resolve) => {
  //     let lastTime = performance.now();

  //     const animate = (time: number) => {
  //       if (!this.isPlayingForward) {
  //         resolve();
  //         return;
  //       }

  //       if (time - lastTime >= frameDuration) {
  //         this.showFrame(currentFrame);
  //         currentFrame++;
  //         lastTime = time;
  //       }

  //       if (currentFrame <= this.totalFrames) {
  //         if (currentFrame == 36) {
  //           this.showText = 1;
  //           // requestAnimationFrame(animate);
  //         }

  //         requestAnimationFrame(animate);
  //       } else {
  //         this.showFrame(this.totalFrames);
  //         this.isPlayingForward = false;
  //         resolve();
  //       }
  //     };

  //     requestAnimationFrame(animate);
  //   });
  // }
  playForwardAnimation3(onReachFrame32?: () => void): Promise<void> {
    this.renderer.addClass(this.imageContainer.nativeElement.parentElement, 'visible');
    let currentFrame = 1;
    const frameDuration = 30;

    this.isPlayingForward = true;
    this.isPlayingReverse = false;

    return new Promise((resolve) => {
      let lastTime = performance.now();
      let flagTriggered = false;

      const animate = (time: number) => {
        if (!this.isPlayingForward) {
          resolve();
          return;
        }

        if (time - lastTime >= frameDuration) {
          this.showFrame(currentFrame);

          if (currentFrame === 22 && !flagTriggered) {
            this.showText = 1;
            flagTriggered = true;

            if (onReachFrame32) {
              onReachFrame32(); // استدعِ الكولباك هنا
            }
          }

          currentFrame++;
          lastTime = time;
        }

        if (currentFrame <= this.totalFrames) {
          requestAnimationFrame(animate);
        } else {
          this.showFrame(this.totalFrames);
          this.isPlayingForward = false;
          resolve();
        }
      };

      requestAnimationFrame(animate);
    });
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
        setTimeout(animate, 40);
        // this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      } else {
        this.showFrame(1);
        this.isPlayingReverse = false;
        // this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      }
    };

    animate();
  }
  playReverseAnimationfantay() {
    let currentFrame = this.totalFrames;
    this.isPlayingForward = false;
    this.isPlayingReverse = true;

    const animate = () => {
      if (!this.isPlayingReverse) return;

      this.showFrame(currentFrame);
      currentFrame--;

      if (currentFrame >= 1) {
        setTimeout(animate, 20);
        // this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      } else {
        this.showFrame(0);
        this.isPlayingReverse = false;
        // this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      }
    };

    animate();
  }
  playReverseAnimation3() {
    let currentFrame = this.totalFrames;
    this.isPlayingForward = false;
    this.isPlayingReverse = true;

    const animate = () => {
      if (!this.isPlayingReverse) return;

      this.showFrame(currentFrame);
      currentFrame--;

      if (currentFrame >= 28) {
        setTimeout(animate, 40);
        // this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
      } else {
        this.showFrame(28);
        this.isPlayingReverse = false;
        // this.renderer.removeClass(this.imageContainer.nativeElement.parentElement, 'visible');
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


