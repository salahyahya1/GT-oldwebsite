// import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
// import * as THREE from 'three';
// import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);
// @Component({
//   selector: 'app-robot-viewer',
//   template: `<canvas #canvas></canvas>`,
//   styles: [`canvas { width: 100%; height: 100vh; display: block; }`]
// })
// export class RobotContainerComponent implements OnInit {
//   @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
//   action!: THREE.AnimationAction

//   ngOnInit() {
//     const scene = new THREE.Scene();
//     const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
//     const renderer = new THREE.WebGLRenderer({ canvas: this.canvasRef.nativeElement, antialias: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     camera.position.set(0, 1, 3); // زوم مناسب
//     renderer.setClearColor(0xffffff);
//     // const light = new THREE.HemisphereLight(0xffffff, 0x444444);
//     // light.position.set(0, 20, 0);
//     // scene.add(light);
//     const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
//     scene.add(ambientLight);

//     const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
//     dirLight.position.set(5, 10, 7.5);
//     dirLight.castShadow = true;
//     scene.add(dirLight);

//     const loader = new GLTFLoader();

//     loader.load('website materials/Robot/ROBOT_animation1.glb', (glb) => {
//       const model = glb.scene;
//       glb.scene.scale.set(0.3, 0.3, 0.3);
//       glb.scene.position.set(0, -1, 0);
//       scene.add(model);

//       //  تشغيل الأنيميشن
//       const mixer = new THREE.AnimationMixer(model);
//       const animation = glb.animations[0];
//       if (animation) {
//         this.action = mixer.clipAction(animation);
//         //  تشغيل مرة واحدة
//         this.action.setLoop(THREE.LoopRepeat, 2)
//         //this.action.setLoop(THREE.LoopOnce, 1); // ← شغل مرة واحدة فقط
//         this.action.clampWhenFinished = true;
//         this.action.play();
//       }
//       // | النوع                | القيمة | المعنى                 |
//       // | -------------------- | ------ | ---------------------- |
//       // | `THREE.LoopOnce`     | 1      | يشغل مرة واحدة فقط     |
//       // | `THREE.LoopRepeat`   | N      | يشغل N مرات (عدد محدد) |
//       // | `THREE.LoopPingPong` | -      | يشغل رايح جاي          |
//       // action.clampWhenFinished = true لو عايز يوقف على آخر فريم بدال ما يرجع للصفر.
//       //  تدوير الموديل شوية لو محتاج
//       // model.rotation.y = Math.PI;
//       model.traverse((child) => {
//         // console.log("type:", child.type, "name:", child.name);
//         if (child.type == 'Bone') {
//           console.log("name:", child.name);

//         }
//       });
//       model.traverse((child) => {
//         if ((child as THREE.SkinnedMesh).isSkinnedMesh) {
//           const skinnedMesh = child as THREE.SkinnedMesh;
//           const skeleton = skinnedMesh.skeleton;

//           console.log('Bones:', skeleton.bones.map(b => b.name));
//         }
//       });


//       const clock = new THREE.Clock();

//       const animate = () => {
//         requestAnimationFrame(animate);
//         const delta = clock.getDelta();
//         mixer.update(delta);
//         renderer.render(scene, camera);
//       };
//       animate();


//     }, undefined, (error) => {
//       console.error('GLB load error:', error);
//     });

//     // ScrollTrigger.create({
//     //   trigger: this.canvasRef.nativeElement,
//     //   start: "top top",
//     //   end: "80%",
//     //   markers: true,
//     //   onEnter: () => {
//     //     this.action.reset().play();
//     //   },
//     // });
//   }
// }

// import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
// import * as THREE from 'three';
// import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';
// import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
// gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
// @Component({
//   selector: 'app-robot-viewer',
//   template: `<canvas #canvas></canvas>`,
//   styles: [`canvas { width: 100%; height: 100vh; display: block; }`]
// })
// export class RobotContainerComponent implements OnInit {
//   @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
//   action!: THREE.AnimationAction
//   group = new THREE.Group();
//   ngOnInit() {

