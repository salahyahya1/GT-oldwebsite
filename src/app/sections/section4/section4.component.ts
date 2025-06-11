// import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';
// import SplitText from 'gsap/SplitText';
// import { TextPlugin } from 'gsap/TextPlugin';
// import { Subscription } from 'rxjs';
// import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
// import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
// import { ReadButtonComponent } from '../../read-button/read-button.component';
// import { Router } from '@angular/router';
// gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, TextPlugin);
// @Component({
//   selector: 'app-section4',
//   imports: [CommonModule, VideoBackgroundComponent, ReadButtonComponent],
//   templateUrl: './section4.component.html',
//   styleUrl: './section4.component.scss'
// })
// export class Section4Component {

//   constructor(private router: Router) { }
//   private statusSub!: Subscription;
//   fullText = 'More Than Tech';
//   characters2: string[] = [];
//   private section4Timeline!: GSAPTimeline;
//   videoid: number = 1
//   @ViewChildren('charSpan2') charSpans!: QueryList<ElementRef>;

//   ngAfterViewInit(): void {

//     gsap.set("#circle", {
//       drawSVG: '100% 100%'
//     });
//     const existingTrigger = ScrollTrigger.getById('section4Trigger');
//     if (existingTrigger) {
//       existingTrigger.kill(true);
//     }
//     if (this.section4Timeline) {
//       this.section4Timeline.kill();
//     }

//     this.section4Timeline = gsap.timeline({
//       id: 'section4TL',
//       scrollTrigger: {
//         id: 'section4Trigger',
//         trigger: '#section4',
//         start: 'top top',
//         end: '+=6000',
//         scrub: true,
//         pin: true,
//         // markers: true,
//         pinType: 'transform',
//         scroller: "#smooth-wrapper",
//         // must uncominted to less the load from GIF in GPU and CPU and Memory
//         // onLeave: () => {
//         //   // لما تخرج من السكشن (تمرير لأسفل)
//         //   const gif = document.getElementById('gifImage') as HTMLImageElement;
//         //   if (gif) {
//         //     gif.style.opacity = '0';      // اخفاء الصورة بصريًا
//         //     gif.src = '';                // إفراغ المصدر لتخفيف التحميل على GPU والذاكرة
//         //   }
//         // },
//         // onEnterBack: () => {
//         //   // لما ترجع تدخل السكشن (تمرير لفوق)
//         //   const gif = document.getElementById('gifImage') as HTMLImageElement;
//         //   if (gif) {
//         //     gif.src = './website materials/footages/footage2_1.gif'; // اعادة تحميل الصورة
//         //     gsap.to(gif, { opacity: 1, duration: 0.5 });            // اظهار الصورة تدريجياً
//         //   }
//         // }
//       },
//       onStart: () => {
//         this.onSectionClick();
//       },
//     });
//     // 3. First text animation from down to its init place
//     this.section4Timeline.fromTo(
//       '#section4Text',
//       { opacity: 0, yPercent: 700, filter: 'blur(20px)', visibility: 'hidden' },
//       { opacity: 1, yPercent: 0, filter: 'blur(0px)', visibility: 'visible', duration: 1, ease: 'power2.inOut' }
//     );

//     // 3. First circle animation (100% to 65%)
//     this.section4Timeline.fromTo(
//       '#circle',
//       { drawSVG: '100% 100%' },
//       { drawSVG: '65% 100%', duration: 1 },
//     );

//     // 4. section4Text2 comes from down
//     this.section4Timeline.fromTo(
//       '#section4Text2',
//       { opacity: 0, yPercent: 700, filter: 'blur(20px)', visibility: 'hidden' },
//       { opacity: 1, yPercent: 0, filter: 'blur(0px)', visibility: 'visible', duration: 1, ease: 'power2.inOut' }
//     );

//     // 5. Circle moves from 65% to 30%
//     this.section4Timeline.fromTo(
//       '#circle',
//       { drawSVG: '65% 100%' },
//       { drawSVG: '30% 100%', duration: 1 }
//     );

