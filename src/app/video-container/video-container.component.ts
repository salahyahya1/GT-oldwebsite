import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-container',
  imports: [CommonModule],
  templateUrl: './video-container.component.html',
  styleUrl: './video-container.component.scss'
})
export class VideoContainerComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  videoSrc: string | null = null;
  poster: string = '/assets/video-poster.jpg'; // Change to your actual poster path

  ngOnInit() {
    // Set the video source only when the modal is opened
    this.videoSrc = '/website materials/GT Video.mp4';
  }

  closeModal() {
    this.close.emit();
    this.videoSrc = null; // Unload video when closing
  }
}
