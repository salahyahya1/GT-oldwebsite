import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Footer } from "./footer/footer";
import { GtPerspectiveBox } from '../shared/gt-perspective-box/gt-perspective-box';
import { GtCssPerspectiveBox } from '../shared/gt-css-perspective-box/gt-css-perspective-box';
import { GtGlassCard } from '../shared/gt-glass-card/gt-glass-card';
import { TranslatePipe } from '@ngx-translate/core';
import { SliderIndicatorComponent } from '../shared/slider-indicator/slider-indicator';
import { Ourparteners } from "../ourparteners/ourparteners";
import { GtGridBackground } from "../shared/gt-grid-background/gt-grid-background";
// import { SliderIndicatorComponent } from "../shared/slider-indicator/slider-indicator";

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [Footer, GtPerspectiveBox, GtCssPerspectiveBox, GtGlassCard, TranslatePipe, SliderIndicatorComponent, Ourparteners, GtGridBackground],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'],
})
export class Layout implements AfterViewInit, OnDestroy {
  @ViewChild('boxSection') private boxSection!: ElementRef<HTMLElement>;
  @ViewChild('perspBox')   private perspBox!:   GtPerspectiveBox;
  @ViewChild('cssPerspBox') private cssPerspBox!: GtCssPerspectiveBox;

  private readonly platformId = inject(PLATFORM_ID);
  private scrollTriggerInstance: any;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    // this.initScrollZoom();
    // this.perspBox.setCamera(1, 0, 0);
    // this.cssPerspBox?.setCamera(1, 0, 0);
  }

  // private async initScrollZoom(): Promise<void> {
  //   const { default: gsap }  = await import('gsap');
  //   const { ScrollTrigger }  = await import('gsap/ScrollTrigger');
  //   gsap.registerPlugin(ScrollTrigger);

  //   // const ZOOM_START = 3.0;
  //   // const ZOOM_END   = 1.0;

  //   this.scrollTriggerInstance = ScrollTrigger.create({
  //     trigger: this.boxSection.nativeElement,
  //     start:   '80% top',
  //     markers: true,
  //     end:     '300% top',
  //     scrub:   0.5,
  //     onUpdate: (self: any) => {
  //       // const zoom = ZOOM_START + (ZOOM_END - ZOOM_START) * self.progress;
  //       // this.perspBox.setCamera(zoom, 0, 0);
  //       // this.cssPerspBox?.setCamera(zoom, 0, 0);
  //     },
  //   });
  // }

  ngOnDestroy(): void {
    // this.scrollTriggerInstance?.kill();
  }
}
