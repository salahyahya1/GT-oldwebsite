import { Component, inject } from '@angular/core';
import { Footer } from "./footer/footer";
import { GtGridBackground } from '../shared/gt-grid-background/gt-grid-background';
// import { translateModule } from 'angular-pipes';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-layout',
  imports: [Footer, GtGridBackground,TranslatePipe,GtGridBackground],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  onLoaderDone() {}
  // ContainerWidth = 100;
  // ContainerHeight = 100;
}
