import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-slider-indicator',
  standalone: true,
  templateUrl: './slider-indicator.html',
  styleUrls: ['./slider-indicator.css'],
})
export class SliderIndicatorComponent {
    /** left | right */
    @Input() dir: 'left' | 'right' = 'right';

    /** size of the button box (px) */
    @Input() size = 92;
  
    /** icon size (px) */
    @Input() iconSize = 64;
  
    /** float amount (px) */
    @Input() float = 12;
  
    /** animation duration (seconds) */
    @Input() duration = 1.15;
  
    /** optional click output */
    @Output() navigate = new EventEmitter<'prev' | 'next'>();
  
    onClick() {
      this.navigate.emit(this.dir === 'left' ? 'prev' : 'next');
    }
}