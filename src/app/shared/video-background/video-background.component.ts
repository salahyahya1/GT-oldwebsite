import { Component, Input, ElementRef, AfterViewInit, inject, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedService } from '../sectionStatus';
@Component({
  selector: 'app-video-background',
  template: `
    <div class="video-container w-screen h-screen"  [ngClass]="containerClass">
      <video id="videoBackground" #videoBackground muted playsinline>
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
// export class VideoBackgroundComponent {
//   private vediostatus: SharedService = inject(SharedService)
//   @Input() videoPath: string = '';
//   @Input() containerClass: string = '';
//   @Input() contentClass: string = '';
//   @Input() videoNumber: number = 0;
//   private el: ElementRef = inject(ElementRef)

//   private videoElement!: HTMLVideoElement;

//   ngAfterViewInit() {
//     this.videoElement = this.el.nativeElement.querySelector('video');
//     if (this.videoNumber === 0) {
//       this.tryPlayVideo();
//     }
//   }

//   ngOnChanges(changes: SimpleChanges): void {
//     if (changes['videoNumber'] && !changes['videoNumber'].firstChange) {
//       if (this.videoNumber === 0 && this.videoElement) {
//         this.videoElement.currentTime = 0;
//         this.tryPlayVideo();
//       }
//     }
//   }

//   private tryPlayVideo() {
//     this.videoElement.muted = true;
//     this.videoElement.play().catch((error: any) => {
//       // console.warn('Video autoplay prevented:', error);
//       document.body.addEventListener('click', () => this.videoElement.play(), { once: true });
//     });
//   }
// }
export class VideoBackgroundComponent implements AfterViewInit {
  private vediostatus: SharedService = inject(SharedService)
  @Input() videoPath: string = '';
  @Input() containerClass: string = '';
  @Input() contentClass: string = '';
  @Input() videoNumber: number = 0;

  private el: ElementRef = inject(ElementRef)
  private videoElement!: HTMLVideoElement;
  private endedHandler = () => this.videoElement.pause();

  ngAfterViewInit() {
    this.videoElement = this.el.nativeElement.querySelector('video');
    this.setVideoBehavior();
    this.tryPlayVideo();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['videoNumber'] && !changes['videoNumber'].firstChange) {
      if (this.videoElement) {
        this.videoElement.currentTime = 0;

        // تحديث السلوك بناء على videoNumber
        this.setVideoBehavior();

        this.tryPlayVideo();
      }
    }
  }

  private setVideoBehavior() {
    this.videoElement.loop = this.videoNumber === 0;

    // أزل الـ ended handler لو موجود
    this.videoElement.removeEventListener('ended', this.endedHandler);

    // لو الفيديو مفروض يشتغل مره واحدة بس، أضف الحدث
    if (this.videoNumber === 1) {
      this.videoElement.addEventListener('ended', this.endedHandler);
    }
  }

  private tryPlayVideo() {
    if (this.videoNumber !== 0 && this.videoNumber !== 1) return;

    this.videoElement.muted = true;
    this.videoElement.play().catch(() => {
      document.body.addEventListener('click', () => this.videoElement.play(), { once: true });
    });
  }
}

