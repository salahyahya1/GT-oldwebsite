// read-more-button.component.ts
import { Component, ElementRef, OnInit } from '@angular/core';
import { gsap } from 'gsap';
import { Router } from '@angular/router';

@Component({
  selector: 'app-read-more-button',
  template: `
    <div class="read-more-container">
      <div class="read-more-box" (click)="animateAndNavigate()">
        readmore
      </div>
    </div>
  `,
  styles: [`
    .read-more-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100px;
    }
    
    .read-more-box {
      padding: 15px 30px;
      background-color:red;
      color: white;
      font-family: Arial, sans-serif;
      font-weight: bold;
      border-radius: 5px;
      cursor: pointer;
      user-select: none;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }
    
    .read-more-box:hover {
      background-color: #3367d6;
      transform: translateY(-2px);
      box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
    }
  `]
})
export class ReadMoreButtonComponent implements OnInit {
  constructor(private el: ElementRef, private router: Router) { }

  ngOnInit() {
    this.initialAnimation();
  }

  initialAnimation() {
    gsap.from(this.el.nativeElement.querySelector('.read-more-box'), {
      duration: 1,
      opacity: 0,
      y: 20,
      ease: "elastic.out(1, 0.5)"
    });
  }

  animateAndNavigate() {
    const box = this.el.nativeElement.querySelector('.read-more-box');
    console.log("clickeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeed from animateAndNavigate");

    // انفجار الزر
    gsap.to(box, {
      duration: 0.5,
      scale: 1.5,
      opacity: 0,
      ease: "power2.out",
      onComplete: () => {
        // الانتقال إلى الصفحة الأخرى بعد انتهاء الانفجار
        this.router.navigate(['/الصفحة-الهدف']); // استبدل بمسار الصفحة الهدف
      }
    });

    // إنشاء تأثير للجسيمات (اختياري)
    this.createParticles();
  }

  createParticles() {
    const container = this.el.nativeElement.querySelector('.read-more-container');
    // const colors = ['#4285f4', '#34a853', '#fbbc05', '#ea4335'];

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.width = '8px';
      particle.style.height = '8px';
      // particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.backgroundColor = "red"
      particle.style.borderRadius = '50%';
      container.appendChild(particle);

      gsap.fromTo(particle,
        { x: 0, y: 0, opacity: 1 },
        {
          x: Math.random() * 100 - 50,
          y: Math.random() * 100 - 50,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => particle.remove()
        }
      );
    }
  }
}