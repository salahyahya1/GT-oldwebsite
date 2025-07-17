import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { Component, } from '@angular/core';
import { MenubarComponent } from './core/components/menubar/menubar.component';
import { NavbarComponent } from './core/components/navbar/navbar.component';
import { show_Hide_navANDmenuService } from './shared/services/show-hide-navAndmenu'
import { CommonModule } from '@angular/common';
import { AiChatbotComponent } from './shared/ai-chatbot/ai-chatbot.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterModule,
    MenubarComponent,
    NavbarComponent,
    CommonModule,
    AiChatbotComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private visibilityService: show_Hide_navANDmenuService, private router: Router) {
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
    this.visibilityService.visibility$.subscribe(value => {
      this.visibilityState = value;
    });
  }
}
