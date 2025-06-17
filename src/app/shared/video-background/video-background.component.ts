import { Component, Input, ElementRef, AfterViewInit, inject, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedService } from '../sectionStatus';
@Component({
  selector: 'app-video-background',
  template: `
    <div class="video-container w-screen h-screen"  [ngClass]="containerClass">
      <video id="videoBackground" #videoBackground muted loop playsinline>
        <source [src]="videoPath" type="video/mp4">
        Your browser does not support the video tag.
      </video>
      <div class="content grid grid-cols-12 grid-rows-12 gap-0.5 w-full h-full" [ngClass]="contentClass">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styleUrls: ['./video-background.component.scss'],
  imports: [CommonModule]
})
export class VideoBackgroundComponent {
  private vediostatus: SharedService = inject(SharedService)
  @Input() videoPath: string = '';
  @Input() containerClass: string = '';
  @Input() contentClass: string = '';
  @Input() videoNumber: number = 0;
  private el: ElementRef = inject(ElementRef)

  private videoElement!: HTMLVideoElement;

  ngAfterViewInit() {
    this.videoElement = this.el.nativeElement.querySelector('video');
    if (this.videoNumber === 0) {
      this.tryPlayVideo();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['videoNumber'] && !changes['videoNumber'].firstChange) {
      if (this.videoNumber === 0 && this.videoElement) {
        this.videoElement.currentTime = 0;
        this.tryPlayVideo();
      }
    }
  }

  private tryPlayVideo() {
    this.videoElement.muted = true;
    this.videoElement.play().catch((error: any) => {
      // console.warn('Video autoplay prevented:', error);
      document.body.addEventListener('click', () => this.videoElement.play(), { once: true });
    });
  }
}
