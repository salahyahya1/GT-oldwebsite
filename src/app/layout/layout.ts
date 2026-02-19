import { Component } from '@angular/core';
import { Footer } from "./footer/footer";
import { GtGridBackground } from '../shared/gt-grid-background/gt-grid-background';


@Component({
  selector: 'app-layout',
  imports: [Footer, GtGridBackground],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  onLoaderDone() {}
}
