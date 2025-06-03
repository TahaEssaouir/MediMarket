import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProduitDialogComponent } from './add-produit-dialog.component';

describe('AddProduitDialogComponent', () => {
  let component: AddProduitDialogComponent;
  let fixture: ComponentFixture<AddProduitDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddProduitDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddProduitDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
