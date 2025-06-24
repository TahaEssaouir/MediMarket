import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA} from "@angular/material/dialog";
import {UserService} from "../../../services/user.service";
import {UserGetDTO} from "../../../model/user.model";

@Component({
  selector: 'app-commande-detail-dialog',
  standalone: false,
  templateUrl: './commande-detail-dialog.component.html',
  styleUrls: ['./commande-detail-dialog.component.css']
})
export class CommandeDetailDialogComponent implements OnInit {

  userData?: UserGetDTO;

  constructor(
      @Inject(MAT_DIALOG_DATA) public data: any,
      private userService: UserService
  ) {}

  ngOnInit(): void {
    this.getUserDetails(this.data.userId);
  }

  getUserDetails(userId: number): void {
    this.userService.getUserById(userId).subscribe({
      next: res => {
        this.userData = res.userGetDTO;
        console.log("✅ Utilisateur chargé :", this.userData);
      },
      error: err => {
        console.error("❌ Erreur lors du chargement de l'utilisateur :", err);
      }
    });
  }

  normalizeStatutClass(statut: string): string {
    if (!statut) return '';
    return statut
        .toLowerCase()
        .normalize("NFD")                      // Enlève accents
        .replace(/[\u0300-\u036f]/g, '')      // Supprime caractères accentués
        .replace(/[^a-z0-9]/g, '_');          // Remplace les caractères non alphanumériques
  }

}
