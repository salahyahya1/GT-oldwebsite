import { Component, ElementRef, HostListener, ViewChild, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-follow-mouse-button',
  templateUrl: './follow-mouse-button.component.html',
  styleUrls: ['./follow-mouse-button.component.scss'],
  standalone: true,
  imports: [RouterModule]
})
export class FollowMouseButtonComponent implements AfterViewInit {
  @ViewChild('buttonRef', { static: true }) buttonRef!: ElementRef<HTMLDivElement>;
  @Input() opacity: number = 1

  @Output() playClicked = new EventEmitter<void>();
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

    button.style.transform = `translate(${x + offsetX}px, ${y + offsetY}px)`;
  }

  @HostListener('click')
  onClick() {
    this.playClicked.emit();
    // this.router.navigate(['/play']);
  }
}