//     const scene = new THREE.Scene();
//     const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
//     const renderer = new THREE.WebGLRenderer({ canvas: this.canvasRef.nativeElement, antialias: true });
//     this.group = new THREE.Group();
//     scene.add(this.group);

//     renderer.setSize(window.innerWidth, window.innerHeight);
//     camera.position.set(0, 1, 3); // زوم مناسب
//     renderer.setClearColor(0xffffff, 0);
//     const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
//     scene.add(ambientLight);

//     const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
//     dirLight.position.set(5, 10, 7.5);
//     dirLight.castShadow = true;
//     scene.add(dirLight);

//     const loader = new GLTFLoader();

//     loader.load('website materials/Robot/ROBOT_animation1.glb', (glb) => {
//       const model = glb.scene;
//       glb.scene.scale.set(0.3, 0.3, 0.3);
//       glb.scene.position.set(0, -1, 0);

//       this.group.add(model);
//       this.group.position.set(20, 0, 0);
//       scene.add(model);
//       //  تشغيل الأنيميشن
//       const mixer = new THREE.AnimationMixer(model);
//       const animation = glb.animations[0];
//       if (animation) {
//         this.action = mixer.clipAction(animation);
//         //  تشغيل مرتين
//         this.action.setLoop(THREE.LoopRepeat, 2)
//         this.action.clampWhenFinished = true;
//         this.action.play();
//       }
//       model.traverse((child) => {
//         // console.log("type:", child.type, "name:", child.name);
//         if (child.type == 'Bone') {
//           console.log("name:", child.name);

//         }
//       });
//       model.traverse((child) => {
//         if ((child as THREE.SkinnedMesh).isSkinnedMesh) {
//           const skinnedMesh = child as THREE.SkinnedMesh;
//           const skeleton = skinnedMesh.skeleton;

//           console.log('Bones:', skeleton.bones.map(b => b.name));
//         }
//       });


//       const clock = new THREE.Clock();

//       const animate = () => {
//         requestAnimationFrame(animate);
//         const delta = clock.getDelta();
//         mixer.update(delta);
//         renderer.render(scene, camera);
//       };
//       animate();



//       // gsap.to(group.position, {
//       //   scrollTrigger: {
//       //     trigger: this.canvasRef.nativeElement,
//       //     start: '20% 10%',
//       //     end: '+=5000 200%',
//       //     scrub: 1,
//       //     markers: true,
//       //   },
//       //   duration: 1,
//       //   ease: 'none',
//       //   motionPath: {
//       //     path: [
//       //       { x: 0, y: -1, z: 0 },
//       //       { x: 2, y: -1, z: -2 },
//       //       { x: -2, y: -1, z: -2 },
//       //       { x: 0, y: -1, z: 0 },
//       //     ],
//       //     autoRotate: true,
//       //   }
//       // });

//     }, undefined, (error) => {
//       console.error('GLB load error:', error);
//     });


//   }
// }
//last code
// import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
// import * as THREE from 'three';
// import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';
// import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
// import { RobotControlService } from './service/robot-control.service';
// import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
// gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

// @Component({
//   selector: 'app-robot-viewer',
//   template: `<canvas #canvas></canvas>`,
//   // styles: [`canvas { width: 100%; height:300vh; display: block; }`]
//   styles: [`
//     canvas {
//       position: fixed;
//       top: 0;
//       left: 0;
//       width: 100vw;
//       height: 100vh;
//       z-index: 5;
//       pointer-events: none;
//     }
//   `]
// })
// export class RobotContainerComponent implements OnInit {
//   @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
//   action!: THREE.AnimationAction;
//   group = new THREE.Group();
//   constructor(private robotControlService: RobotControlService) { }
//   ngOnInit() {
//     const scene = new THREE.Scene();
//     const camera = new THREE.PerspectiveCamera(100, window.innerWidth / window.innerHeight, 0.1, 1000);
//     const renderer = new THREE.WebGLRenderer({
//       canvas: this.canvasRef.nativeElement,
//       antialias: true,
//       alpha: true
//     });


