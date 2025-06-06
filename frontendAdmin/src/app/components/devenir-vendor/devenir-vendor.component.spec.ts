import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevenirVendorComponent } from './devenir-vendor.component';

describe('DevenirVendorComponent', () => {
  let component: DevenirVendorComponent;
  let fixture: ComponentFixture<DevenirVendorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DevenirVendorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DevenirVendorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
