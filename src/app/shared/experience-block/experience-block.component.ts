import {
  Component,
  Input,
  AfterViewInit,
  ElementRef,
  ViewChild,
  Output,
  EventEmitter,
} from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'app-experience-block',
  templateUrl: './experience-block.component.html',
  styleUrls: ['./experience-block.component.scss'],
})
export class ExperienceBlockComponent implements AfterViewInit {
  @Input() title!: string;
  @Input() count!: number | string;
  @Input() unit!: string;
  @Input() delay!: number | string;
  @Input() postionOfnumber!: number;
  @Input() lastSlide: boolean = false;
  @Input() timeline!: GSAPTimeline;

  @Output() animationDone = new EventEmitter<void>();


  @ViewChild('textEl', { static: true }) textEl!: ElementRef;
  @ViewChild('countEl', { static: true }) countEl!: ElementRef;
  @ViewChild('containerEl', { static: true }) containerEl!: ElementRef;

  // ngAfterViewInit(): void {

  //   if (!this.timeline) return;
  //   this.timeline.fromTo(this.textEl.nativeElement, {
  //     clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)',
  //     opacity: 0,
  //     filter: 'blur(2px)',
  //     yPercent: 50,
  //   }, {
  //     clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
  //     opacity: 1,
  //     filter: 'blur(0)',
  //     yPercent: -50,
  //     duration: 0.3,
  //   }, this.delay);

  //   this.timeline.fromTo(this.countEl.nativeElement, {
  //     opacity: 0,
  //     yPercent: 0,
  //   }, {
  //     opacity: 1,
  //     yPercent: -10,
  //   }, '<');

  //   this.timeline.fromTo(this.containerEl.nativeElement, {
  //     opacity: 1,
  //     yPercent: 0,
  //   }, {
  //     opacity: 0,
  //     duration: 0.3,
  //     yPercent: -50, onComplete: () => {
  //       this.animationDone.emit();


  //     }
  //   }, '>-0.1');
  // }
  ngAfterViewInit(): void {
    if (!this.timeline) return;

    const delayPosition = String(this.delay); // e.g., "0", "1", etc.

    this.timeline.fromTo(this.textEl.nativeElement, {
      clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)',
      opacity: 0,
      filter: 'blur(2px)',
      yPercent: 50,
    }, {
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      opacity: 1,
      filter: 'blur(0)',
      yPercent: -50,
      duration: 0.2,
    }, delayPosition);

    this.timeline.fromTo(this.countEl.nativeElement, {
      opacity: 0,
      yPercent: 0,
    }, {
      opacity: 1,
      yPercent: -10,
    }, `<`);

    this.timeline.fromTo(this.containerEl.nativeElement, {
      opacity: 1,
      yPercent: 0,
    }, {
      opacity: 0,
      duration: 0.2,
      yPercent: -50,
      onComplete: () => {
        this.animationDone.emit();
      }
    }, `>`);
  }

}
