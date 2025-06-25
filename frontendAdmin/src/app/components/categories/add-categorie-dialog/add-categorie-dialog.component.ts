  import { Component } from '@angular/core';
  import { MatDialogRef } from '@angular/material/dialog';
  import {CategorieService} from '../../../services/categorie.service';

  @Component({
    selector: 'app-add-categorie-dialog',
    standalone: false,
    templateUrl: './add-categorie-dialog.component.html',
    styleUrl: './add-categorie-dialog.component.css'
  })
  export class AddCategorieDialogComponent {
  nomCategorie: string = '';
    error: string = '';

    constructor(
      private dialogRef: MatDialogRef<AddCategorieDialogComponent>,
      private categorieService: CategorieService
    ) {}



    onSubmit() {
      if (!this.nomCategorie ) {
        this.error = 'Tous les champs sont obligatoires';
        return;
      }

      const formData = new FormData();
      formData.append('nonCategorie', this.nomCategorie);
      
      this.categorieService.addCategorie(formData).subscribe({
        next: () => this.dialogRef.close(true),
        error: () => this.error = 'Erreur lors de l\'ajout'
      });
    }

    onCancel() {
      this.dialogRef.close(false);
    }
  }