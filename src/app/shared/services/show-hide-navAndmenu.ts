import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class show_Hide_navANDmenuService {

    private visibilitySubject = new BehaviorSubject<'visible' | 'invisible'>('visible');

    visibility$ = this.visibilitySubject.asObservable();

    setVisibility(state: 'visible' | 'invisible') {
        this.visibilitySubject.next(state);
    }

    getCurrentVisibility(): 'visible' | 'invisible' {
        return this.visibilitySubject.getValue();
    }
}
