import { Component, Inject } from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from "@angular/material/button";
import {CommonModule} from "@angular/common";

export interface KycDocItem { label: string; url: string; }

@Component({
  selector: 'app-kyc-docs-dialog',
  standalone: false,
  templateUrl: './kyc-docs-dialog.component.html',
  styleUrls: ['./kyc-docs-dialog.component.css']
})
export class KycDocsDialogComponent {
  constructor(
      public dialogRef: MatDialogRef<KycDocsDialogComponent>,
      @Inject(MAT_DIALOG_DATA) public data: { docs: KycDocItem[] }
  ) {}

  isImage(u: string): boolean {
    return /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(u.split('?')[0]);
  }
}
