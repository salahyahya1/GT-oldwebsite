import { Component } from '@angular/core';
import { Footer } from "./footer/footer";
import { GtGridBackground } from '../shared/gt-grid-background/gt-grid-background';
import { GtPerspectiveBox } from '../shared/gt-perspective-box/gt-perspective-box';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-layout',
  imports: [Footer, GtGridBackground, GtPerspectiveBox, TranslatePipe],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}
