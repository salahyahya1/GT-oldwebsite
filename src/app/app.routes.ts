import { Routes } from '@angular/router';
export const routes: Routes = [
    {
        path: '',
        loadChildren: () =>
            import('./pages/home/home.module').then((m) => m.HomeModule),
    }, {
        path: 'grand-care',
        loadChildren: () =>
            import('./pages/grand-care/grand-care.module').then((m) => m.GrandCareModule),
    },
];
