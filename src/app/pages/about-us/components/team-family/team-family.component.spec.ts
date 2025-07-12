import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamFamilyComponent } from './team-family.component';

describe('TeamFamilyComponent', () => {
  let component: TeamFamilyComponent;
  let fixture: ComponentFixture<TeamFamilyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamFamilyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamFamilyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
