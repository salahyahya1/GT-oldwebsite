// import { CommonModule } from '@angular/common';
// import { Component, ElementRef, Input, AfterViewInit, ViewChild, OnChanges, OnDestroy } from '@angular/core';
// import * as THREE from 'three';

// @Component({
//     selector: 'app-cube',
//     imports: [CommonModule],
//     templateUrl: './cube.component.html',
//     styleUrl: './cube.component.scss'
// })
// export class CubeComponent implements AfterViewInit, OnChanges, OnDestroy {
//     @ViewChild('container3D', { static: true }) container3D!: ElementRef;
//     @Input() objToRender: string = 'eye';
//     @Input() rotaiaty!: number;
//     @Input() rotaiatx!: number;
//     @Input() wholeShapeRotaion: string = 'rotate-5';

//     private scene!: THREE.Scene;
//     private camera!: THREE.PerspectiveCamera;
//     private renderer!: THREE.WebGLRenderer;
//     private cube!: THREE.Mesh;
//     private raycaster = new THREE.Raycaster();
//     private mouse = new THREE.Vector2();
//     private animationFrameId: number | null = null;
//     private isHovering = false;
//     private hasMouseMoved = false;
//     private isInitialized = false;
//     private readonly LERP_FACTOR = 0.1;
//     private readonly RAYCAST_THROTTLE = 16;
//     private lastRaycastTime = 0;
//     private backgroundImages = [
//         'assets/images/background1.jpeg',
//         'assets/images/background2.jpeg',
//         'assets/images/background3.jpeg',
//         'assets/images/background5.jpeg',
//         'assets/images/side1.jpeg',
//         'assets/images/side2.jpeg'
//     ];
//     private slideshowInterval: any;
//     private currentImageIndex = 0;
//     private backgroundTextures: THREE.Texture[] = [];
//     private mouseMoveHandler = this.handleMouseMove.bind(this);
//     private resizeHandler = this.handleResize.bind(this);

//     ngAfterViewInit(): void {
//         this.init3DScene();
//         this.setupEventListeners();
//         this.startAnimation();
//     }

//     ngOnChanges(): void { }
//     ngOnDestroy(): void { this.cleanup(); }

//     private init3DScene(): void {
//         if (this.isInitialized) return;
//         this.scene = new THREE.Scene();
//         this.scene.background = null;
//         const container = this.container3D.nativeElement;
//         const width = container.clientWidth;
//         const height = container.clientHeight;
//         this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
//         this.camera.position.z = 3.5; // Adjust camera for proper cube visibility
//         this.renderer = new THREE.WebGLRenderer({
//             alpha: true,
//             antialias: true,
//             powerPreference: 'high-performance'
//         });
//         this.renderer.setSize(width, height);
//         //this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//         this.renderer.outputColorSpace = THREE.SRGBColorSpace;
//         this.renderer.toneMapping = THREE.NoToneMapping;
//         this.renderer.toneMappingExposure = 1.0;
//         this.renderer.shadowMap.enabled = true;
//         this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
//         container.appendChild(this.renderer.domElement);
//         const materials: THREE.MeshStandardMaterial[] = this.preloadTextures();
//         //this.setupLighting();
//         this.createCube(materials);
//         this.isInitialized = true;
//     }

//     private preloadTextures(): THREE.MeshBasicMaterial[] {
//         const imagePaths = [
//             './website materials/pranch/Grand Care/Care 1.jpg',
//             './website materials/pranch/Grand Care/Care 2.jpg',
//             './website materials/pranch/Grand Care/Care 3.jpg',
//             './website materials/pranch/Grand Care/Care 4.jpg',
//             './website materials/pranch/Grand Care/Care 5.jpg',
//             './website materials/pranch/Grand Care/Care 6.jpg',
//         ];
//         const materials: THREE.MeshBasicMaterial[] = [];
//         imagePaths.forEach((path) => {
//             const canvas = document.createElement('canvas');
//             canvas.width = 1024;
//             canvas.height = 1024;
//             const ctx = canvas.getContext('2d')!;
//             ctx.fillStyle = '#fff';
//             ctx.fillRect(0, 0, canvas.width, canvas.height);
//             const img = new window.Image();
//             img.crossOrigin = 'anonymous';
//             img.src = path;
//             img.onload = () => {
//                 // Clear canvas and set white background
//                 ctx.clearRect(0, 0, canvas.width, canvas.height);
//                 ctx.fillStyle = '#ffffff';
//                 ctx.fillRect(0, 0, canvas.width, canvas.height);

