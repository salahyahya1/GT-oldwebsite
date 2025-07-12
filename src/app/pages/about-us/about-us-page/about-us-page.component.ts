import { Component } from '@angular/core';
import { OurStoryComponent } from '../components/our-story/our-story.component';
import { GrandTechnologyComponent } from '../components/grand-technology/grand-technology.component';
import { TeamFamilyComponent } from '../components/team-family/team-family.component';
import { OurValuesComponent } from '../components/our-values/our-values.component';

@Component({
  selector: 'app-about-us-page',
  imports: [
    OurStoryComponent,
    GrandTechnologyComponent,
    TeamFamilyComponent,
    OurValuesComponent
  ],
  templateUrl: './about-us-page.component.html',
  styleUrl: './about-us-page.component.scss'
})
export class AboutUsPageComponent {

}
