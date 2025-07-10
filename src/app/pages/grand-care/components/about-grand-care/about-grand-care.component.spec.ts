import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutGrandCareComponent } from './about-grand-care.component';

describe('AboutGrandCareComponent', () => {
  let component: AboutGrandCareComponent;
  let fixture: ComponentFixture<AboutGrandCareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutGrandCareComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutGrandCareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
