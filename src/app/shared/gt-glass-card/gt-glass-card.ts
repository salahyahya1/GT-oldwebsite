import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-gt-glass-card',
  standalone: true,
  imports: [],
  templateUrl: './gt-glass-card.html',
  styleUrl: './gt-glass-card.css',
})
export class GtGlassCard {
  /** Outer corner radius in pixels. Inner radii are derived from this. */
  // @Input({ transform: numberAttribute }) radius = 34;
@Input() width = '331px';
@Input() height = '152px';
@Input() borderRadius = '8px';

  // get innerRadius(): number {
  //   return Math.max(0, this.radius - 2);
  // }

  // get innerBorderRadius(): number {
  //   return Math.max(0, this.innerRadius - 10);
  // }
}
