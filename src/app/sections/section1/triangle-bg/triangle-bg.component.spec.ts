import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TriangleBgComponent } from './triangle-bg.component';

describe('TriangleBgComponent', () => {
  let component: TriangleBgComponent;
  let fixture: ComponentFixture<TriangleBgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TriangleBgComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TriangleBgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
