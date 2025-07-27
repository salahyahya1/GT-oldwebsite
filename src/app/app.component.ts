import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { Component, } from '@angular/core';
import { MenubarComponent } from './core/components/menubar/menubar.component';
import { NavbarComponent } from './core/components/navbar/navbar.component';
import { show_Hide_navANDmenuService } from './shared/services/show-hide-navAndmenu'
import { CommonModule } from '@angular/common';
import { FooterComponent } from '../app/sections/footer/footer.component';
import { MediaLoaderComponent } from './shared/media-loader/media-loader.component';
import { MediaLoaderService } from './shared/services/media_loader.service';

@Component({
  selector: 'app-root',
  imports: [
    FooterComponent,
    RouterModule,
    MenubarComponent,
    NavbarComponent,
    CommonModule,
    MediaLoaderComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private visibilityService: show_Hide_navANDmenuService, private router: Router,    private mediaLoaderService: MediaLoaderService) {
    // this.router.events.subscribe(event => {
    //   if (event instanceof NavigationEnd) {
    //     // Kills any previous triggers
    //     ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    //     requestAnimationFrame(() => ScrollTrigger.refresh());
    //   }
    // });
  }
  visibilityState: 'visible' | 'invisible' = 'visible';
  ngOnInit() {
    this.mediaLoaderService.startLoading();
    this.visibilityService.visibility$.subscribe(value => {
      this.visibilityState = value;
    });
  }
}
