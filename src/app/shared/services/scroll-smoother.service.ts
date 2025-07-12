import { Injectable } from '@angular/core';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

@Injectable({ providedIn: 'root' })
export class ScrollSmootherService {
    smoother!: ScrollSmoother;

    setSmoother(instance: ScrollSmoother) {
        this.smoother = instance;
    }

    getSmoother(): ScrollSmoother {
        return this.smoother;
    }
}
