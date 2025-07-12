import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent implements OnInit, OnDestroy {
  private readonly totalFrames: number = 35;
  private readonly frameDelay: number = 1500; // Reduced from 2000ms for smoother animation

  private currentFrame: number = 1;
  private isAnimating: boolean = true;
  private animationFrameId: number | null = null;
  private lastFrameTime: number = 0;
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

    for (let i = 1; i <= this.totalFrames; i++) {
      const frame = document.createElement('div');
      frame.className = 'frame';
      frame.id = `frame-${i}`;

      const index = i - 1;
      const row = Math.floor(index / 5);
      const col = index % 5;

      const posX = -col * 400;
      const posY = -row * 400;

      frame.style.backgroundPosition = `${posX}px ${posY}px`;
      container.appendChild(frame);
    }
  }

  private showFrame(frameNumber: number): void {
    frameNumber = Math.max(1, Math.min(frameNumber, this.totalFrames));

    const frames = document.querySelectorAll('.frame');
    frames.forEach((frame) => frame.classList.remove('active'));

    const frame = document.getElementById(`frame-${frameNumber}`);
    if (!frame) return;

    frame.classList.add('active');
  }

  private stopAnimation(): void {
    this.isAnimating = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  private startAnimation(): void {
    this.stopAnimation();
    this.isAnimating = true;
    this.lastFrameTime = performance.now();

    const animate = (currentTime: number) => {
      if (!this.isAnimating) return;

      const adjustedDelay = this.frameDelay / this.currentSpeed;
      
      if (currentTime - this.lastFrameTime >= adjustedDelay) {
        this.showFrame(this.currentFrame);
        this.currentFrame = (this.currentFrame % this.totalFrames) + 1;
        this.lastFrameTime = currentTime;
      }

      this.animationFrameId = requestAnimationFrame(animate);
    };

    this.animationFrameId = requestAnimationFrame(animate);
  }

  public setSpeed(speed: number): void {
    this.currentSpeed = speed;
  }

  public setTransitionType(type: string): void {
    this.transitionType = type;
  }
}
