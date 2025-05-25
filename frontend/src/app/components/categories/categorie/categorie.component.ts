import {Component, OnInit, ViewChild} from '@angular/core';
import {Category} from '../../../model/categorie.model';
import {MatTableDataSource} from '@angular/material/table';
import {CategorieService} from '../../../services/categorie.service';
import {MatPaginator} from '@angular/material/paginator';

@Component({
  selector: 'app-categorie',
  standalone: false,
  templateUrl: './categorie.component.html',
  styleUrl: './categorie.component.css'
})
export class CategorieComponent implements OnInit{


  public displayedColumns: string[] = ['id', 'nomCategorie', 'description'];
  public dataSource: MatTableDataSource<Category> = new MatTableDataSource<Category>();
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private categorieService: CategorieService) {}

  ngOnInit(): void {
    this.categorieService.getAllCategories().subscribe({
      next: (res) => {
        console.log('Catégories récupérées :', res.categorieList);
        this.dataSource = new MatTableDataSource<Category>(res.categorieList);
        this.dataSource.paginator = this.paginator;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des catégories', err);
      }
    });
  }

  newCategorie() {}

}