//     // 6. section4Text goes up
//     this.section4Timeline.fromTo(
//       '#section4Text',
//       { opacity: 1, yPercent: 0, filter: 'blur(0px)' },
//       { opacity: 0, yPercent: -300, filter: 'blur(20px)', ease: 'power2.inOut', duration: 1 }
//     );

//     // 7. section4Text2 goes up
//     this.section4Timeline.fromTo(
//       '#section4Text2',
//       { opacity: 1, yPercent: 0, filter: 'blur(0px)' },
//       { opacity: 0, yPercent: -300, filter: 'blur(20px)', ease: 'power2.inOut', duration: 1 }
//     );

//     // this.section4Timeline
//     //   .add(() => {
//     //     const video = document.getElementById('videoBackground') as HTMLVideoElement;
//     //     if (video) {
//     //       video.currentTime = 1;
//     //       video.muted = true;
//     //       video.play().then(() => {
//     //         console.log('Video started');
//     //       }).catch(err => {
//     //         console.error('Video playback failed:', err);
//     //       });
//     //     } else {
//     //       console.warn('Video element not found');
//     //     }
//     //   })
//     //   .fromTo(
//     //     '#circle',
//     //     { drawSVG: '30% 100%' },
//     //     { drawSVG: '0% 100%', duration: 1 },
//     //     '<'
//     //   );

//     this.section4Timeline
//       .add(() => {
//         // const video = document.getElementById('videoBackground') as HTMLVideoElement;
//         // console.log(video);
//         this.videoid = 0
//         // if (video) {
//         //   video.muted = true;
//         // video.currentTime = 0;
//         // video.load();
//         // video.play().then(() => {
//         //   console.log('Video started');
//         // }).catch(err => {
//         //   console.error('Video playback failed:', err);
//         // });
//         // } else {
//         //   console.warn('Video element not found');
//         // }
//       })
//       .fromTo(
//         '#circle',
//         { drawSVG: '30% 100%' },
//         { drawSVG: '0% 100%', duration: 1 },
//         '<'
//       );


//     // 8. Circle goes from 30% to 0%
//     // this.section4Timeline.fromTo(
//     //   '#circle',
//     //   { drawSVG: '30% 100%' },
//     //   { drawSVG: '0% 100%', duration: 1 }
//     // );
//     // // 9. GIF render and work
//     // this.section4Timeline.call(() => {
//     //   const gif = document.getElementById('gifImage') as HTMLImageElement;
//     //   const currentSrc = gif.src;
//     //   gif.src = '';
//     //   gif.src = currentSrc;
//     // });
//     // this.section4Timeline.to(
//     //   '#gifImage',
//     //   { opacity: 1, duration: 0.5 },
//     //   '<'
//     // );

//     // 10. Circle scale animation
//     this.section4Timeline.fromTo(
//       '#circle',
//       { attr: { r: 230 } },
//       { attr: { r: 260, cy: 255 }, duration: 1 }
//     ).add('circleText');;

//     // 11. Text sequence
//     this.animateTextSequence(this.section4Timeline, 'circleText');
//   }

//   animateTextSequence(tl: GSAPTimeline, startLabel: string) {
//     const elements2 = this.charSpans.map(span => span.nativeElement);

//     elements2.forEach((el2: HTMLElement, i: number) => {
//       tl.fromTo(
//         el2,
//         { opacity: 0, y: 100, scale: 0.1, transformPerspective: 1000 },
//         {
//           opacity: 1,
//           y: 0,
//           scale: 1,
//           ease: 'back.out(1.7)',
//           duration: 0.6,
//           transformPerspective: 1000,
//         },
//         `${startLabel}+=${i * 0.09}` // start after the label
//       );
//     });

//     tl.set('#CircleText2', { opacity: 1 }, startLabel);

//     document.fonts.ready.then(() => {
//       const split = new SplitText('#CircleText2 h2', {
//         type: 'lines,words,chars',
//         charsClass: 'char',
//         wordsClass: 'word',
//         linesClass: 'line',
//         preserveSpaces: true
//       });
//       tl.fromTo(
//         split.chars,
//         { opacity: 0 },
//         { opacity: 1, duration: 0, stagger: 0.01 },
//         `${startLabel}+=${(elements2.length * 0.10)}`
//       );
//     });
//   }


