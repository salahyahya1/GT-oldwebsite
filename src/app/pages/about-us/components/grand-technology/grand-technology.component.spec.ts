import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrandTechnologyComponent } from './grand-technology.component';

describe('GrandTechnologyComponent', () => {
  let component: GrandTechnologyComponent;
  let fixture: ComponentFixture<GrandTechnologyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrandTechnologyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrandTechnologyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