//     renderer.setSize(window.innerWidth, window.innerHeight);
//     // renderer.outputColorSpace = THREE.SRGBColorSpace;
//     // (renderer as any).useLegacyLights = true;

//     // renderer.setClearColor(0xffffff, 0); // شفاف
//     camera.position.set(0.5, 1, 3);
//     // const controls = new OrbitControls(camera, renderer.domElement);
//     // controls.enableDamping = true;
//     // controls.dampingFactor = 0.05;
//     // controls.minDistance = 2;
//     // controls.maxDistance = 10;
//     // controls.target.set(0, 0.5, 0); // بيبص على مكان الروبوت
//     // controls.update();
//     // // إضاءة
//     // const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
//     // scene.add(ambientLight);
//     // const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
//     // dirLight.position.set(5, 10, 7.5);
//     // dirLight.castShadow = true;
//     // scene.add(dirLight);

//     // الجروب اللي هيشيل الموديل
//     this.group = new THREE.Group();
//     // this.group.position.set(-7, 0, 0); // ← هنا بتحركه فعلاً
//     scene.add(this.group);
//     this.group.lookAt(camera.position);

//     const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
//     scene.add(ambientLight);

//     // إضاءة قوية من زاوية تمثل مصدر حقيقي (شمس مثلًا)
//     const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
//     directionalLight.position.set(3, 0, 3); // يمين وفوق وقدام
//     directionalLight.castShadow = true;
//     scene.add(directionalLight);

//     // لو عايز تأثير local point light
//     const pointLight = new THREE.PointLight(0xffaa55, 1.2, 100);
//     pointLight.position.set(1, 2, 2); // قرب الروبوت
//     scene.add(pointLight);


//     const lightHelper = new THREE.DirectionalLightHelper(directionalLight, 1);
//     scene.add(lightHelper);

//     // const gridHelper = new THREE.GridHelper(10, 10);
//     // scene.add(gridHelper);
//     const loader = new GLTFLoader();
//     loader.load('website materials/Robot/scene2.gltf', (glb) => {
//       const model = glb.scene;
//       model.scale.set(0.55, 0.55, 0.55);
//       model.position.set(0, -2, 0);
//       // model.rotateX(-Math.PI / 2)
//       // model.rotateY(Math.PI)
//       // model.rotateZ(Math.PI / 2)
//       // robotService.rotateRobotY(Math.PI); // يدور 180 درجة
//       // robotService.rotateRobotZ(Math.PI / 2); // يدور حول Z
//       // robotService.rotateRobotX(-Math.PI / 2)
//       // ضف الموديل للجروب فقط، ومش للـ scene مباشرة

//       this.group.add(model);

//       // model.traverse((child) => {
//       //   if ((child as THREE.Light).isLight) {
//       //     const light = child as THREE.Light;
//       //     light.intensity *= 1.5;
//       //     console.log('Modified light:', light);
//       //   }
//       // });
//       // this.group.lookAt(camera.position);

//       this.group.rotation.y = 26;
//       // this.group.rotation.z = 90;
//       // model.rotation.y = 30;
//       // model.rotation.x = -5;
//       // Animation
//       const mixer = new THREE.AnimationMixer(model);
//       const animation = glb.animations[1];
//       if (animation) {
//         this.action = mixer.clipAction(animation);
//         this.action.setLoop(THREE.LoopRepeat, 2);
//         this.action.clampWhenFinished = true;

//       }
//       // model.traverse((child) => {
//       //   if ((child as THREE.Light).isLight) {
//       //     const light = child as THREE.Light;
//       //     // light.intensity = 3000; // زود الإضاءة لو ضعيفة
//       //     scene.add(light); // ← مهم جدًا لو الإضاءة مش مضافة تلقائيًا
//       //     console.log('Light added to scene:', light);
//       //   }
//       // });

