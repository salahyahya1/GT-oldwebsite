import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, AfterViewInit, ViewChild, OnChanges } from '@angular/core';
import * as THREE from 'three';

@Component({
    selector: 'app-cube',
    imports: [CommonModule],
    templateUrl: './cube.component.html',
    styleUrl: './cube.component.scss'
})

export class CubeComponent implements AfterViewInit, OnChanges {
    @ViewChild('container3D', { static: true }) container3D!: ElementRef;
    @Input() objToRender: string = 'eye';
    @Input() rotaiaty!: number;
    @Input() rotaiatx!: number;
    @Input() wholeShapeRotaion: string = 'rotate-5';
    private scene!: THREE.Scene;
    private camera!: THREE.PerspectiveCamera;
    private renderer!: THREE.WebGLRenderer;
    private cube!: THREE.Mesh;
    // private mouse = { x: 0, y: 0 };
    private rotationSpeed = 0.01;  // Speed of cube rotation
    private isRotating = true;  // To control the stop at the first side
    private mouse = new THREE.Vector2();
    private isHovering = false;
    private hasMouseMoved = false;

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
    private isMouseMoving = false;


    private raycaster = new THREE.Raycaster();



    ngAfterViewInit(): void {
        this.init3DScene();
        this.animate();
        // this.setupScrollAnimation();




    }


