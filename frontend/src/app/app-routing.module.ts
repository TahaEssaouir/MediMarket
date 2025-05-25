import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './authentication/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { ProduitComponent } from './components/produits/produit/produit.component';
import { CategorieComponent } from './components/categories/categorie/categorie.component';
import { AdminTemplateComponent } from './admin-template/admin-template.component'; // Main layout
import { AuthGuard } from './authentication/guards/auth.guard'; // AuthGuard à créer/adapter si pas encore fait

const routes: Routes = [
  { path: '', redirectTo: 'admin/login', pathMatch: 'full' },
  {
    path: 'admin',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      {
        path: '',
        component: AdminTemplateComponent,
        canActivate: [AuthGuard],
        children: [
          { path: 'home', component: HomeComponent},
          { path: 'produit', component: ProduitComponent},
          { path: 'categorie', component: CategorieComponent},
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
