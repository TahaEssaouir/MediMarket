import { Component,  Inject  } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Produit } from '../../../model/produit.model';

@Component({
  selector: 'app-view-produit-dialog',
  standalone: false,
  templateUrl: './view-produit-dialog.component.html',
  styleUrl: './view-produit-dialog.component.css'
})
export class ViewProduitDialogComponent {

   constructor(
    @Inject(MAT_DIALOG_DATA) public produit: Produit,
    public dialogRef: MatDialogRef<ViewProduitDialogComponent>
  ) {}

  close() {
    this.dialogRef.close();
  }

}
