import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class SharedService {
    // Initial value
    doubleCheckVedioPlay!: number;
    sectionStatus = new BehaviorSubject<Record<string, boolean>>({
        section1: false,
        section2: false,
        section3: false,
        section4: false,
        section5: false,
    });
    // private vedioPlayOrNot = new BehaviorSubject<Record<string, number>>({
    //     doubleCheckVedioPlay: 0
    // });


    // Observable for components to subscribe to
    sectionStatus$ = this.sectionStatus.asObservable();

    // Get current value without subscribing
    getCurrentStatus(): Record<string, boolean> {
        return this.sectionStatus.getValue();
    }

    // Update a specific section
    // updateSectionStatus(section: string, value: boolean): void {
    //     const current = this.sectionStatus.getValue();
    //     this.sectionStatus.next({
    //         ...current,
    //         [section]: value
    //     });

    // }
    updateSectionStatus(section: string, value: boolean): void {
        const current = this.sectionStatus.getValue();
        const newStatus = {
            ...current,
            [section]: value
        };

        // Reset previous section when moving forward
        if (value && section !== 'section1') {
            const prevSection = `section${parseInt(section.replace('section', '')) - 1}`;
            newStatus[prevSection] = false;
        }

        this.sectionStatus.next(newStatus);
    }
    // Reset all statuses
    resetAll(): void {
        this.sectionStatus.next({
            section1: false,
            section2: false,
            section3: false,
            section4: false,
            section5: false,
        });
    }
}