import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CategorieService } from '../../../services/categorie.service';

@Component({
  selector: 'app-edit-categorie-dialog',
  standalone: false,
  templateUrl: './edit-categorie-dialog.component.html',
  styleUrl: './edit-categorie-dialog.component.css'
})
export class EditCategorieDialogComponent {

  nomCategorie: string;
    error: string = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { id: number; nomCategorie: string },
    private dialogRef: MatDialogRef<EditCategorieDialogComponent>,
    private categorieService: CategorieService
  ) {
    this.nomCategorie = data.nomCategorie;
   }

  onUpdate() {
    if (!this.nomCategorie ) {
      this.error = 'Tous les champs sont obligatoires';
      return;
    }

    const formData = new FormData();
    formData.append('nonCategorie', this.nomCategorie);
      this.categorieService.updateCategorie(this.data.id, formData).subscribe({
      next: () => this.dialogRef.close(true),
      error: () => this.error = 'Erreur lors de la mise à jour'
    });
  }

  onCancel() {
    this.dialogRef.close(false);
  }

}
