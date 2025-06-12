import { Routes } from '@angular/router';
import { PlayComponent } from './pages/play/play.component';
import { AppComponent } from './app.component';
import { MainContainerComponent } from './main-container/main-container.component';
import { DivisionsComponent } from './pages/divisions/divisions.component';
export const routes: Routes = [
    { path: '', component: MainContainerComponent },
    { path: 'play', component: PlayComponent },
    // { path: 'Divisions', component: DivisionsComponent },
];
