import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewProduitDialogComponent } from './view-produit-dialog.component';

describe('ViewProduitDialogComponent', () => {
  let component: ViewProduitDialogComponent;
  let fixture: ComponentFixture<ViewProduitDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewProduitDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewProduitDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
