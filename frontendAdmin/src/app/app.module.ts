import { MainLayoutComponent } from './layouts/main-layout.component';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminTemplateComponent } from './admin-template/admin-template.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { ProduitComponent } from './components/produits/produit/produit.component';
import { CategorieComponent } from './components/categories/categorie/categorie.component';
import { HomeComponent } from './components/home/home.component';
import { MatMenuModule } from '@angular/material/menu';
import { LoginComponent } from './authentication/login/login.component';
import { FormsModule } from '@angular/forms';
import {MatCard, MatCardContent, MatCardHeader, MatCardModule} from "@angular/material/card";
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTable, MatTableModule} from "@angular/material/table";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AddCategorieDialogComponent } from './components/categories/add-categorie-dialog/add-categorie-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { EditCategorieDialogComponent } from './components/categories/edit-categorie-dialog/edit-categorie-dialog.component';
import { AddProduitDialogComponent } from './components/produits/add-produit-dialog/add-produit-dialog.component';
import { ReactiveFormsModule } from '@angular/forms';
import { EditProduitDialogComponent } from './components/produits/edit-produit-dialog/edit-produit-dialog.component';
import { ViewProduitDialogComponent } from './components/produits/view-produit-dialog/view-produit-dialog.component';
import { UserComponent } from './components/user/user.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './authentication/interceptors/auth.interceptor';
import { MatGridListModule } from '@angular/material/grid-list';
import { DevenirVendorComponent } from './components/devenir-vendor/devenir-vendor.component';
import { CommandesComponent } from './components/commande/commandes/commandes.component';
import { NgxPaginationModule } from 'ngx-pagination';
import {MatBadgeModule} from "@angular/material/badge";
import { CommandeDetailDialogComponent } from './components/commande/commande-detail-dialog/commande-detail-dialog.component';
import {MatSelect, MatSelectModule} from "@angular/material/select";
import { KycDocsDialogComponent } from './components/kyc-docs-dialog/kyc-docs-dialog.component';




@NgModule({
  declarations: [
    AppComponent,
    AdminTemplateComponent,
    ProduitComponent,
    CategorieComponent,
    HomeComponent,
    LoginComponent,
    AddCategorieDialogComponent,
    EditCategorieDialogComponent,
    AddProduitDialogComponent,
    EditProduitDialogComponent,
    ViewProduitDialogComponent,
    UserComponent,
    MainLayoutComponent,
    DevenirVendorComponent,
    CommandesComponent,
    CommandeDetailDialogComponent,
    KycDocsDialogComponent

    
  ],


    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        HttpClientModule,
        AppRoutingModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        MatSidenavModule,
        MatListModule,
        MatMenuModule,
        FormsModule,
        MatCardModule,
        MatCardHeader,
        MatCardContent,
        MatPaginatorModule,
        MatTableModule,
        MatFormFieldModule,
        MatInputModule,
        MatDialogModule,
        ReactiveFormsModule,
        MatGridListModule,
        NgxPaginationModule,
        MatBadgeModule,
        MatSelectModule,

    ],
   providers: [
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
