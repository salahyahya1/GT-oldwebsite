// cube-dynamic-twelve.component.ts
import {
  Component,
  Input,
  ElementRef,
  AfterViewInit,
  ViewChild,
  OnDestroy,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-cube-dynamic',
  standalone: true,
  template: `<div #container3D class="cube-canvas w-full max-w-[400px] aspect-square mx-auto rounded-lg"></div>`,
  styles: [
    `.cube-canvas {
  width: 100%;
  aspect-ratio: 1 / 1;
  max-width: 400px;
  max-height: 400px;
  min-width: 200px;
  min-height: 200px;
  margin: 0 auto;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  overflow: visible;
}
.cube-canvas canvas {
  width: 100% !important;
  height: 100% !important;
  display: block;
  position: absolute;
  top: 0;
  left: 0;
}`
  ]
})
export class CubeDynamicComponent implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('container3D', { static: true }) containerRef!: ElementRef;
  @Input() images: string[] = []; // Should have 12 paths
  @Input() scrollProgress: number = 0; // From 0 to 1

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private cube!: THREE.Mesh;
  private materials: THREE.MeshBasicMaterial[] = [];
  private loader = new THREE.TextureLoader();
  private initialized = false;
  private animationFrameId: number | null = null;

  ngAfterViewInit(): void {
    this.init3DScene();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.initialized || !this.images.length) return;

    const stepIndex = Math.floor(this.scrollProgress * 12); // 0 to 11
    const faceIndex = stepIndex % 6;
    const imageIndex = stepIndex % this.images.length;

    this.loader.load(this.images[imageIndex], (texture) => {
      this.materials[faceIndex].map = texture;
      this.materials[faceIndex].map!.needsUpdate = true;
    });
  }

  private init3DScene(): void {
    const container = this.containerRef.nativeElement;
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    this.scene = new THREE.Scene();
    this.scene.background = null;

    this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    this.camera.position.z = 3.5;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.toneMappingExposure = 1.0;

    container.appendChild(this.renderer.domElement);

    // Create 6 blank materials
    this.materials = Array.from({ length: 6 }).map(() =>
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );

    const geometry = new THREE.BoxGeometry(2.2, 2.2, 2.2);
    this.cube = new THREE.Mesh(geometry, this.materials);
    this.scene.add(this.cube);

    this.initialized = true;
    this.animate();
  }

  private animate(): void {
    const loop = () => {
      this.animationFrameId = requestAnimationFrame(loop);
      this.cube.rotation.y += 0.01;
      this.cube.rotation.x += 0.005;
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }

  ngOnDestroy(): void {
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    if (this.renderer) this.renderer.dispose();
    this.materials.forEach(mat => mat.map?.dispose());
    if (this.scene) {
      this.scene.traverse(obj => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
    }
  }
}