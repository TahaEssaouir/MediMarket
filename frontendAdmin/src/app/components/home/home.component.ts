import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { ProduitService } from '../../services/produit.service';
import { CategorieService } from '../../services/categorie.service';
import { Chart, registerables } from 'chart.js';
import {CommandesService} from "../../services/commandes.service";
import {CommandeDetailDialogComponent} from "../commande/commande-detail-dialog/commande-detail-dialog.component";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{

  totalUsers: number = 0;
  totalProduits: number = 0;
  totalCategories: number = 0;
  recentOrders: any[] = []; // Pour stocker les commandes récentes


    constructor(
    private userService: UserService,
    private produitService: ProduitService,
    private categorieService: CategorieService,
    private commandeService: CommandesService,
    private dialog: MatDialog // Injection du MatDialog

    ) {
    Chart.register(...registerables);
  }


    formatStatutClass(statut: string): string {
        if (!statut) return '';
        return statut
            .toLowerCase()
            .normalize("NFD")  // Enlève les accents
            .replace(/[\u0300-\u036f]/g, "") // Supprime les caractères accentués
            .replace(/[^a-z0-9]/g, '_');     // Remplace les espaces ou caractères spéciaux par _
    }


    ngOnInit(): void {
    this.getStatistics();
    this.getRecentOrders(); // Appel à la méthode pour récupérer les commandes récentes

    }


  getStatistics(): void {
    this.userService.getAllUsers().subscribe(res => {
      this.totalUsers = res.userGetList?.length || 0;
    });

  this.produitService.getAllProduits().subscribe(res => {
    this.totalProduits = res.produitList.length;
  });

  }


    // Récupérer les commandes récentes
    getRecentOrders(): void {
        const today = new Date().toISOString().split('T')[0]; // Format date YYYY-MM-DD
        this.commandeService.getRecentOrders(today).subscribe(res => {
            this.recentOrders = res.data; // Suppose que la réponse a cette structure
        });
    }

    openCommandeDialog(order: any): void {
        this.dialog.open(CommandeDetailDialogComponent, {
            width: '500px',
            data: order
        });
    }

    getStatutClass(statut: string): string {
        switch (statut) {
            case 'EN_ATTENTE':
                return 'badge bg-warning text-dark';
            case 'PAYÉ':
                return 'badge bg-success';
            case 'LIVRÉ':
                return 'badge bg-primary';
            case 'ANNULÉE':
                return 'badge bg-danger';
            default:
                return 'badge bg-secondary';
        }
    }


 cards = [
    { title: 'Utilisateurs', content: '1200', cols: 1, rows: 1 },
    { title: 'Ventes', content: '350', cols: 1, rows: 1 },
    { title: 'Revenus', content: '15K €', cols: 1, rows: 1 },
  ];


}
