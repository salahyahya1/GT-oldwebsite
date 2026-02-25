import { Component, signal } from '@angular/core';
import { Footer } from "./footer/footer";
import { GtGridBackground } from '../shared/gt-grid-background/gt-grid-background';
import { GtPerspectiveBox } from '../shared/gt-perspective-box/gt-perspective-box';
import { GtLoader } from '../shared/gt-loader/gt-loader';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-layout',
  imports: [Footer, GtGridBackground, GtPerspectiveBox, GtLoader, TranslatePipe],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  showLoader = signal(true);

  onLoaderDone(): void {
    this.showLoader.set(true);
  }
}
