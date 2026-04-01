import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  PLATFORM_ID,
  SimpleChanges,
  ViewChild,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import * as THREE from 'three';

@Component({
  selector: 'app-grand-3d-card',
  standalone: true,
  imports: [],
  templateUrl: './grand-3d-card.html',
  styleUrl: './grand-3d-card.css',
})
export class Grand3dCard implements AfterViewInit, OnChanges, OnDestroy {
  /** Path to the image shown on the front face of the card.
   *  Change this path to swap the image at any time. */
  @Input() imagePath: string = 'website materials/mainlogo.png';

  /** Background colour for the back face and sides (hex string e.g. "#1A1A1A") */
  @Input() bgColor: string = '#1A1A1A';

  /** Hero/landing page mode: auto-spin, transparent bg, no controls, mouse-follow */
  @Input() heroMode = false;

  /** Show control buttons (Reset, Spin, Flip) */
  @Input() showControls = true;

  @ViewChild('canvas') canvasRef!: ElementRef<HTMLDivElement>;

  private readonly platformId = inject(PLATFORM_ID);

  /** Exposed for template (spinning state) */
  get isSpinning(): boolean {
    return this.spinning;
  }

  // ── Three.js objects ──────────────────────────────────────────────────────
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private cardGroup!: THREE.Group;
  private frontMesh!: THREE.Mesh;
  private backMesh!: THREE.Mesh;
  private bodyMesh!: THREE.Mesh;
  private frontMat!: THREE.MeshBasicMaterial;
  private backMat!: THREE.MeshBasicMaterial;
  private animFrameId = 0;
  private readonly texLoader = new THREE.TextureLoader();

  // ── Card geometry constants (rounded corners, substantial thickness) ───────
  private readonly CW = 3.2;
  private readonly CH = 2.0;
  private readonly CR = 0.2;    // rounded corners like video
  private readonly BEVEL_T = 0.03;
  private readonly CD = 0.5;    // thick card

  // ── Interaction state ─────────────────────────────────────────────────────
  private rx = 0; private ry = 0;
  private txR = 0; private tyR = 0;
  private spinning = false;
  private flipT = 0; private flipC = 0;
  private zoom = 6;
  private drag = false;
  private px = 0; private py = 0;
  private clock = new THREE.Clock();
  // Mouse-follow parallax (hero mode)
  private mouseX = 0; private mouseY = 0;
  private targetParallaxX = 0; private targetParallaxY = 0;
  private parallaxX = 0; private parallaxY = 0;

  // Bound event listeners (needed for removeEventListener)
  private onMouseDown  = (e: MouseEvent)  => { this.drag = true;  this.px = e.clientX; this.py = e.clientY; };
  private onMouseUp    = ()               => { this.drag = false; };
  private onMouseMove  = (e: MouseEvent)  => {
    if (this.drag) {
      this.tyR += (e.clientX - this.px) * 0.009;
      this.txR += (e.clientY - this.py) * 0.009;
      this.px = e.clientX; this.py = e.clientY;
    } else if (this.heroMode) {
      const rect = this.renderer?.domElement?.getBoundingClientRect();
      if (rect) {
        this.mouseX = (e.clientX - rect.left) / rect.width - 0.5;
        this.mouseY = (e.clientY - rect.top) / rect.height - 0.5;
        this.targetParallaxX = this.mouseY * 0.25;
        this.targetParallaxY = this.mouseX * 0.25;
      }
    }
  };
  private onWheel      = (e: WheelEvent)  => {
    this.zoom = Math.max(2.5, Math.min(10, this.zoom + e.deltaY * 0.01));
  };
  private onTouchStart = (e: TouchEvent)  => { this.drag = true;  this.px = e.touches[0].clientX; this.py = e.touches[0].clientY; };
  private onTouchEnd   = ()               => { this.drag = false; };
  private onTouchMove  = (e: TouchEvent)  => {
    if (!this.drag) return;
    this.tyR += (e.touches[0].clientX - this.px) * 0.009;
    this.txR += (e.touches[0].clientY - this.py) * 0.009;
    this.px = e.touches[0].clientX; this.py = e.touches[0].clientY;
  };
  private onResize = () => this.handleResize();

