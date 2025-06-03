import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCategorieDialogComponent } from './edit-categorie-dialog.component';

describe('EditCategorieDialogComponent', () => {
  let component: EditCategorieDialogComponent;
  let fixture: ComponentFixture<EditCategorieDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditCategorieDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditCategorieDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
