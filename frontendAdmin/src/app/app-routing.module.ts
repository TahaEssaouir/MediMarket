import { MainLayoutComponent } from './layouts/main-layout.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './authentication/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { ProduitComponent } from './components/produits/produit/produit.component';
import { CategorieComponent } from './components/categories/categorie/categorie.component';
import { AdminTemplateComponent } from './admin-template/admin-template.component'; // Main layout
import { AuthGuard } from './authentication/guards/auth.guard'; // AuthGuard à créer/adapter si pas encore fait
import { AddCategorieDialogComponent } from './components/categories/add-categorie-dialog/add-categorie-dialog.component';
import { EditCategorieDialogComponent } from './components/categories/edit-categorie-dialog/edit-categorie-dialog.component';
import { AddProduitDialogComponent } from './components/produits/add-produit-dialog/add-produit-dialog.component';
import { EditProduitDialogComponent } from './components/produits/edit-produit-dialog/edit-produit-dialog.component';
import { ViewProduitDialogComponent } from './components/produits/view-produit-dialog/view-produit-dialog.component';
import { UserComponent } from './components/user/user.component';
import {DevenirVendorComponent} from "./components/devenir-vendor/devenir-vendor.component";
import {CommandesComponent} from "./components/commande/commandes/commandes.component";



const routes: Routes = [
  { path: '', redirectTo: 'admin/login', pathMatch: 'full' },
  {
    path: 'admin',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      {
        path: '',
        component: MainLayoutComponent,
        canActivate: [AuthGuard],
        children: [
          { path: 'home', component: HomeComponent},
          { path: 'produit', component: ProduitComponent},
          { path: 'categorie', component: CategorieComponent},
          { path: 'user', component: UserComponent},
          { path: 'new-categorie', component: AddCategorieDialogComponent},
          { path: 'new-categorie', component: EditCategorieDialogComponent},
          { path: 'new-produit', component: AddProduitDialogComponent},
          { path: 'edit-produit', component: EditProduitDialogComponent},
          { path: 'view-produit', component: ViewProduitDialogComponent},
          { path: 'user', component: UserComponent},
          { path: 'vendor', component: DevenirVendorComponent},
          { path: 'commandes', component: CommandesComponent},
          { path: '', redirectTo: 'home', pathMatch: 'full' }
        ]
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