//                 // Calculate scale to cover entire canvas (like CSS background-size: cover)
//                 const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
//                 const scaledWidth = img.width * scale;
//                 const scaledHeight = img.height * scale;

//                 // Center the image on canvas
//                 const x = (canvas.width - scaledWidth) / 2;
//                 const y = (canvas.height - scaledHeight) / 2;

//                 // Draw image to cover entire canvas
//                 ctx.drawImage(img, x, y, scaledWidth, scaledHeight);

//                 // Update texture
//                 texture.needsUpdate = true;
//             };
//             const texture = new THREE.Texture(canvas);
//             texture.colorSpace = THREE.SRGBColorSpace;
//             texture.flipY = true; // Fix rotation issue
//             texture.generateMipmaps = true;
//             texture.minFilter = THREE.LinearMipmapLinearFilter;
//             texture.magFilter = THREE.LinearFilter;
//             texture.wrapS = THREE.ClampToEdgeWrapping;
//             texture.wrapT = THREE.ClampToEdgeWrapping;
//             materials.push(new THREE.MeshStandardMaterial({
//                 map: texture,
//                 roughness: 0.7,
//                 metalness: 0.2,
//                 side: THREE.FrontSide
//             }));
//         });
//         // Preload background textures as before
//         const loader = new THREE.TextureLoader();
//         this.backgroundImages.forEach((path) => {
//             const texture = loader.load(path);
//             texture.colorSpace = THREE.SRGBColorSpace;
//             this.backgroundTextures.push(texture);
//         });
//         return materials;
//     }

//     private setupLighting(): void {
//         const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
//         this.scene.add(ambientLight);
//         const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
//         directionalLight.position.set(5, 5, 5);
//         directionalLight.castShadow = true;
//         directionalLight.shadow.mapSize.width = 2048;
//         directionalLight.shadow.mapSize.height = 2048;
//         this.scene.add(directionalLight);
//         const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
//         fillLight.position.set(-5, 0, 5);
//         this.scene.add(fillLight);
//     }

//     private createCube(materials: THREE.MeshStandardMaterial[]): void {
//         const geometry = new THREE.BoxGeometry(2.2, 2.2, 2.2); // Balanced cube size
//         this.cube = new THREE.Mesh(geometry, materials);
//         this.cube.castShadow = true;
//         this.cube.receiveShadow = true;
//         this.scene.add(this.cube);
//     }

//     private setupEventListeners(): void {
//         window.addEventListener('mousemove', this.mouseMoveHandler, { passive: true });
//         window.addEventListener('resize', this.resizeHandler, { passive: true });
//     }

//     private handleMouseMove(event: MouseEvent): void {
//         this.hasMouseMoved = true;
//         const rect = this.renderer.domElement.getBoundingClientRect();
//         this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
//         this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
//     }

//     private handleResize(): void {
//         const container = this.container3D.nativeElement;
//         const width = container.clientWidth;
//         const height = container.clientHeight;
//         this.camera.aspect = width / height;
//         this.camera.updateProjectionMatrix();
//         this.renderer.setSize(width, height);
//     }

//     private startAnimation(): void {
//         const animate = () => {
//             this.animationFrameId = requestAnimationFrame(animate);
//             this.update();
//             this.render();
//         };
//         animate();
//     }

//     private update(): void {
//         this.cube.rotation.y += (this.rotaiaty - this.cube.rotation.y) * this.LERP_FACTOR;
//         this.cube.rotation.x += (this.rotaiatx - this.cube.rotation.x) * this.LERP_FACTOR;
//         const now = performance.now();
//         if (this.hasMouseMoved && now - this.lastRaycastTime > this.RAYCAST_THROTTLE) {
//             this.checkHover();
//             this.lastRaycastTime = now;
//         }
//     }

//     private checkHover(): void {
//         this.raycaster.setFromCamera(this.mouse, this.camera);
//         const intersects = this.raycaster.intersectObject(this.cube);
//         const isCurrentlyHovering = intersects.length > 0;
//         if (isCurrentlyHovering && !this.isHovering) {
//             this.isHovering = true;
//             this.startBackgroundSlideshow();
//         } else if (!isCurrentlyHovering && this.isHovering) {
//             this.isHovering = false;
//             this.stopBackgroundSlideshow();
//         }
//     }

//     private render(): void {
//         this.renderer.render(this.scene, this.camera);
//     }

