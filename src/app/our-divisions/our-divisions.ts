import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-our-divisions',
  imports: [],
  templateUrl: './our-divisions.html',
  styleUrl: './our-divisions.css',
})
export class OurDivisions {
  @ViewChild('Divisions') Divisions!: ElementRef<HTMLElement>;
}
