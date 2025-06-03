import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Section6bgChangerComponent } from './section6bg-changer.component';

describe('Section6bgChangerComponent', () => {
  let component: Section6bgChangerComponent;
  let fixture: ComponentFixture<Section6bgChangerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Section6bgChangerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Section6bgChangerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
