import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { ProduitService } from '../../services/produit.service';
import { CategorieService } from '../../services/categorie.service';
import { Chart, registerables } from 'chart.js';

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

    constructor(
    private userService: UserService,
    private produitService: ProduitService,
    private categorieService: CategorieService
  ) {
    Chart.register(...registerables);
  }


    ngOnInit(): void {
    this.getStatistics();
  }


  getStatistics(): void {
    this.userService.getAllUsers().subscribe(res => {
      this.totalUsers = res.userGetList?.length || 0;
    });

  this.produitService.getAllProduits().subscribe(res => {
    this.totalProduits = res.produitList.length;
  });

  }



 cards = [
    { title: 'Utilisateurs', content: '1200', cols: 1, rows: 1 },
    { title: 'Ventes', content: '350', cols: 1, rows: 1 },
    { title: 'Revenus', content: '15K €', cols: 1, rows: 1 },
    { title: 'Notifications', content: '5 nouvelles', cols: 2, rows: 1 }
  ];


}
