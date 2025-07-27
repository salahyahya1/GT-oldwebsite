import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaLoaderService } from '../services/media_loader.service';

@Component({
  selector: 'app-media-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl :'.//media-loader.component.html',
  styleUrls: ['./media-loader.component.scss']
})
export class MediaLoaderComponent implements OnInit {
  isLoading = false;
  progress = 0;
  message = '';
  totalItems = 0;
  currentTip = '';

  private tips = [
    'Loading images and videos..',
    'Preparing interactive content..',
    'Uploading products and services...',
    'Preparing user experience...',
    'Thank you for your patience'
  ];

  constructor(private mediaLoaderService: MediaLoaderService) {}

  ngOnInit() {
    this.mediaLoaderService.loader$.subscribe(state => {
      this.isLoading = state.isLoading;
      this.progress = state.progress;
      this.message = state.message;
      this.totalItems = state.totalItems;
      
      // تغيير النص حسب النسبة المئوية
      this.updateTip();

    });
  }

  private updateTip() {
    if (this.progress < 20) {
      this.currentTip = this.tips[0];
    } else if (this.progress < 40) {
      this.currentTip = this.tips[1];
    } else if (this.progress < 60) {
      this.currentTip = this.tips[2];
    } else if (this.progress < 80) {
      this.currentTip = this.tips[3];
    } else {
      this.currentTip = this.tips[4];
    }
  }
}