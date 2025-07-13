import { Component, ElementRef, inject, Input } from '@angular/core';

@Component({
  selector: 'app-background-video',
  imports: [],
  templateUrl: './background-video.component.html',
  styleUrl: './background-video.component.scss'
})
export class BackgroundVideoComponent {

  @Input() videoPath: string = '';
  private videoElement!: HTMLVideoElement;
  el: ElementRef = inject(ElementRef);

  ngAfterViewInit() {
    this.videoElement = this.el.nativeElement.querySelector('video');
    this.tryPlayVideo();
  }

  tryPlayVideo() {
    this.videoElement.muted = true;
    this.videoElement.play().catch((error: any) => {
      document.body.addEventListener('click', () => this.videoElement.play(), { once: true });
    });
  }
}
