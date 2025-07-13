import { Component, Input, OnInit } from '@angular/core';
import { ScrollSmootherService } from '../../../../shared/services/scroll-smoother.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-product-drawer-brainiacs',
  imports: [CommonModule],
  templateUrl: './product-drawer-brainiacs.component.html',
  styleUrl: './product-drawer-brainiacs.component.scss'
})
export class ProductDrawerBrainiacsComponent {
  @Input() translate!: string
  showDrawer!: string
  constructor(private smootherService: ScrollSmootherService) { }
  closeDrawer() {
    // نرجع الـ smoother ونقفل الدراور
    const smoother = this.smootherService.getSmoother();
    smoother.paused(false);
    const evt = new CustomEvent('closeDrawer');
    window.dispatchEvent(evt);
    console.log("sndksndjk");
  }
}
