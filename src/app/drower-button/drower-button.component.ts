import { Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-drower-button',
  imports: [CommonModule],
  templateUrl: './drower-button.component.html',
  styleUrl: './drower-button.component.scss'
})
export class DrowerButtonComponent {
  @ViewChild('buttonRef', { static: true }) buttonRef!: ElementRef<HTMLDivElement>;
  @Input() opacity: number = 1
  @Input() textColor!: string
  @Input() btnLabel: string = 'Read More'
  constructor() { }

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
    // console.log("ndskjndkndsk");
    console.log("ss")
  }
}