//       // Debug bones (اختياري)
//       model.traverse((child) => {
//         if ((child as THREE.SkinnedMesh).isSkinnedMesh) {
//           const skinnedMesh = child as THREE.SkinnedMesh;
//           const skeleton = skinnedMesh.skeleton;
//           console.log('Bones:', skeleton.bones.map(b => b.name));
//         }
//       });

//       const clock = new THREE.Clock();
//       const animate = () => {
//         requestAnimationFrame(animate);
//         const delta = clock.getDelta();
//         mixer.update(delta);

//         renderer.render(scene, camera);
//       };
//       animate();
//       // gsap.to(this.group.position, {
//       //   motionPath: {
//       //     path: [
//       //       { x: -7, y: 0, z: 0 },
//       //       { x: 0, y: 0, z: 0 },
//       //       { x: 2, y: -5, z: 0 }
//       //     ],
//       //     autoRotate: true
//       //   },
//       //   scrollTrigger: {
//       //     trigger: this.canvasRef.nativeElement,
//       //     start: "10% top",
//       //     end: "+=500",
//       //     scrub: 1,
//       //     markers: true,
//       //     scroller: "#smooth-wrapper"
//       //   },
//       //   ease: "none",
//       //   onStart: () => {
//       //     this.action.play();
//       //   }
//       // });

//       // gsap.to({}, {
//       //   scrollTrigger: {
//       //     trigger: "#section1",
//       //     start: "top top",
//       //     end: "+=100", // طول الرحلة
//       //     // scrub: 1,
//       //     markers: true,
//       //     scroller: "#smooth-wrapper",
//       //     onUpdate: (self) => {
//       //       const progress = self.progress;
//       //       const pathPoints = [
//       //         new THREE.Vector3(-7, 1, 0),
//       //         new THREE.Vector3(0, 0, 0),
//       //         // new THREE.Vector3(2, -5, 0),
//       //         // new THREE.Vector3(5, -5, 5),
//       //       ];
//       //       const spline = new THREE.CatmullRomCurve3(pathPoints);
//       //       const pos = spline.getPoint(progress);
//       //       this.group.position.copy(pos);
//       //     },
//       //     onEnter: () => {
//       //       this.action?.play();
//       //     }
//       //   },
//       //   duration: 4
//       // });


//       // لو حابب تضيف الخط المرئي للباث
//       // const pathCurve = new THREE.CatmullRomCurve3([
//       //   new THREE.Vector3(-7, 1, 0),
//       //   new THREE.Vector3(0, 0, 0),
//       //   // new THREE.Vector3(2, -5, 0)
//       // ]);
//       // const pathGeometry = new THREE.BufferGeometry().setFromPoints(pathCurve.getPoints(50));
//       // const pathMaterial = new THREE.LineBasicMaterial({ color: 0xff0000 });
//       // const pathLine = new THREE.Line(pathGeometry, pathMaterial);
//       // scene.add(pathLine);
//       // this.robotControlService.setRobotGroup(this.group);

//       // this.robotControlService.moveRobot(
//       //   [
//       //     { x: -7, y: 0, z: 0 },
//       //     { x: 0, y: 0, z: 0 },
//       //     { x: 2, y: -5, z: 0 }
//       //   ],
//       //   this.canvasRef.nativeElement

//       // );
//       this.robotControlService.setRobotGroup(this.group);
//       this.robotControlService.setPlayAction(() => {
//         this.action?.play();
//       });

//     }, undefined, (error: any) => {
//       console.error('GLB load error:', error);
//     });
//   }
// }



// import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
// import * as THREE from 'three';
// import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

// @Component({
//   selector: 'app-robot-viewer',
//   template: `<canvas #canvas></canvas>`,
//   styles: [`
//     canvas {
//       position: fixed;
//       top: 0;
//       left: 0;
//       width: 100vw;
//       height: 100vh;
//       z-index: 5;
//       pointer-events: none;
//     }
//   `]
// })
// export class RobotContainerComponent implements OnInit {
//   @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

