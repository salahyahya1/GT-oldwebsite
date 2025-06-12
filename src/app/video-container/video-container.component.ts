import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-video-container',
  imports: [],
  templateUrl: './video-container.component.html',
  styleUrl: './video-container.component.scss'
})
export class VideoContainerComponent {
  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }
}
