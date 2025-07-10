import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GrandCarePageComponent } from './grand-care-page/grand-care-page.component';

const routes: Routes = [
  {
    path: '',
    component: GrandCarePageComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GrandCareRoutingModule { }
