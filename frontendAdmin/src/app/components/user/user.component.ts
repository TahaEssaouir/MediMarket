import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { UserGetDTO } from '../../model/user.model'; // adapte le chemin si nécessaire

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {

      searchId: number = 0;
      selectedUser: UserGetDTO | null = null;
      userNotFound = false;
      userProduits: any[] = [];
      showProduits = false; 
      allUsers: any[] = [];
      showAllUsers = false;

    
      constructor(private userService: UserService) {}

        
      getUserById(): void {
        if (!this.searchId) return;

        this.userService.getUserById(this.searchId).subscribe({
          next: (res) => {
            this.selectedUser = res.userGetDTO;
            this.userNotFound = false;
          },
          error: () => {
            this.selectedUser = null;
            this.userNotFound = true;
          }
        });
      }

      getUserProduits(): void {
        if (!this.searchId) return;

        this.userService.getUserProduits(this.searchId).subscribe({
          next: (res) => {
            this.userProduits = res.userProduitDto.produits;
            this.showProduits = true;
          },
          error: () => {
            this.userProduits = [];
            this.showProduits = false;
          }
        });
    }

    loadAllUsers(): void {
      this.userService.getAllUsers().subscribe({
        next: (res) => {
          this.allUsers = res.userGetList;
          this.showAllUsers = true;
        },
        error: (err) => {
          console.error('Erreur chargement des utilisateurs', err);
          this.allUsers = [];
          this.showAllUsers = false;
        }
      });
  }


}
