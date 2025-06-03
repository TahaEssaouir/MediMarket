import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditProduitDialogComponent } from './edit-produit-dialog.component';

describe('EditProduitDialogComponent', () => {
  let component: EditProduitDialogComponent;
  let fixture: ComponentFixture<EditProduitDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditProduitDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditProduitDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
