import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Section7cloneComponent } from './section7clone.component';

describe('Section7cloneComponent', () => {
  let component: Section7cloneComponent;
  let fixture: ComponentFixture<Section7cloneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Section7cloneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Section7cloneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