  // ─────────────────────────────────────────────────────────────────────────

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.heroMode) {
      this.txR = 0.12;
      this.tyR = 0.4;
    }
    this.initThree();
    this.buildCard();
    this.applyImage(this.imagePath);
    this.animate();
    this.registerEvents();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!isPlatformBrowser(this.platformId) || !this.frontMesh) return;
    if (changes['imagePath']) {
      this.applyImage(this.imagePath);
    }
    if (changes['bgColor']) {
      const col = parseInt((this.bgColor || '#000000').replace('#', ''), 16);
      this.backMat.color.setHex(col);
    }
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    this.removeEvents();
    this.renderer?.dispose();
  }

  // ── Public controls (called by template buttons) ──────────────────────────

  resetView(): void { this.txR = 0; this.tyR = 0; this.zoom = 6; this.flipT = 0; }

  toggleSpin(): void {
    this.spinning = !this.spinning;
  }

  flipCard(): void { this.flipT = this.flipT === 0 ? Math.PI : 0; }

  // ── Three.js init ─────────────────────────────────────────────────────────

  private initThree(): void {
    const wrap = this.canvasRef.nativeElement;
    const W = wrap.clientWidth || 700;
    const H = wrap.clientHeight || 440;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: this.heroMode,
    });
    this.renderer.setSize(W, H);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    (this.renderer as any).outputEncoding = (THREE as any).sRGBEncoding ?? 3001;
    if (this.heroMode) {
      this.renderer.setClearColor(0x000000, 0);
    }
    wrap.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = this.heroMode ? null : new THREE.Color(0x0a0a0f);

    this.camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 100);
    this.camera.position.z = 6;

    // Lights
    this.scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const kl = new THREE.DirectionalLight(0xffffff, 2.5);
    kl.position.set(3, 5, 6);
    this.scene.add(kl);
    const sl = new THREE.DirectionalLight(0xf5a623, 1.2);
    sl.position.set(-5, 0, 3);
    this.scene.add(sl);

    this.cardGroup = new THREE.Group();
    this.scene.add(this.cardGroup);
  }

  private cardShape(w: number, h: number, r: number): THREE.Shape {
    const s = new THREE.Shape();
    if (r <= 0) {
      s.moveTo(-w / 2, -h / 2);
      s.lineTo( w / 2, -h / 2);
      s.lineTo( w / 2,  h / 2);
      s.lineTo(-w / 2,  h / 2);
    } else {
      s.moveTo(-w / 2 + r, -h / 2);
      s.lineTo( w / 2 - r, -h / 2); s.quadraticCurveTo( w / 2, -h / 2,  w / 2, -h / 2 + r);
      s.lineTo( w / 2,  h / 2 - r); s.quadraticCurveTo( w / 2,  h / 2,  w / 2 - r,  h / 2);
      s.lineTo(-w / 2 + r,  h / 2); s.quadraticCurveTo(-w / 2,  h / 2, -w / 2,  h / 2 - r);
      s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    }
    s.closePath();
    return s;
  }

  private buildCard(): void {
    // Remove old meshes
    [this.bodyMesh, this.frontMesh, this.backMesh].forEach(m => {
      if (m) { this.cardGroup.remove(m); m.geometry.dispose(); }
    });

    const sidesColor = parseInt((this.bgColor || '#1A1A1A').replace('#', ''), 16);
    const frameMat = new THREE.MeshStandardMaterial({
      color: sidesColor, metalness: 0.95, roughness: 0.08, side: THREE.DoubleSide,
    });

    const bodyGeo = new THREE.ExtrudeGeometry(
      this.cardShape(this.CW, this.CH, this.CR),
      {
        depth: this.CD,
        bevelEnabled: true,
        bevelThickness: this.BEVEL_T,
        bevelSize: 0.04,
        bevelSegments: 6,
        curveSegments: 16,
      }
    );
    bodyGeo.center();
    this.bodyMesh = new THREE.Mesh(bodyGeo, frameMat);
    this.cardGroup.add(this.bodyMesh);

    const faceZ = this.CD / 2 + this.BEVEL_T + 0.005;

    this.frontMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
    this.frontMesh = new THREE.Mesh(new THREE.PlaneGeometry(this.CW, this.CH), this.frontMat);
    this.frontMesh.position.z = faceZ;
    this.cardGroup.add(this.frontMesh);

    const bgHex = parseInt((this.bgColor || '#000000').replace('#', ''), 16);
    this.backMat = new THREE.MeshBasicMaterial({ color: bgHex });
    this.backMesh = new THREE.Mesh(new THREE.PlaneGeometry(this.CW, this.CH), this.backMat);
    this.backMesh.position.z = -faceZ;
    this.backMesh.rotation.y = Math.PI;
    this.cardGroup.add(this.backMesh);
  }

  private applyImage(src: string): void {
    const img = new Image();
    img.onload = () => {
      const tex = new THREE.Texture(img);
      (tex as any).encoding = (THREE as any).sRGBEncoding ?? 3001;
      tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
      tex.needsUpdate = true;
      if (this.frontMat.map) this.frontMat.map.dispose();
      this.frontMat.map = tex;
      this.frontMat.color.set(0xffffff);
      this.frontMat.needsUpdate = true;
    };
    img.onerror = () => console.warn(`[Grand3dCard] Could not load image: ${src}`);
    img.src = src;
  }

  // ── Animation loop ────────────────────────────────────────────────────────

  private animate(): void {
    const loop = () => {
      this.animFrameId = requestAnimationFrame(loop);
      const dt = this.clock.getDelta();
      if (this.spinning) this.tyR += dt * (this.heroMode ? 0.35 : 0.65);
      this.rx += (this.txR - this.rx) * 0.08;
      this.ry += (this.tyR - this.ry) * 0.08;
      this.flipC += (this.flipT - this.flipC) * 0.07;
      this.camera.position.z += (this.zoom - this.camera.position.z) * 0.08;
      if (this.heroMode && !this.drag) {
        this.parallaxX += (this.targetParallaxX - this.parallaxX) * 0.05;
        this.parallaxY += (this.targetParallaxY - this.parallaxY) * 0.05;
      }
      this.cardGroup.rotation.x = this.rx + this.parallaxX;
      this.cardGroup.rotation.y = this.ry + this.flipC + this.parallaxY;
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }

  // ── Events ────────────────────────────────────────────────────────────────

  private registerEvents(): void {
    const el = this.renderer.domElement;
    el.addEventListener('mousedown',  this.onMouseDown);
    el.addEventListener('wheel',      this.onWheel);
    el.addEventListener('touchstart', this.onTouchStart, { passive: true });
    window.addEventListener('mouseup',    this.onMouseUp);
    window.addEventListener('mousemove',  this.onMouseMove);
    window.addEventListener('touchend',   this.onTouchEnd);
    window.addEventListener('touchmove',  this.onTouchMove, { passive: true } as any);
    window.addEventListener('resize',     this.onResize);
  }

  private removeEvents(): void {
    const el = this.renderer?.domElement;
    el?.removeEventListener('mousedown',  this.onMouseDown);
    el?.removeEventListener('wheel',      this.onWheel);
    el?.removeEventListener('touchstart', this.onTouchStart);
    window.removeEventListener('mouseup',   this.onMouseUp);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('touchend',  this.onTouchEnd);
    window.removeEventListener('touchmove', this.onTouchMove);
    window.removeEventListener('resize',    this.onResize);
  }

  private handleResize(): void {
    if (!this.renderer) return;
    const wrap = this.canvasRef.nativeElement;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
}
