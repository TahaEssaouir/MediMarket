import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ProduitService } from '../../../services/produit.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-produit-dialog',
  standalone: false,
  templateUrl: './add-produit-dialog.component.html',
  styleUrl: './add-produit-dialog.component.css'
})
export class AddProduitDialogComponent {

   form: FormGroup;
  error: string = '';
  selectedFile!: File;

  constructor(
    private fb: FormBuilder,
    private produitService: ProduitService,
    private dialogRef: MatDialogRef<AddProduitDialogComponent>
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      prix: [null, Validators.required],
      quantite: [null, Validators.required],
      categorieId: [null, Validators.required],
      userId: [1], // temporaire, à adapter selon ton contexte
      icon: [null, Validators.required]
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    this.form.patchValue({ icon: this.selectedFile });
  }

  onSubmit() {
    if (this.form.invalid || !this.selectedFile) {
      this.error = 'Tous les champs sont obligatoires';
      return;
    }

    const formData = new FormData();
    formData.append('name', this.form.value.name);
    formData.append('description', this.form.value.description);
    formData.append('prix', this.form.value.prix);
    formData.append('quantite', this.form.value.quantite);
    formData.append('icon', this.selectedFile);

    const userId = this.form.value.userId;
    const categorieId = this.form.value.categorieId;

    this.produitService.addProduit(categorieId, userId, formData).subscribe({
      next: () => this.dialogRef.close(true),
      error: () => this.error = 'Erreur lors de l\'ajout'
    });
  }

  onCancel() {
    this.dialogRef.close(false);
  }

}