//   ngOnInit() {
//     const scene = new THREE.Scene();

//     const camera = new THREE.PerspectiveCamera(
//       75,
//       window.innerWidth / window.innerHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(0, 1.5, 7);
//     camera.lookAt(0, 1.5, 0);

//     const renderer = new THREE.WebGLRenderer({
//       canvas: this.canvasRef.nativeElement,
//       antialias: true,
//       alpha: true
//     });
//     renderer.setSize(window.innerWidth, window.innerHeight);

//     const loader = new GLTFLoader();
//     loader.load('website materials/Robot/scene2.gltf', (glb) => {
//       const model = glb.scene;
//       scene.add(model);

//       model.traverse((child) => {
//         if ((child as THREE.Light).isLight) {
//           scene.add(child as THREE.Light);
//         }
//       });

//       const box = new THREE.Box3().setFromObject(model);
//       const center = new THREE.Vector3();
//       box.getCenter(center);
//       model.position.sub(center);
//       model.position.setY(-3.7);
//       model.rotation.y = (-Math.PI / 4) + 0.68;

//       // ✅ Animation setup
//       const mixer = new THREE.AnimationMixer(model);
//       const animation = glb.animations[1] ?? glb.animations[0];
//       if (animation) {
//         const action = mixer.clipAction(animation);
//         action.play();
//       }

//       const clock = new THREE.Clock();
//       const animate = () => {
//         requestAnimationFrame(animate);
//         const delta = clock.getDelta();
//         mixer.update(delta);
//         renderer.render(scene, camera);
//       };
//       animate();
//     }, undefined, (error) => {
//       console.error('خطأ في تحميل الموديل:', error);
//     });
//   }
// }
// import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
// import * as THREE from 'three';
// import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
// import gsap from 'gsap';
// import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

// gsap.registerPlugin(MotionPathPlugin);

// @Component({
//   selector: 'app-robot-viewer',
//   template: `<canvas #canvas></canvas>`,
//   styles: [`
//     canvas {
//       position: fixed;
//       top: 0;
//       left: 0;
//       width: 100vw;
//       height: 100vh;
//       z-index: 5;
//       pointer-events: none;
//     }
//   `]
// })
// export class RobotContainerComponent implements OnInit {
//   @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

//   ngOnInit() {
//     const scene = new THREE.Scene();

//     const camera = new THREE.PerspectiveCamera(
//       75,
//       window.innerWidth / window.innerHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(0, 1.5, 7);
//     camera.lookAt(0, 1.5, 0);

//     const renderer = new THREE.WebGLRenderer({
//       canvas: this.canvasRef.nativeElement,
//       antialias: true,
//       alpha: true
//     });
//     renderer.setSize(window.innerWidth, window.innerHeight);

//     const loader = new GLTFLoader();
//     loader.load('website materials/Robot/scene3.gltf', (glb) => {
//       const model = glb.scene;
//       scene.add(model);

//       model.traverse((child) => {
//         if ((child as THREE.Light).isLight) {
//           // scene.add(child as THREE.Light);
//         }
//       });

//       // وسط الموديل
//       const box = new THREE.Box3().setFromObject(model);
//       const center = new THREE.Vector3();
//       box.getCenter(center);
//       model.position.sub(center);
//       model.position.setY(-3.72);
//       model.rotation.y = (-Math.PI / 4) + 1.1;
//       // model.rotation.x = 5.42;
//       // model.rotation.z = 0.00;

//       // ❗ البداية من X = -7 (خارج الشاشة)
//       model.position.x = -7;

//       // أنميشن الموديل
//       const mixer = new THREE.AnimationMixer(model);
//       const animation = glb.animations[1] ?? glb.animations[0];
//       let action: THREE.AnimationAction | null = null;
//       if (animation) {
//         action = mixer.clipAction(animation);
//         action.clampWhenFinished = true;
//         action.setLoop(THREE.LoopRepeat, 1);
//       }