//   ngOnInit(): void {
//     this.characters2 = this.fullText.split('');
//     gsap.set("#mainLogo", {
//       yPercent: -4
//     });
//   }




//   show: boolean = false;
//   onSectionClick() {
//     document.body.addEventListener('click', (event) => {

//       window.open('/play', '_blank');

//     })
//   }




// }


import { Component, AfterViewInit, ViewChildren, ElementRef, QueryList, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import { TextPlugin } from 'gsap/TextPlugin';
import { Subscription } from 'rxjs';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { VideoBackgroundComponent } from '../../shared/video-background/video-background.component';
import { ReadButtonComponent } from '../../read-button/read-button.component';
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, TextPlugin);
@Component({
  selector: 'app-section4',
  imports: [CommonModule, VideoBackgroundComponent, ReadButtonComponent],
  templateUrl: './section4.component.html',
  styleUrl: './section4.component.scss'
})
export class Section4Component {
  private statusSub!: Subscription;
  fullText = 'More Than Tech';
  characters2: string[] = [];
  private section4Timeline!: GSAPTimeline;
  videoid: number = 1
  @ViewChildren('charSpan2') charSpans!: QueryList<ElementRef>;

  ngAfterViewInit(): void {

    gsap.set("#circle", {
      drawSVG: '100% 100%'
    });
    const existingTrigger = ScrollTrigger.getById('section4Trigger');
    if (existingTrigger) {
      existingTrigger.kill(true);
    }
    if (this.section4Timeline) {
      this.section4Timeline.kill();
    }

    this.section4Timeline = gsap.timeline({
      id: 'section4TL',
      scrollTrigger: {
        id: 'section4Trigger',
        trigger: '#section4',
        start: 'top top',
        end: '+=6000',
        scrub: true,
        pin: true,
        // markers: true,
        pinType: 'transform',
        scroller: "#smooth-wrapper",
        // must uncominted to less the load from GIF in GPU and CPU and Memory
        // onLeave: () => {
        //   // لما تخرج من السكشن (تمرير لأسفل)
        //   const gif = document.getElementById('gifImage') as HTMLImageElement;
        //   if (gif) {
        //     gif.style.opacity = '0';      // اخفاء الصورة بصريًا
        //     gif.src = '';                // إفراغ المصدر لتخفيف التحميل على GPU والذاكرة
        //   }
        // },
        // onEnterBack: () => {
        //   // لما ترجع تدخل السكشن (تمرير لفوق)
        //   const gif = document.getElementById('gifImage') as HTMLImageElement;
        //   if (gif) {
        //     gif.src = './website materials/footages/footage2_1.gif'; // اعادة تحميل الصورة
        //     gsap.to(gif, { opacity: 1, duration: 0.5 });            // اظهار الصورة تدريجياً
        //   }
        // }
      },
      onStart: () => {
        this.onSectionClick();
      },
    });
    // 3. First text animation from down to its init place
    this.section4Timeline.fromTo(
      '#section4Text',
      { opacity: 0, yPercent: 700, filter: 'blur(20px)', visibility: 'hidden' },
      { opacity: 1, yPercent: 0, filter: 'blur(0px)', visibility: 'visible', duration: 1, ease: 'power2.inOut' }
    );

    // 3. First circle animation (100% to 65%)
    this.section4Timeline.fromTo(
      '#circle',
      { drawSVG: '100% 100%' },
      { drawSVG: '65% 100%', duration: 1 },
    );

    // 4. section4Text2 comes from down
    this.section4Timeline.fromTo(
      '#section4Text2',
      { opacity: 0, yPercent: 700, filter: 'blur(20px)', visibility: 'hidden' },
      { opacity: 1, yPercent: 0, filter: 'blur(0px)', visibility: 'visible', duration: 1, ease: 'power2.inOut' }
    );

    // 5. Circle moves from 65% to 30%
    this.section4Timeline.fromTo(
      '#circle',
      { drawSVG: '65% 100%' },
      { drawSVG: '30% 100%', duration: 1 }
    );

    // 6. section4Text goes up
    this.section4Timeline.fromTo(
      '#section4Text',
      { opacity: 1, yPercent: 0, filter: 'blur(0px)' },
      { opacity: 0, yPercent: -300, filter: 'blur(20px)', ease: 'power2.inOut', duration: 1 }
    );

    // 7. section4Text2 goes up
    this.section4Timeline.fromTo(
      '#section4Text2',
      { opacity: 1, yPercent: 0, filter: 'blur(0px)' },
      { opacity: 0, yPercent: -300, filter: 'blur(20px)', ease: 'power2.inOut', duration: 1 }
    );

    // this.section4Timeline
    //   .add(() => {
    //     const video = document.getElementById('videoBackground') as HTMLVideoElement;
    //     if (video) {
    //       video.currentTime = 1;
    //       video.muted = true;
    //       video.play().then(() => {
    //         console.log('Video started');
    //       }).catch(err => {
    //         console.error('Video playback failed:', err);
    //       });
    //     } else {
    //       console.warn('Video element not found');
    //     }
    //   })
    //   .fromTo(
    //     '#circle',
    //     { drawSVG: '30% 100%' },
    //     { drawSVG: '0% 100%', duration: 1 },
    //     '<'
    //   );

    this.section4Timeline
      .add(() => {
        // const video = document.getElementById('videoBackground') as HTMLVideoElement;
        // console.log(video);
        this.videoid = 0
        // if (video) {
        //   video.muted = true;
        // video.currentTime = 0;
        // video.load();
        // video.play().then(() => {
        //   console.log('Video started');
        // }).catch(err => {
        //   console.error('Video playback failed:', err);
        // });
        // } else {
        //   console.warn('Video element not found');
        // }
      })
      .fromTo(
        '#circle',
        { drawSVG: '30% 100%' },
        { drawSVG: '0% 100%', duration: 1 },
        '<'
      );


    // 8. Circle goes from 30% to 0%
    // this.section4Timeline.fromTo(
    //   '#circle',
    //   { drawSVG: '30% 100%' },
    //   { drawSVG: '0% 100%', duration: 1 }
    // );
    // // 9. GIF render and work
    // this.section4Timeline.call(() => {
    //   const gif = document.getElementById('gifImage') as HTMLImageElement;
    //   const currentSrc = gif.src;
    //   gif.src = '';
    //   gif.src = currentSrc;
    // });
    // this.section4Timeline.to(
    //   '#gifImage',
    //   { opacity: 1, duration: 0.5 },
    //   '<'
    // );

    // 10. Circle scale animation
    this.section4Timeline.fromTo(
      '#circle',
      { attr: { r: 230 } },
      { attr: { r: 260, cy: 255 }, duration: 1 }
    ).add('circleText');;

    // 11. Text sequence
    this.animateTextSequence(this.section4Timeline, 'circleText');
  }

