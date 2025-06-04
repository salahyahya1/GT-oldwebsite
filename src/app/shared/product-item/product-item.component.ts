import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent implements OnInit, OnDestroy {
  private readonly totalFrames: number = 35;
  private readonly frameDelay: number = 2000;

  private currentFrame: number = 1;
  private isAnimating: boolean = true;
  private animationTimer: any = null;
  public currentSpeed: number = 1;

  public transitionType: string = 'fade';

  @ViewChild('imageContainer', { static: true })
  imageContainer!: ElementRef<HTMLElement>;

  ngOnInit(): void {
    this.setupFrames();
    this.showFrame(1);
    this.startAnimation();
  }

  ngOnDestroy(): void {
    this.stopAnimation();
  }

  private setupFrames(): void {
    const container = this.imageContainer.nativeElement;
    container.innerHTML = '';

    const frameWidth = 400;
    const frameHeight = 400;
    const framesPerRow = 5;

    for (let i = 1; i <= this.totalFrames; i++) {
      const frame = document.createElement('div');
      frame.className = 'frame';
      frame.id = `frame-${i}`;

      const index = i - 1;
      const row = Math.floor(index / framesPerRow);
      const col = index % framesPerRow;

      const posX = -col * frameWidth;
      const posY = -row * frameHeight;
      frame.style.backgroundPosition = `${posX}px ${posY}px`;

      container.appendChild(frame);
    }
  }

  private showFrame(frameNumber: number): void {
    const allFrames = this.imageContainer.nativeElement.querySelectorAll('.frame');

    allFrames.forEach((frame: Element) => {
      const el = frame as HTMLElement;
      el.classList.remove('active', 'fade-in', 'zoom-in', 'slide-in', 'rotate-in');
    });

    const current = document.getElementById(`frame-${frameNumber}`);
    if (!current) return;

    current.classList.add('active');
    current.classList.add(`${this.transitionType}-in`);
  }

  private startAnimation(): void {
    this.stopAnimation();
    const adjustedDelay = this.frameDelay / this.currentSpeed;

    this.animationTimer = setInterval(() => {
      if (this.isAnimating) {
        this.showFrame(this.currentFrame);
        this.currentFrame = (this.currentFrame % this.totalFrames) + 1;
      }
    }, adjustedDelay);
  }

  private stopAnimation(): void {
    if (this.animationTimer) {
      clearInterval(this.animationTimer);
      this.animationTimer = null;
    }
  }

  public toggleAnimation(): void {
    this.isAnimating = !this.isAnimating;
    if (this.isAnimating) this.startAnimation();
  }

  public resetAnimation(): void {
    this.currentFrame = 1;
    this.showFrame(this.currentFrame);
  }

  public changeSpeed(speed: number): void {
    this.currentSpeed = speed;
    this.startAnimation();
  }

  public changeTransition(type: string): void {
    this.transitionType = type;
  }
}
