import { Router } from '@angular/router';
import {Component, OnInit, ViewChild} from '@angular/core';
import {Category} from '../../../model/categorie.model';
import {MatTableDataSource} from '@angular/material/table';
import {CategorieService} from '../../../services/categorie.service';
import {MatPaginator} from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { AddCategorieDialogComponent } from '../add-categorie-dialog/add-categorie-dialog.component';
import { EditCategorieDialogComponent } from '../edit-categorie-dialog/edit-categorie-dialog.component';



@Component({
  selector: 'app-categorie',
  standalone: false,
  templateUrl: './categorie.component.html',
  styleUrl: './categorie.component.css'
})
export class CategorieComponent implements OnInit{


public displayedColumns: string[] = ['id', 'nomCategorie', 'actions'];
  public searchTerm: string = '';
  public dataSource: MatTableDataSource<Category> = new MatTableDataSource<Category>();
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private categorieService: CategorieService, private router: Router,private dialog: MatDialog) {}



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

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  newCategorie() {
    const dialogRef = this.dialog.open(AddCategorieDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.ngOnInit(); // recharger les catégories
      }
    });
  }

  deleteCategorie(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      this.categorieService.deleteCategorie(id).subscribe({
        next: () => {
          this.ngOnInit(); // recharge la liste
        },
        error: (err) => {
          console.error('Erreur suppression catégorie :', err);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  updateCategorie(element: Category) {
    const dialogRef = this.dialog.open(EditCategorieDialogComponent, {
      width: '400px',
      data: {
        id: element.id,
        nomCategorie: element.nomCategorie
      }
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.ngOnInit(); // recharge
      }
    });
  }



}
