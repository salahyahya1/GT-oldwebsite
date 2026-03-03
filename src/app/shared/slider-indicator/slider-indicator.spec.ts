import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SliderIndicator } from './slider-indicator';

describe('SliderIndicator', () => {
  let component: SliderIndicator;
  let fixture: ComponentFixture<SliderIndicator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SliderIndicator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SliderIndicator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
