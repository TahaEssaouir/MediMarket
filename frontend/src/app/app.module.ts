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

@NgModule({
  declarations: [
    AppComponent,
    AdminTemplateComponent,
    ProduitComponent,
    CategorieComponent,
    HomeComponent,
    LoginComponent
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
    ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
