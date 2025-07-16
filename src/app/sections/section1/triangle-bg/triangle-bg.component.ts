import { Component, ElementRef, OnInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-triangle-bg',
  standalone: true,
  templateUrl: './triangle-bg.component.html',
  styleUrls: ['./triangle-bg.component.scss']
})
export class TriangleBgComponent implements OnInit {
  total = 200;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  ngOnInit(): void {
    const wrap = this.el.nativeElement.querySelector('.wrap');
    if (!wrap) {
      console.warn('No .wrap found');
      return;
    }

    for (let i = 0; i < this.total; i++) {
      const tri = this.renderer.createElement('div');
      this.renderer.addClass(tri, 'tri');

      const size = 10 + Math.random() * 40;
      const color = `hsla(${Math.random() * 360}, 100%, 50%, 1)`;
      const delay = `-${(Math.random() * 10).toFixed(2)}s`;
      const x = (Math.random() * 1000) - 500;
      const y = (Math.random() * 1000) - 500;
      const rotation = Math.random() * 360;

      tri.style.width = `${size}px`;
      tri.style.height = `${size}px`;
      tri.style.backgroundColor = color;
      tri.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';

      tri.style.position = 'absolute';
      tri.style.top = '50%';
      tri.style.left = '50%';
      tri.style.animation = `anim 10s linear infinite`;
      tri.style.animationDelay = delay;
      tri.style.transform = `rotate(${rotation}deg) translate3d(${x}px, ${y}px, -1500px) scale(1)`;

      this.renderer.appendChild(wrap, tri);
    }
    console.log('Component loaded!');
    console.log('wrap:', wrap);
  }

}
