import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild, AfterViewInit, Input } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
@Component({
  selector: 'app-read-button',
  imports: [CommonModule],
  templateUrl: './read-button.component.html',
  styleUrl: './read-button.component.scss'
})
export class ReadButtonComponent implements AfterViewInit {
  @ViewChild('buttonRef', { static: true }) buttonRef!: ElementRef<HTMLDivElement>;
  @Input() opacity: number = 1
  @Input() textColor!: string
  @Input() btnLabel: string = 'Read More'
  constructor(private router: Router) { }

  ngAfterViewInit() {
    // Set initial position
    this.setButtonPosition(window.innerWidth / 2, window.innerHeight / 2);
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.setButtonPosition(event.clientX, event.clientY);
  }

  private setButtonPosition(x: number, y: number) {
    const button = this.buttonRef.nativeElement;
    const offsetX = -button.offsetWidth / 2;
    const offsetY = -button.offsetHeight / 2;

    button.style.transform = `translate(${(x + offsetX) + 60}px, ${(y + offsetY) + 40}px)`;
  }

  // @HostListener('click')
  onClick() {
    // window.open('/play', '_blank');
    console.log("clicked from app-read-button");

  }
}
