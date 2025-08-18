import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KycDocsDialogComponent } from './kyc-docs-dialog.component';

describe('KycDocsDialogComponent', () => {
  let component: KycDocsDialogComponent;
  let fixture: ComponentFixture<KycDocsDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [KycDocsDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KycDocsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
