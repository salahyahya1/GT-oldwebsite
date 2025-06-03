import { Injectable } from '@angular/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

@Injectable({
  providedIn: 'root'
})
export class AnimationControlService {
  private sectionTriggers: Record<string, ScrollTrigger[]> = {};
  private sectionTimelines: Record<string, gsap.core.Timeline[]> = {};
  private sectionAnimations: Record<string, gsap.core.Animation[]> = {};

  // تسجيل ScrollTrigger
  registerTrigger(sectionId: string, trigger: ScrollTrigger) {
    if (!this.sectionTriggers[sectionId]) {
      this.sectionTriggers[sectionId] = [];
    }
    if (!this.sectionTriggers[sectionId].includes(trigger)) {
      this.sectionTriggers[sectionId].push(trigger);
    }
  }

  // تسجيل Timeline
  registerTimeline(sectionId: string, tl: gsap.core.Timeline) {
    if (!this.sectionTimelines[sectionId]) {
      this.sectionTimelines[sectionId] = [];
    }
    if (!this.sectionTimelines[sectionId].includes(tl)) {
      this.sectionTimelines[sectionId].push(tl);
      const trigger = tl.scrollTrigger;
      if (trigger) {
        this.registerTrigger(sectionId, trigger);
      }
    }
  }

  // تسجيل أنيميشن مستقل (غير مرتبط بـ timeline)
  registerAnimation(sectionId: string, animation: gsap.core.Animation) {
    if (!this.sectionAnimations[sectionId]) {
      this.sectionAnimations[sectionId] = [];
    }
    if (!this.sectionAnimations[sectionId].includes(animation)) {
      this.sectionAnimations[sectionId].push(animation);
    }
  }

  // تعطيل الأنيميشنات لسكشن معين
  disableSection(sectionId: string) {
    if (this.sectionTriggers[sectionId]) {
      this.sectionTriggers[sectionId].forEach(trigger => trigger.disable());
    }
    if (this.sectionTimelines[sectionId]) {
      this.sectionTimelines[sectionId].forEach(tl => tl.pause());
    }
    if (this.sectionAnimations[sectionId]) {
      this.sectionAnimations[sectionId].forEach(anim => anim.pause());
    }
    console.log(`⏸️ Animations paused for section: ${sectionId}`);
  }

  // تمكين الأنيميشنات لسكشن معين
  enableSection(sectionId: string) {
    if (this.sectionTriggers[sectionId]) {
      this.sectionTriggers[sectionId].forEach(trigger => trigger.enable());
    }
    if (this.sectionTimelines[sectionId]) {
      this.sectionTimelines[sectionId].forEach(tl => tl.play());
    }
    if (this.sectionAnimations[sectionId]) {
      this.sectionAnimations[sectionId].forEach(anim => anim.play());
    }
    console.log(`▶️ Animations enabled for section: ${sectionId}`);
  }

  // تنظيف كل الأنيميشنات لسكشن معين
  clearAnimationsForSection(sectionId: string) {
    if (this.sectionTriggers[sectionId]) {
      this.sectionTriggers[sectionId].forEach(trigger => trigger.kill(true));
      delete this.sectionTriggers[sectionId];
    }
    if (this.sectionTimelines[sectionId]) {
      this.sectionTimelines[sectionId].forEach(tl => tl.kill());
      delete this.sectionTimelines[sectionId];
    }
    if (this.sectionAnimations[sectionId]) {
      this.sectionAnimations[sectionId].forEach(anim => anim.kill());
      delete this.sectionAnimations[sectionId];
    }
    console.log(`✅ Cleanup done for section: ${sectionId}`);
  }

  // تنظيف كل شيء (اختياري)
  clearAll() {
    Object.keys(this.sectionTriggers).forEach(this.clearAnimationsForSection.bind(this));
  }
}