import {Component, OnInit} from '@angular/core';
import {CommandesService} from "../../../services/commandes.service";
import {MatDialog} from "@angular/material/dialog";
import {CommandeDetailDialogComponent} from "../commande-detail-dialog/commande-detail-dialog.component";

@Component({
    selector: 'app-commandes',
    standalone: false,
    templateUrl: './commandes.component.html',
    styleUrl: './commandes.component.css'
})
export class CommandesComponent implements OnInit {

    commandes: any[] = [];
    commandesFiltrees: any[] = [];
    currentPage: number = 1;
    itemsPerPage: number = 10;
    statutFiltre: string = '';
    erreurStatut: string = '';


    constructor(private commandesService: CommandesService, private dialog: MatDialog) {}

    ngOnInit(): void {
        this.loadAllOrders();
    }

    loadAllOrders(): void {
        this.commandesService.getAllOrders().subscribe({
            next: res => {
                this.commandes = res.data;
                this.appliquerFiltre();
            },
            error: err => {
                console.error("Erreur lors du chargement :", err);
            }
        });
    }

    appliquerFiltre(): void {
        if (this.statutFiltre) {
            this.commandesFiltrees = this.commandes.filter(c => c.statut === this.statutFiltre);
        } else {
            this.commandesFiltrees = [...this.commandes];
        }
        this.currentPage = 1;
    }

    openCommandeDialog(cmd: any): void {
        this.dialog.open(CommandeDetailDialogComponent, {
            width: '650px',
            data: cmd
        });
    }

    modifierStatutCommande(id: number, statut: string) {
        if (!id || !statut) {
            this.erreurStatut = "Veuillez remplir tous les champs.";
            return;
        }

        this.erreurStatut = '';
        this.commandesService.updateStatutCommande(id, statut).subscribe({
            next: () => this.loadAllOrders(),
            error: err => console.error("Erreur update :", err)
        });
    }


    //  PLACE ICI LES DEUX GETTERS
    get commandesPaginees(): any[] {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.commandesFiltrees.slice(start, end);
    }

    get totalPages(): number[] {
        return Array(Math.ceil(this.commandesFiltrees.length / this.itemsPerPage)).fill(0).map((_, i) => i + 1);
    }
}
