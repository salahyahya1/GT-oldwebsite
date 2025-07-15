import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CubedynamicComponent } from './cubedynamic.component';

describe('CubedynamicComponent', () => {
  let component: CubedynamicComponent;
  let fixture: ComponentFixture<CubedynamicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CubedynamicComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CubedynamicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
