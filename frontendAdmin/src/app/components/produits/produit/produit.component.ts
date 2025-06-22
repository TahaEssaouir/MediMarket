import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../../../services/produit.service';
import { Produit } from '../../../model/produit.model';
import { MatDialog } from '@angular/material/dialog';
import { AddProduitDialogComponent } from '../add-produit-dialog/add-produit-dialog.component';
import { EditProduitDialogComponent } from '../edit-produit-dialog/edit-produit-dialog.component';
import { ViewProduitDialogComponent } from '../view-produit-dialog/view-produit-dialog.component';

@Component({
    selector: 'app-produit',
    standalone: false,
    templateUrl: './produit.component.html',
    styleUrls: ['./produit.component.css']
})
export class ProduitComponent implements OnInit {

    produits: Produit[] = [];
    searchTerm: string = '';
    produitNonTrouve: boolean = false;


    constructor(private produitService: ProduitService, private dialog: MatDialog) {}

    ngOnInit(): void {
        this.produitService.getAllProduits().subscribe({
            next: (res) => {
                this.produits = res.produitList;  // Utilisation correcte de produitList
            },
            error: (err) => {
                console.error('Erreur lors du chargement des produits', err);
            }
        });
    }

    newProduit() {
        this.dialog.open(AddProduitDialogComponent, {
            width: '600px'
        }).afterClosed().subscribe(result => {
            if (result) {
                this.ngOnInit(); // recharge les produits après ajout
            }
        });
    }

    updateProduit(p: Produit) {
        const dialogRef = this.dialog.open(EditProduitDialogComponent, {
            width: '600px',
            data: { id: p.id, name: p.name, description: p.description, prix: p.prix, quantite: p.quantite }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.ngOnInit(); // recharge la liste après modification
            }
        });
    }

    deleteProduit(id: number): void {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
            this.produitService.deleteProduit(id).subscribe({
                next: () => {
                    this.ngOnInit(); // recharge la liste après suppression
                },
                error: (err) => {
                    console.error('Erreur lors de la suppression du produit', err);
                    alert('Erreur lors de la suppression');
                }
            });
        }
    }

    viewProduit(p: Produit) {
        this.dialog.open(ViewProduitDialogComponent, {
            width: '600px',
            data: p
        });
    }

    // Recherche dynamique
    searchProduit() {
        if (!this.searchTerm.trim()) {
            this.produitNonTrouve = false;
            this.ngOnInit(); // recharge la liste complète si rien n'est tapé
            return;
        }

        this.produitService.searchProduitByName(this.searchTerm).subscribe({
            next: (res) => {
                this.produits = res.produitList;  // Utilisation correcte de produitList
                this.produitNonTrouve = false;
            },
            error: () => {
                this.produits = [];
                this.produitNonTrouve = true; // Afficher qu'aucun produit n'a été trouvé
            }
        });
    }
}
