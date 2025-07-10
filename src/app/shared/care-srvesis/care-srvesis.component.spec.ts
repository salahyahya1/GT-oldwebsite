import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CareSrvesisComponent } from './care-srvesis.component';

describe('CareSrvesisComponent', () => {
  let component: CareSrvesisComponent;
  let fixture: ComponentFixture<CareSrvesisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CareSrvesisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CareSrvesisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
