import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrandCarePageComponent } from './grand-care-page.component';

describe('GrandCarePageComponent', () => {
  let component: GrandCarePageComponent;
  let fixture: ComponentFixture<GrandCarePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrandCarePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrandCarePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
