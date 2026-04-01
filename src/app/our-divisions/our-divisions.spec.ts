import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurDivisions } from './our-divisions';

describe('OurDivisions', () => {
  let component: OurDivisions;
  let fixture: ComponentFixture<OurDivisions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurDivisions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurDivisions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
