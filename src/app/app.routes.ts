import { Routes } from '@angular/router';
import { PlayComponent } from './pages/play/play.component';
import { AppComponent } from './app.component';
import { MainContainerComponent } from './main-container/main-container.component';
export const routes: Routes = [
    { path: '', component: MainContainerComponent },
    { path: 'play', component: PlayComponent },
];
