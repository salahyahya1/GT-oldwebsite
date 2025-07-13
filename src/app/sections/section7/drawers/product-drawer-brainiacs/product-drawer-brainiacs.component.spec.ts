import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDrawerBrainiacsComponent } from './product-drawer-brainiacs.component';

describe('ProductDrawerBrainiacsComponent', () => {
  let component: ProductDrawerBrainiacsComponent;
  let fixture: ComponentFixture<ProductDrawerBrainiacsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDrawerBrainiacsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDrawerBrainiacsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
