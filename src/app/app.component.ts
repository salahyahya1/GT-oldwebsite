import { RouterModule } from '@angular/router';
import { Component, } from '@angular/core';
import { MenubarComponent } from './core/components/menubar/menubar.component';
import { NavbarComponent } from './core/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterModule,
    MenubarComponent,
    NavbarComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

}
