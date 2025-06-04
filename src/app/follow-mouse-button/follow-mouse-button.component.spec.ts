import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FollowMouseButtonComponent } from './follow-mouse-button.component';

describe('FollowMouseButtonComponent', () => {
  let component: FollowMouseButtonComponent;
  let fixture: ComponentFixture<FollowMouseButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FollowMouseButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FollowMouseButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