    private init3DScene(): void {
        // Set up scene
        this.scene = new THREE.Scene();
        // this.scene.background = new THREE.Color(0x222222);
        // this.scene.background = new THREE.Color(0xffffff);
        this.scene.background = null;

        // Set up camera
        const width = this.container3D.nativeElement.clientWidth;
        const height = this.container3D.nativeElement.clientHeight;
        const fov = 75;
        const near = 0.1;
        const far = 1000;
        this.camera = new THREE.PerspectiveCamera(fov, width / height, near, far);
        this.camera.position.z = 2.7;

        // Set up renderer
        this.renderer = new THREE.WebGLRenderer({ alpha: true });
        this.renderer.setSize(width, height);
        this.container3D.nativeElement.appendChild(this.renderer.domElement);


        const loader = new THREE.TextureLoader();
        const imagePaths = [
            './website materials/pranch/Grand Care/Care 1.jpg',
            './website materials/pranch/Grand Care/Care 2.jpg',
            './website materials/pranch/Grand Care/Care 3.jpg',
            './website materials/pranch/Grand Care/Care 4.jpg',
            './website materials/pranch/Grand Care/Care 5.jpg', // front
            './website materials/pranch/Grand Care/Care 6.jpg',
        ];

        const borderedTextures = imagePaths.map((path) => {
            const canvas = document.createElement('canvas');
            canvas.width = 512;
            canvas.height = 512;

            const context = canvas.getContext('2d')!;
            const image = new Image();
            image.src = path;

            const texture = new THREE.Texture(canvas);

            image.onload = () => {
                // Draw white border
                context.fillStyle = 'white';
                context.fillRect(0, 0, canvas.width, canvas.height);

                // Draw image inside with padding to create visible border
                context.drawImage(image, 10, 10, canvas.width - 20, canvas.height - 20);

                texture.needsUpdate = true;
            };

            return new THREE.MeshStandardMaterial({ map: texture });
        });


        // Add light
        const light = new THREE.AmbientLight(0xffffff);
        this.scene.add(light);

        // Create cube with different textures
        // const loader = new THREE.TextureLoader();
        // const materials = [
        //     new THREE.MeshStandardMaterial({ map: loader.load('./website materials/pranch/Grand Care/Care 1.jpg') }),
        //     new THREE.MeshStandardMaterial({ map: loader.load('./website materials/pranch/Grand Care/Care 2.jpg') }),
        //     new THREE.MeshStandardMaterial({ map: loader.load('./website materials/pranch/Grand Care/Care 3.jpg') }),
        //     new THREE.MeshStandardMaterial({ map: loader.load('./website materials/pranch/Grand Care/Care 4.jpg') }),
        //     new THREE.MeshStandardMaterial({ map: loader.load('./website materials/pranch/Grand Care/Care 5.jpg') }), //front face
        //     new THREE.MeshStandardMaterial({ map: loader.load('./website materials/pranch/Grand Care/Care 6.jpg') }),
        // ];

        const materials = borderedTextures;

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        const boxHelper = new THREE.BoxHelper(this.cube, 0xffff00);
        this.scene.add(boxHelper);



        // const geometry = new THREE.BoxGeometry(1.1, 1.1, 1.1);
        const geometry = new THREE.BoxGeometry(2, 2, 2);
        this.cube = new THREE.Mesh(geometry, materials);
        this.scene.add(this.cube);
        //


        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(ambientLight, directionalLight);

        // خامة ناعمة
        const material = new THREE.MeshStandardMaterial({
            map: loader.load('assets/images/face1.jpg'),
            roughness: 0.4,
            metalness: 0.3,
        });
        // Handle mouse movement
        // window.addEventListener('mousemove', (event) => {
        window.addEventListener('mousemove', (event) => {
            this.hasMouseMoved = true;
            const rect = this.renderer.domElement.getBoundingClientRect();
            this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            const width = this.container3D.nativeElement.clientWidth;
            const height = this.container3D.nativeElement.clientHeight;
            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(width, height);
        });
    }
    ngOnChanges() {
        // console.log(this.rotaiaty);
    }
    private animate = () => {
        requestAnimationFrame(this.animate);

        // Rotate the cube from right to left
        // if (this.isRotating) {
        //     // this.cube.rotation.y -= this.rotationSpeed;
        //     this.cube.rotation.x += this.rotationSpeed * 0.01;
        //     if (this.cube.rotation.x >= 2 * Math.PI) {
        //         this.cube.rotation.x = 0; // Reset to side 0 exactly
        //         this.isRotating = false;  // Stop rotating
        //     }
        // }

        // Adjust the rotation of the cube based on the mouse movement
        const mouseX = this.mouse.x * Math.PI / 10; // Adjust mouse X movement (slow down effect)
        const mouseY = this.mouse.y * Math.PI / 10; // Adjust mouse Y movement (slow down effect)

        // Only the front face should follow the mouse (horizontal and vertical axis)
        // this.cube.rotation.x = -mouseY * 0.5;
        // this.cube.rotation.y = mouseX * 0.5;
        // this.cube.rotation.x = -mouseY * 0.2;
        // this.cube.rotation.y = mouseX * 0.2;

        // this.cube.rotation.y = this.rotaiaty;
        this.cube.rotation.y += (this.rotaiaty - this.cube.rotation.y) * 0.1;
        this.cube.rotation.x += (this.rotaiatx - this.cube.rotation.x) * 0.1;
        // this.cube.rotation.z = Math.PI / 10;


        // console.log(Math.PI / 2);


        // Update raycaster to detect hover


        // Hover detection
        if (this.hasMouseMoved) {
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

        this.renderer.render(this.scene, this.camera);

    };

    private startBackgroundSlideshow(): void {
        if (this.slideshowInterval) return; // Already running

        this.slideshowInterval = setInterval(() => {
            this.currentImageIndex = (this.currentImageIndex + 1) % this.backgroundImages.length;
            const textureLoader = new THREE.TextureLoader();
            textureLoader.load(this.backgroundImages[this.currentImageIndex], (texture) => {
                this.scene.background = texture;
            });
        }, 200);  // Change every 1 second (adjust as needed)
    }

    private stopBackgroundSlideshow(): void {
        if (this.slideshowInterval) {
            clearInterval(this.slideshowInterval);
            this.slideshowInterval = null;
            // Optionally reset to default background:
            // this.scene.background = new THREE.Color(0x222222);
        }
    }

    // private setupScrollAnimation(): void {
    //     ScrollTrigger.create({
    //         trigger: '#cube-section',     // سكشن المكعب
    //         start: 'top center',
    //         end: 'bottom center',
    //         scrub: true,
    //         onUpdate: (self) => {
    //             const progress = self.progress; // من 0 إلى 1
    //             this.cube.rotation.y = progress * Math.PI * 2; // لفة كاملة مع السكروول
    //         }
    //     });
    // }



};





