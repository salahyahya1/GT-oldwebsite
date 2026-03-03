import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ourparteners } from './ourparteners';

describe('Ourparteners', () => {
  let component: Ourparteners;
  let fixture: ComponentFixture<Ourparteners>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ourparteners]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ourparteners);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
