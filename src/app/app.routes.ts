import { Routes } from '@angular/router';
import { PlayComponent } from './pages/play/play.component';
import { AppComponent } from './app.component';
export const routes: Routes = [
    { path: '', component: AppComponent },
    { path: 'play', component: PlayComponent },
];
