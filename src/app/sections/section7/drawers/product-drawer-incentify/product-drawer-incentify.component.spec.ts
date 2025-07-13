import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDrawerIncentifyComponent } from './product-drawer-incentify.component';

describe('ProductDrawerIncentifyComponent', () => {
  let component: ProductDrawerIncentifyComponent;
  let fixture: ComponentFixture<ProductDrawerIncentifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDrawerIncentifyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDrawerIncentifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
