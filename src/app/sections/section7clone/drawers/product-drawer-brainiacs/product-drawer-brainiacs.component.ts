import { Component } from '@angular/core';
import { ScrollSmootherService } from '../../../../shared/services/scroll-smoother.service';
@Component({
  selector: 'app-product-drawer-brainiacs',
  imports: [],
  templateUrl: './product-drawer-brainiacs.component.html',
  styleUrl: './product-drawer-brainiacs.component.scss'
})
export class ProductDrawerBrainiacsComponent {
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
