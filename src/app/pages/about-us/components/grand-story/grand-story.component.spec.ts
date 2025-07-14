import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrandStoryComponent } from './grand-story.component';

describe('GrandStoryComponent', () => {
  let component: GrandStoryComponent;
  let fixture: ComponentFixture<GrandStoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrandStoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrandStoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
