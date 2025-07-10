import { Component, ElementRef, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  @ViewChild('navbarMenu') navbarMenu!: ElementRef;
  @ViewChild('menuButton') menuButton!: ElementRef;

  openNav: boolean = false

  toggleNavbar() {

    this.openNav = !this.openNav;
    if (this.openNav) {
      gsap.to('#navbarMenu', { height: '100%', display: 'flex', width: 500, overflow: 'visible', duration: 0.8 })
    } else {
      gsap.to('#navbarMenu', { overflow: 'hidden', width: 0, duration: 1 });
    }

  }

}