//     private startBackgroundSlideshow(): void {
//         if (this.slideshowInterval) return;
//         this.slideshowInterval = setInterval(() => {
//             this.currentImageIndex = (this.currentImageIndex + 1) % this.backgroundTextures.length;
//             this.scene.background = this.backgroundTextures[this.currentImageIndex];
//         }, 200);
//     }

//     private stopBackgroundSlideshow(): void {
//         if (this.slideshowInterval) {
//             clearInterval(this.slideshowInterval);
//             this.slideshowInterval = null;
//         }
//     }

//     private cleanup(): void {
//         if (this.animationFrameId) {
//             cancelAnimationFrame(this.animationFrameId);
//         }
//         if (this.slideshowInterval) {
//             clearInterval(this.slideshowInterval);
//         }
//         window.removeEventListener('mousemove', this.mouseMoveHandler);
//         window.removeEventListener('resize', this.resizeHandler);
//         if (this.renderer) {
//             this.renderer.dispose();
//         }
//         if (this.scene) {
//             this.scene.traverse((object) => {
//                 if (object instanceof THREE.Mesh) {
//                     object.geometry.dispose();
//                     if (Array.isArray(object.material)) {
//                         object.material.forEach(material => material.dispose());
//                     } else {
//                         object.material.dispose();
//                     }
//                 }
//             });
//         }
//         this.backgroundTextures.forEach(texture => texture.dispose());
//         this.backgroundTextures = [];
//     }
// }





import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, AfterViewInit, ViewChild, OnChanges, OnDestroy } from '@angular/core';
import * as THREE from 'three';

@Component({
    selector: 'app-cube',
    imports: [CommonModule],
    templateUrl: './cube.component.html',
    styleUrl: './cube.component.scss'
})
export class CubeComponent implements AfterViewInit, OnChanges, OnDestroy {
    @ViewChild('container3D', { static: true }) container3D!: ElementRef;
    @Input() objToRender: string = 'eye';
    @Input() rotaiaty!: number;
    @Input() rotaiatx!: number;
    @Input() wholeShapeRotaion: string = 'rotate-5';

    private scene!: THREE.Scene;
    private camera!: THREE.PerspectiveCamera;
    private renderer!: THREE.WebGLRenderer;
    private cube!: THREE.Mesh;
    private raycaster = new THREE.Raycaster();
    private mouse = new THREE.Vector2();
    private animationFrameId: number | null = null;
    private isHovering = false;
    private hasMouseMoved = false;
    private isInitialized = false;
    private readonly LERP_FACTOR = 0.1;
    private readonly RAYCAST_THROTTLE = 16;
    private lastRaycastTime = 0;
    private backgroundImages = [
        'assets/images/background1.jpeg',
        'assets/images/background2.jpeg',
        'assets/images/background3.jpeg',
        'assets/images/background5.jpeg',
        'assets/images/side1.jpeg',
        'assets/images/side2.jpeg'
    ];
    private slideshowInterval: any;
    private currentImageIndex = 0;
    private backgroundTextures: THREE.Texture[] = [];
    private mouseMoveHandler = this.handleMouseMove.bind(this);
    private resizeHandler = this.handleResize.bind(this);

    ngAfterViewInit(): void {
        this.init3DScene();
        this.setupEventListeners();
        this.startAnimation();
    }

    ngOnChanges(): void { }
    ngOnDestroy(): void { this.cleanup(); }

    private init3DScene(): void {
        if (this.isInitialized) return;

        this.scene = new THREE.Scene();
        this.scene.background = null;

        const container = this.container3D.nativeElement;
        const width = container.clientWidth;
        const height = container.clientHeight;

        this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
        this.camera.position.z = 3.5;

        this.renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.NoToneMapping;
        this.renderer.toneMappingExposure = 1.0;

        container.appendChild(this.renderer.domElement);

        const materials: THREE.MeshBasicMaterial[] = this.preloadTextures();
        this.createCube(materials);

        this.isInitialized = true;
    }

