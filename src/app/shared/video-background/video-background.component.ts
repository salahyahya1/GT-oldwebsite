import { Component, Input, ElementRef, AfterViewInit, inject } from '@angular/core';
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
  // constructor(private el: ElementRef) { }

  ngAfterViewInit() {

    const video = this.el.nativeElement.querySelector('video');
    if (video) {
      video.muted = true;
      if (this.videoNumber === 0) {
        video.play().catch((error: any) => {
          console.warn('Video autoplay prevented:', error);
          document.body.addEventListener('click', () => video.play(), { once: true });
        });
        console.log(this.vediostatus.doubleCheckVedioPlay);

      } else if (this.videoNumber === 1) {
        // console.log("playyyyyyyyyyyy");

        // video.play().catch((error: any) => {
        //   console.warn('Video autoplay prevented:', error);
        //   document.body.addEventListener('click', () => video.play(), { once: true });
        // });
      } else {
        return;
      }
      // video.play().catch((error: any) => {
      //   console.warn('Video autoplay prevented:', error);
      //   document.body.addEventListener('click', () => video.play(), { once: true });
      // });

      // } else if (this.videoNumber === 2) {
      //   video.classList.add('autoPlay');
      // } else if (this.videoNumber === 3) {
      //   video.classList.add('autoPlay');
      // } else {
      //   video.classList.add('autoPlay');
      // }
    }
  }
}