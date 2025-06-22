import { Component } from '@angular/core';
import {CommandesService} from "../../services/commandes.service";

@Component({
  selector: 'app-commandes',
  standalone: false,
  templateUrl: './commandes.component.html',
  styleUrl: './commandes.component.css'
})
export class CommandesComponent {

  constructor(private commandesService: CommandesService) {}

  modifierStatutCommande(commandeId: number, nouveauStatut: string) {
    this.commandesService.updateStatutCommande(commandeId, nouveauStatut)
        .subscribe({
          next: (res) => {
            console.log("Statut mis à jour :", res);
            alert("Statut modifié avec succès !");
          },
          error: (err) => {
            console.error("Erreur :", err);
            alert("Erreur lors de la modification du statut !");
          }
        });
  }
}
