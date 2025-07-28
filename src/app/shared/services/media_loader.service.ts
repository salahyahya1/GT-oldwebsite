import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface MediaItem {
  src: string;
  type: 'image' | 'video';
  loaded: boolean;
  error: boolean;
}

export interface LoaderState {
  isLoading: boolean;
  totalItems: number;
  loadedItems: number;
  progress: number;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class MediaLoaderService {
  private mediaItems: MediaItem[] = [];
  private loaderSubject = new BehaviorSubject<LoaderState>({
    isLoading: false,
    totalItems: 0,
    loadedItems: 0,
    progress: 0,
    message: ''
  });
loadend:boolean=false;
  public loader$ = this.loaderSubject.asObservable();

  // قائمة بجميع الصور والفيديوهات في الموقع
  private readonly mediaList: Array<{src: string, type: 'image' | 'video'}> = [
    // الصور الرئيسية
    { src: './website materials/logos/GT LOGOS All Divisions (2)-09afterEdit.PNG', type: 'image' },
    { src: './website materials/logos/mainlogot.PNG', type: 'image' },
    { src: './website materials/logos/GT LOGOS All Divisions (2)-03.png', type: 'image' },
    { src: './website materials/About us.jpg', type: 'image' },
    { src: './website materials/Untitled-4-10 1.jpg', type: 'image' },
    { src: './website materials/tn copy2.jpg', type: 'image' },
    
    // فيديوهات الخلفية
    { src: './website materials/footages/Comp 1_1.mp4', type: 'video' },
    { src: './website materials/footages/Nested Sequence 082 (1).mp4', type: 'video' },
    { src: './website materials/footages/footage3.mp4', type: 'video' },
    { src: './grand-care/ed1 f.mp4', type: 'video' },
    { src: './grand-care/1_1.mp4', type: 'video' },
    { src: './about-us/Comp 12.mp4', type: 'video' },
    { src: './about-us/Comp 13.mp4', type: 'video' },
    { src: './about-us/Untitled Video (1).mp4', type: 'video' },
    { src: './website materials/bb.mp4', type: 'video' },
    
    // صور المنتجات
    { src: './website materials/product logos final/image.png', type: 'image' },
    { src: './website materials/product logos final/i library .jpg', type: 'image' },
    { src: './website materials/product logos final/brainiacsCroped.png', type: 'image' },
    { src: './website materials/product logos final/Sari3Croped.png', type: 'image' },
    { src: './website materials/product logos final/playit.png', type: 'image' },
    { src: './website materials/product logos final/itammen.png', type: 'image' },
    
    // صور الشركاء
    { src: './website materials/partners colored/1.png', type: 'image' },
    { src: './website materials/partners colored/2.png', type: 'image' },
    { src: './website materials/partners colored/3.png', type: 'image' },
    { src: './website materials/partners colored/4.png', type: 'image' },
    { src: './website materials/partners colored/5.png', type: 'image' },
    { src: './website materials/partners colored/6.png', type: 'image' },
    { src: './website materials/partners colored/7.png', type: 'image' },
    { src: './website materials/partners colored/8.png', type: 'image' },
    { src: './website materials/partners colored/9.png', type: 'image' },
    { src: './website materials/partners colored/10.png', type: 'image' },
    { src: './website materials/partners colored/11.png', type: 'image' },
    { src: './website materials/partners colored/12.png', type: 'image' },
    { src: './website materials/partners colored/13.png', type: 'image' },
    { src: './website materials/partners colored/14.png', type: 'image' },
    { src: './website materials/partners colored/15.png', type: 'image' },
    { src: './website materials/partners colored/16.png', type: 'image' },
    { src: './website materials/partners colored/17.png', type: 'image' },
    { src: './website materials/partners colored/18.png', type: 'image' },
    { src: './website materials/partners colored/19.png', type: 'image' },
    { src: './website materials/partners colored/20.png', type: 'image' },
    { src: './website materials/partners colored/21.png', type: 'image' },
    { src: './website materials/partners colored/22.png', type: 'image' },
    { src: './website materials/partners colored/23.png', type: 'image' },
    { src: './website materials/partners colored/24.png', type: 'image' },
    { src: './website materials/partners colored/25.png', type: 'image' },
    { src: './website materials/partners colored/26.png', type: 'image' },
    { src: './website materials/partners colored/27.png', type: 'image' },
    { src: './website materials/partners colored/28.png', type: 'image' },
    { src: './website materials/partners colored/29.png', type: 'image' },
    { src: './website materials/partners colored/30 - Copy.png', type: 'image' },
    
    // صور المنتجات التفصيلية
    { src: './products/FUNTASY/mockups/mockup-funtasy-1.jpg', type: 'image' },
    { src: './products/FUNTASY/mockups/mockup-funtasy-2.jpg', type: 'image' },
    { src: './products/FUNTASY/assets/1.jpg', type: 'image' },
    { src: './products/FUNTASY/assets/2.jpg', type: 'image' },
    { src: './products/FUNTASY/assets/3.jpg', type: 'image' },
    { src: './products/FUNTASY/assets/5.jpg', type: 'image' },
    { src: './products/FUNTASY/png/1.png', type: 'image' },
    { src: './products/FUNTASY/png/2.png', type: 'image' },
    { src: './products/FUNTASY/png/3.png', type: 'image' },
    { src: './products/FUNTASY/png/4.png', type: 'image' },
    { src: './products/FUNTASY/png/5.png', type: 'image' },
    { src: './products/FUNTASY/png/6.png', type: 'image' },
    { src: './products/FUNTASY/png/7.png', type: 'image' },
    { src: './products/FUNTASY/funtasy.png', type: 'image' },
    { src: './products/brainiacs/MOCKUPS/MOCKUP (1).jpg', type: 'image' },
    { src: './products/brainiacs/MOCKUPS/MOCKUP (2).jpg', type: 'image' },
    { src: './products/brainiacs/PNG/1.jpg', type: 'image' },
    { src: './products/brainiacs/PNG/2.jpg', type: 'image' },
    { src: './products/brainiacs/PNG/7.png', type: 'image' },
    { src: './products/brainiacs/PNG/cover.jpg', type: 'image' },
    { src: './products/brainiacs/PNG/1.png', type: 'image' },
    { src: './products/brainiacs/PNG/2.png', type: 'image' },
    { src: './products/brainiacs/PNG/3.png', type: 'image' },
    { src: './products/brainiacs/PNG/5.png', type: 'image' },
    { src: './products/brainiacs/PNG/6.png', type: 'image' },
    { src: './products/brainiacs/PNG/9.png', type: 'image' },
    { src: './products/brainiacs/Asset 41.png', type: 'image' },
    { src: './products/brainiacs/pngs/1 2.png', type: 'image' },
    { src: './products/brainiacs/pngs/1.png', type: 'image' },
    { src: './products/brainiacs/pngs/2 2.png', type: 'image' },
    { src: './products/brainiacs/pngs/2.png', type: 'image' },
    { src: './products/brainiacs/pngs/3.png', type: 'image' },
    { src: './products/brainiacs/pngs/4.png', type: 'image' },
    { src: './products/brainiacs/pngs/5.png', type: 'image' },
    { src: './products/brainiacs/pngs/6.png', type: 'image' },
    { src: './products/brainiacs/pngs/7.png', type: 'image' },
    
    // صور أخرى
    { src: './about-us/Untitled-1-01.png', type: 'image' },
    { src: './about-us/About us.jpg', type: 'image' },
    { src: './grand-care/Footage 2 trans element 2.gif', type: 'image' },
    { src: './website materials/loading.gif', type: 'image' }
  ];

  startLoading() {
    this.mediaItems = this.mediaList.map(item => ({
        src: item.src,
        type: item.type as 'image' | 'video',
        loaded: false,
        error: false
      }));
    

    this.loaderSubject.next({
      isLoading: true,
      totalItems: this.mediaItems.length,
      loadedItems: 0,
      progress: 0,
      message: 'Loading content ...'
    });

    this.loadAllMedia();
this.loadend=true;
  }

  private loadAllMedia() {
    let loadedCount = 0;
    const totalItems = this.mediaItems.length;

    this.mediaItems.forEach((item, index) => {
      if (item.type === 'image') {
        this.loadImage(item.src, index);
      } else {
        this.loadVideo(item.src, index);
      }
    });

    // مراقبة التحميل
    const checkProgress = () => {
      loadedCount = this.mediaItems.filter(item => item.loaded).length;
      const progress = Math.round((loadedCount / totalItems) * 100);
      
      this.loaderSubject.next({
        isLoading: true,
        totalItems,
        loadedItems: loadedCount,
        progress,
        message: `Loading content... ${progress}%`
      });

      if (loadedCount < totalItems) {
        setTimeout(checkProgress, 100);
      } else {
        // إخفاء loader بعد ثانيتين
        setTimeout(() => {
          this.loaderSubject.next({
            isLoading: false,
            totalItems,
            loadedItems: loadedCount,
            progress: 100,
            message: 'Downloaded successfully!'
          });
          this.loadend = true;
        }, 2000);
      }
    };

    checkProgress();
  }

  private loadImage(src: string, index: number) {
    const img = new Image();
    
    img.onload = () => {
      this.mediaItems[index].loaded = true;
    };
    
    img.onerror = () => {
      this.mediaItems[index].error = true;
      this.mediaItems[index].loaded = true; // نعتبره محمل حتى لو فشل
    };
    
    img.src = src;
  }

//   private loadVideo(src: string, index: number) {
//     const video = document.createElement('video');
//     video.muted = true;
//     video.preload = 'auto';
  
//     video.oncanplaythrough = () => {
//       this.mediaItems[index].loaded = true;
//     };
  
//     video.onerror = () => {
//       this.mediaItems[index].error = true;
//       this.mediaItems[index].loaded = true;
//     };
  
//     video.src = src;
//   }

private async loadVideo(src: string, index: number) {
    try {
      const response = await fetch(src);
      
      if (!response.ok) throw new Error('فشل التحميل');
  
      const blob = await response.blob();
  
      // إنشاء فيديو من الـ Blob
      const videoUrl = URL.createObjectURL(blob);
      const video = document.createElement('video');
  
      video.muted = true;
      video.preload = 'metadata';
      video.src = videoUrl;
  
      // ننتظر لحد ما يجهز
      video.oncanplaythrough = () => {
        this.mediaItems[index].loaded = true;
        URL.revokeObjectURL(videoUrl); // تنظيف بعد التحميل
      };
  
      video.onerror = () => {
        this.mediaItems[index].error = true;
        this.mediaItems[index].loaded = true;
        URL.revokeObjectURL(videoUrl);
      };
  
      // نجبر المتصفح على تحميل الفيديو ببدء التشغيل ثم إيقافه
      video.load();
    } catch (error) {
      this.mediaItems[index].error = true;
      this.mediaItems[index].loaded = true;
      console.error('Error loading video:', error);
    }
  }
  
  getLoadingState() {
    return this.loaderSubject.value;
  }
}