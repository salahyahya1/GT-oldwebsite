// import { Injectable } from '@angular/core';
// import { gsap } from 'gsap';

// @Injectable({ providedIn: 'root' })
// export class RobotControlService {
//     public robotGroup: any = null;

//     setRobotGroup(group: any) {
//         this.robotGroup = group;
//     }

//     moveRobot(path: { x: number, y: number, z: number }[], triggerElement: HTMLElement, start = "10% top", end = "+=500") {
//         if (!this.robotGroup) return;

//         gsap.to(this.robotGroup.position, {
//             motionPath: {
//                 path: path,
//                 autoRotate: true
//             },
//             scrollTrigger: {
//                 trigger: triggerElement,
//                 start,
//                 end,
//                 scrub: 1,
//                 markers: true,
//                 scroller: "#smooth-wrapper"
//             },
//             ease: "none"
//         });
//     }
// }
import { Injectable } from '@angular/core';
import * as THREE from 'three';

@Injectable({ providedIn: 'root' })
export class RobotControlService {
    private robotGroup?: THREE.Group;
    private playActionFn?: () => void;

    setRobotGroup(group: THREE.Group) {
        this.robotGroup = group;
    }

    setPlayAction(callback: () => void) {
        this.playActionFn = callback;
    }

    moveToProgress(progress: number, pathPoints: THREE.Vector3[]) {
        if (!this.robotGroup) return;

        const spline = new THREE.CatmullRomCurve3(pathPoints);
        const pos = spline.getPoint(progress);
        this.robotGroup.position.copy(pos);
    }

    playAnimation() {
        this.playActionFn?.();
    }
    moveToPosition(position: THREE.Vector3) {
        if (this.robotGroup) {
            this.robotGroup.position.copy(position);
        }
    }

    rotateRobotX(angle: number) {
        if (this.robotGroup) {
            this.robotGroup.rotation.x = angle;
        }
    }
    rotateRobotY(angle: number) {
        if (this.robotGroup) {
            this.robotGroup.rotation.y = angle;
        }
    }
    rotateRobotZ(angle: number) {
        if (this.robotGroup) {
            this.robotGroup.rotation.z = angle;
        }
    }

    // stopAnimation() {
    //     if (this.action) {
    //         this.action.stop();
    //     }
    // }

}
