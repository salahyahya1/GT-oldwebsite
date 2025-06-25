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

import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { RobotControlService } from './service/robot-control.service';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

@Component({
  selector: 'app-robot-viewer',
  template: `<canvas #canvas></canvas>`,
  // styles: [`canvas { width: 100%; height:300vh; display: block; }`]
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
  action!: THREE.AnimationAction;
  group = new THREE.Group();
  constructor(private robotControlService: RobotControlService) { }
  ngOnInit() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: this.canvasRef.nativeElement,
      antialias: true,
      alpha: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0xffffff, 0); // شفاف
    camera.position.set(0, 1, 3);

    // إضاءة
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 10, 7.5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // الجروب اللي هيشيل الموديل
    this.group = new THREE.Group();
    this.group.position.set(-7, 0, 0); // ← هنا بتحركه فعلاً
    scene.add(this.group);

    const loader = new GLTFLoader();
    loader.load('website materials/Robot/ROBOT_animation1.glb', (glb) => {
      const model = glb.scene;
      model.scale.set(0.3, 0.3, 0.3);
      model.position.set(0, -0.5, 0);
      // model.rotateX(-Math.PI / 2)
      // model.rotateY(Math.PI)
      // model.rotateZ(Math.PI / 2)
      // robotService.rotateRobotY(Math.PI); // يدور 180 درجة
      // robotService.rotateRobotZ(Math.PI / 2); // يدور حول Z
      // robotService.rotateRobotX(-Math.PI / 2)
      // ضف الموديل للجروب فقط، ومش للـ scene مباشرة
      this.group.add(model);
      // this.group.lookAt(camera.position);

      this.group.rotation.y = Math.PI / 4.5;
      // model.rotation.y = 30;
      // model.rotation.x = -60;
      // Animation
      const mixer = new THREE.AnimationMixer(model);
      const animation = glb.animations[0];
      if (animation) {
        this.action = mixer.clipAction(animation);
        this.action.setLoop(THREE.LoopRepeat, 2);
        this.action.clampWhenFinished = true;

      }

      // Debug bones (اختياري)
      model.traverse((child) => {
        if ((child as THREE.SkinnedMesh).isSkinnedMesh) {
          const skinnedMesh = child as THREE.SkinnedMesh;
          const skeleton = skinnedMesh.skeleton;
          console.log('Bones:', skeleton.bones.map(b => b.name));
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
      // gsap.to(this.group.position, {
      //   motionPath: {
      //     path: [
      //       { x: -7, y: 0, z: 0 },
      //       { x: 0, y: 0, z: 0 },
      //       { x: 2, y: -5, z: 0 }
      //     ],
      //     autoRotate: true
      //   },
      //   scrollTrigger: {
      //     trigger: this.canvasRef.nativeElement,
      //     start: "10% top",
      //     end: "+=500",
      //     scrub: 1,
      //     markers: true,
      //     scroller: "#smooth-wrapper"
      //   },
      //   ease: "none",
      //   onStart: () => {
      //     this.action.play();
      //   }
      // });

      // gsap.to({}, {
      //   scrollTrigger: {
      //     trigger: "#section1",
      //     start: "top top",
      //     end: "+=100", // طول الرحلة
      //     // scrub: 1,
      //     markers: true,
      //     scroller: "#smooth-wrapper",
      //     onUpdate: (self) => {
      //       const progress = self.progress;
      //       const pathPoints = [
      //         new THREE.Vector3(-7, 1, 0),
      //         new THREE.Vector3(0, 0, 0),
      //         // new THREE.Vector3(2, -5, 0),
      //         // new THREE.Vector3(5, -5, 5),
      //       ];
      //       const spline = new THREE.CatmullRomCurve3(pathPoints);
      //       const pos = spline.getPoint(progress);
      //       this.group.position.copy(pos);
      //     },
      //     onEnter: () => {
      //       this.action?.play();
      //     }
      //   },
      //   duration: 4
      // });


      // لو حابب تضيف الخط المرئي للباث
      // const pathCurve = new THREE.CatmullRomCurve3([
      //   new THREE.Vector3(-7, 1, 0),
      //   new THREE.Vector3(0, 0, 0),
      //   // new THREE.Vector3(2, -5, 0)
      // ]);
      // const pathGeometry = new THREE.BufferGeometry().setFromPoints(pathCurve.getPoints(50));
      // const pathMaterial = new THREE.LineBasicMaterial({ color: 0xff0000 });
      // const pathLine = new THREE.Line(pathGeometry, pathMaterial);
      // scene.add(pathLine);
      // this.robotControlService.setRobotGroup(this.group);

      // this.robotControlService.moveRobot(
      //   [
      //     { x: -7, y: 0, z: 0 },
      //     { x: 0, y: 0, z: 0 },
      //     { x: 2, y: -5, z: 0 }
      //   ],
      //   this.canvasRef.nativeElement

      // );
      this.robotControlService.setRobotGroup(this.group);
      this.robotControlService.setPlayAction(() => {
        this.action?.play();
      });

    }, undefined, (error) => {
      console.error('GLB load error:', error);
    });
  }
}