  animateTextSequence(tl: GSAPTimeline, startLabel: string) {
    const elements2 = this.charSpans.map(span => span.nativeElement);

    elements2.forEach((el2: HTMLElement, i: number) => {
      tl.fromTo(
        el2,
        { opacity: 0, y: 100, scale: 0.1, transformPerspective: 1000 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: 'back.out(1.7)',
          duration: 0.6,
          transformPerspective: 1000,
        },
        `${startLabel}+=${i * 0.09}` // start after the label
      );
    });

    tl.set('#CircleText2', { opacity: 1 }, startLabel);

    document.fonts.ready.then(() => {
      const split = new SplitText('#CircleText2 h2', {
        type: 'lines,words,chars',
        charsClass: 'char',
        wordsClass: 'word',
        linesClass: 'line',
        preserveSpaces: true
      });
      tl.fromTo(
        split.chars,
        { opacity: 0 },
        { opacity: 1, duration: 0, stagger: 0.01 },
        `${startLabel}+=${(elements2.length * 0.10)}`
      );
    });
  }


  ngOnInit(): void {
    this.characters2 = this.fullText.split('');
    gsap.set("#mainLogo", {
      yPercent: -4
    });
  }

  show: boolean = false;
  onSectionClick() {
    document.body.addEventListener('click', (event) => {

      window.open('/play', '_blank');

    })
  }
}