//       // تحريك على المسار
//       gsap.to(model.position, {
//         duration: 5,
//         x: -4,
//         ease: 'power2.inOut',
//         onComplete: () => {
//           action?.play();
//         }
//       });

//       const clock = new THREE.Clock();
//       const animate = () => {
//         requestAnimationFrame(animate);
//         const delta = clock.getDelta();
//         mixer.update(delta);
//         renderer.render(scene, camera);
//       };
//       animate();
//     }, undefined, (error) => {
//       console.error('خطأ في تحميل الموديل:', error);
//     });

//     // const loader = new GLTFLoader();
//     // loader.load('website materials/Robot/ROBOT_animation1_1.glb', (glb) => {
//     //   const model = glb.scene;
//     //   scene.add(model);

//     //   // إضافة الإضاءة لو موجودة
//     //   model.traverse((child) => {
//     //     if ((child as THREE.Light).isLight) {
//     //       scene.add(child as THREE.Light);
//     //     }
//     //   });

//     //   // Animation
//     //   const mixer = new THREE.AnimationMixer(model);
//     //   const animation = glb.animations[0];
//     //   const action = mixer.clipAction(animation);
//     //   action.play();

//     //   const clock = new THREE.Clock();
//     //   function animate() {
//     //     requestAnimationFrame(animate);
//     //     mixer.update(clock.getDelta());
//     //     renderer.render(scene, camera);
//     //   }
//     //   animate();
//     // });

//   }

// }


import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin);

@Component({
  selector: 'app-robot-viewer',
  template: `<canvas #canvas></canvas>`,
  styles: [`
    canvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 5;
      pointer-events: none;
    }
  `]
})
export class RobotContainerComponent implements OnInit {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  ngOnInit() {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.5, 7);
    camera.lookAt(0, 1.5, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas: this.canvasRef.nativeElement,
      antialias: true,
      alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // ✅ إضافة الإضاءة
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4); // ضوء ناعم
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // ✅ تحميل النموذج
    const loader = new GLTFLoader();
    loader.load('website materials/Robot/scene3.gltf', (glb) => {
      const model = glb.scene;
      scene.add(model);

      // ✅ تأكد من تمكين المواد PBR
      model.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;

          if (mesh.material && Array.isArray(mesh.material)) {
            mesh.material.forEach((mat) => {
              if ('envMapIntensity' in mat) mat.envMapIntensity = 1;
            });
          } else if ('envMapIntensity' in mesh.material) {
            mesh.material.envMapIntensity = 1;
          }
        }
      });

      // وسط الموديل
      const box = new THREE.Box3().setFromObject(model);
      const center = new THREE.Vector3();
      box.getCenter(center);
      model.position.sub(center);
      model.position.setY(-3.72);
      model.rotation.y = (-Math.PI / 4) + 1.1;

      // ❗ البداية من X = -7 (خارج الشاشة)
      model.position.x = -7;

      // أنميشن الموديل
      const mixer = new THREE.AnimationMixer(model);
      const animation = glb.animations[1] ?? glb.animations[0];
      let action: THREE.AnimationAction | null = null;
      if (animation) {
        action = mixer.clipAction(animation);
        action.clampWhenFinished = true;
        action.setLoop(THREE.LoopRepeat, 1);
      }

      // تحريك على المسار
      gsap.to(model.position, {
        duration: 5,
        x: -4,
        ease: 'power2.inOut',
        onComplete: () => {
          action?.play();
        }
      });

      const clock = new THREE.Clock();
      const animate = () => {
        requestAnimationFrame(animate);
        const delta = clock.getDelta();
        mixer.update(delta);
        renderer.render(scene, camera);
      };
      animate();
    }, undefined, (error) => {
      console.error('خطأ في تحميل الموديل:', error);
    });
  }
}
