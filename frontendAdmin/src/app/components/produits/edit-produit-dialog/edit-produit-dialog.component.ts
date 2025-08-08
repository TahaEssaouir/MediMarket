import { Component, Inject  } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProduitService } from '../../../services/produit.service';
import {Category} from "../../../model/categorie.model";
import { environment } from '../../../environments/environment'; // adapte le chemin
import { HttpClient } from '@angular/common/http';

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
  categories: Category[] = [];


  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private produitService: ProduitService,
    private dialogRef: MatDialogRef<EditProduitDialogComponent>,
  private http: HttpClient
  )
  {
    this.form = this.fb.group({
      name: [data.name, Validators.required],
      description: [data.description, Validators.required],
      prix: [data.prix, Validators.required],
      quantite: [data.quantite, Validators.required],
      categorieId: [data.categorie?.id ?? null, Validators.required] // <-- ajouté
    });

  }

  ngOnInit(): void {
    this.http.get<{ categorieList: Category[] }>(`${environment.backendHost}/categories/all`)
        .subscribe({
          next: (res) => this.categories = res.categorieList ?? [],
          error: () => this.error = 'Erreur lors du chargement des catégories'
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
    formData.append('categorieId', this.form.value.categorieId); // <-- déplacé ici

    if (this.selectedFile) {
      formData.append('icon', this.selectedFile);
    }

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