    private preloadTextures(): THREE.MeshBasicMaterial[] {
        const imagePaths = [
            './website materials/pranch/Grand Care/Care 1.jpg',
            './website materials/pranch/Grand Care/Care 2.jpg',
            './website materials/pranch/Grand Care/Care 3.jpg',
            './website materials/pranch/Grand Care/Care 4.jpg',
            './website materials/pranch/Grand Care/Care 5.jpg',
            './website materials/pranch/Grand Care/Care 6.jpg',
        ];

        const materials: THREE.MeshBasicMaterial[] = [];

        imagePaths.forEach((path) => {
            const canvas = document.createElement('canvas');
            canvas.width = 1024;
            canvas.height = 1024;
            const ctx = canvas.getContext('2d')!;
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const img = new window.Image();
            img.crossOrigin = 'anonymous';
            img.src = path;

            const texture = new THREE.Texture(canvas);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.flipY = true;
            texture.generateMipmaps = true;
            texture.minFilter = THREE.LinearMipmapLinearFilter;
            texture.magFilter = THREE.LinearFilter;
            texture.wrapS = THREE.ClampToEdgeWrapping;
            texture.wrapT = THREE.ClampToEdgeWrapping;

            img.onload = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const scaledWidth = img.width * scale;
                const scaledHeight = img.height * scale;
                const x = (canvas.width - scaledWidth) / 2;
                const y = (canvas.height - scaledHeight) / 2;

                ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
                texture.needsUpdate = true;
            };

            const material = new THREE.MeshBasicMaterial({
                map: texture,
                side: THREE.FrontSide
            });

            materials.push(material);
        });

        const loader = new THREE.TextureLoader();
        this.backgroundImages.forEach((path) => {
            const texture = loader.load(path);
            texture.colorSpace = THREE.SRGBColorSpace;
            this.backgroundTextures.push(texture);
        });

        return materials;
    }

    private createCube(materials: THREE.MeshBasicMaterial[]): void {
        const geometry = new THREE.BoxGeometry(2.2, 2.2, 2.2);
        this.cube = new THREE.Mesh(geometry, materials);
        this.scene.add(this.cube);
    }

    private setupEventListeners(): void {
        window.addEventListener('mousemove', this.mouseMoveHandler, { passive: true });
        window.addEventListener('resize', this.resizeHandler, { passive: true });
    }

    private handleMouseMove(event: MouseEvent): void {
        this.hasMouseMoved = true;
        const rect = this.renderer.domElement.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    private handleResize(): void {
        const container = this.container3D.nativeElement;
        const width = container.clientWidth;
        const height = container.clientHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    private startAnimation(): void {
        const animate = () => {
            this.animationFrameId = requestAnimationFrame(animate);
            this.update();
            this.render();
        };
        animate();
    }

    private update(): void {
        this.cube.rotation.y += (this.rotaiaty - this.cube.rotation.y) * this.LERP_FACTOR;
        this.cube.rotation.x += (this.rotaiatx - this.cube.rotation.x) * this.LERP_FACTOR;

        const now = performance.now();
        if (this.hasMouseMoved && now - this.lastRaycastTime > this.RAYCAST_THROTTLE) {
            this.checkHover();
            this.lastRaycastTime = now;
        }
    }

    private checkHover(): void {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObject(this.cube);
        const isCurrentlyHovering = intersects.length > 0;

        if (isCurrentlyHovering && !this.isHovering) {
            this.isHovering = true;
            this.startBackgroundSlideshow();
        } else if (!isCurrentlyHovering && this.isHovering) {
            this.isHovering = false;
            this.stopBackgroundSlideshow();
        }
    }

    private render(): void {
        this.renderer.render(this.scene, this.camera);
    }

    private startBackgroundSlideshow(): void {
        if (this.slideshowInterval) return;
        this.slideshowInterval = setInterval(() => {
            this.currentImageIndex = (this.currentImageIndex + 1) % this.backgroundTextures.length;
            this.scene.background = this.backgroundTextures[this.currentImageIndex];
        }, 200);
    }

    private stopBackgroundSlideshow(): void {
        if (this.slideshowInterval) {
            clearInterval(this.slideshowInterval);
            this.slideshowInterval = null;
        }
    }

    private cleanup(): void {
        if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
        if (this.slideshowInterval) clearInterval(this.slideshowInterval);
        window.removeEventListener('mousemove', this.mouseMoveHandler);
        window.removeEventListener('resize', this.resizeHandler);

        if (this.renderer) this.renderer.dispose();

        if (this.scene) {
            this.scene.traverse((object) => {
                if (object instanceof THREE.Mesh) {
                    object.geometry.dispose();
                    if (Array.isArray(object.material)) {
                        object.material.forEach(mat => mat.dispose());
                    } else {
                        object.material.dispose();
                    }
                }
            });
        }

        this.backgroundTextures.forEach(texture => texture.dispose());
        this.backgroundTextures = [];
    }
}
