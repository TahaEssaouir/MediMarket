import { Component, Inject  } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProduitService } from '../../../services/produit.service';

@Component({
  selector: 'app-edit-produit-dialog',
  standalone: false,
  templateUrl: './edit-produit-dialog.component.html',
  styleUrl: './edit-produit-dialog.component.css'
})
export class EditProduitDialogComponent {

  form: FormGroup;
  selectedFile!: File;
  error: string = '';
  imagePreview: string | ArrayBuffer | null = null;


  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private produitService: ProduitService,
    private dialogRef: MatDialogRef<EditProduitDialogComponent>
  ) {
    this.form = this.fb.group({
      name: [data.name, Validators.required],
      description: [data.description, Validators.required],
      prix: [data.prix, Validators.required],
      quantite: [data.quantite, Validators.required]
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit() {
    if (this.form.invalid) {
      this.error = 'Tous les champs sont obligatoires';
      return;
    }

    const formData = new FormData();
    formData.append('name', this.form.value.name);
    formData.append('description', this.form.value.description);
    formData.append('prix', this.form.value.prix);
    formData.append('quantite', this.form.value.quantite);
    if (this.selectedFile) {
      formData.append('icon', this.selectedFile);
    }

    // ⚠️ Appelle une méthode updateProduit que tu dois ajouter dans ProduitService
    this.produitService.updateProduit(this.data.id, formData).subscribe({
      next: () => this.dialogRef.close(true),
      error: () => this.error = 'Erreur lors de la mise à jour'
    });
  }

  onCancel() {
    this.dialogRef.close(false);
  }


  onFileSelectedd(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

}
