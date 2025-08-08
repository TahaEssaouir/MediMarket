import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../environments/environment';
import { Observable } from 'rxjs';
import {Produit, ProduitResponse} from '../model/produit.model';
import { ProduitWrapper } from '../model/produit.model';

// services/produit.service.ts
@Injectable({ providedIn: 'root' })
export class ProduitService {
    private apiUrl1 = `${environment.backendHost}/produits/all`;
    private apiUrl2 = `${environment.backendHost}/produits/get-by-id/`;               // (ancien simple)
    private apiUrl2b = `${environment.backendHost}/produits/getProduitsEndCategorie/`; // (nouveau: produit + catégorie)
    private apiUrl3 = `${environment.backendHost}/produits/add`;
    private apiUrl4 = `${environment.backendHost}/produits/delete/`;
    private apiUrl5 = `${environment.backendHost}/produits/get-by-titre/`;
    private apiUrl6 = `${environment.backendHost}/produits/update/`;

    constructor(private http: HttpClient) {}

    getAllProduits(): Observable<ProduitResponse> {
        return this.http.get<ProduitResponse>(this.apiUrl1);
    }

    addProduit(categorieId: number, userId: number, data: FormData): Observable<any> {
        return this.http.post(`${this.apiUrl3}/${userId}/${categorieId}`, data);
    }

    // (garde l’ancienne si tu en as besoin)
    getProduitById(id: number): Observable<{ produit: Produit }> {
        return this.http.get<{ produit: Produit }>(`${this.apiUrl2}${id}`);
    }

    // 👉 nouvelle méthode utilisée par le component
    getProduitById2(id: number): Observable<{ produit: Produit }> {
        return this.http.get<{ produit: Produit }>(`${this.apiUrl2b}${id}`);
    }

    updateProduit(id: number, data: FormData): Observable<any> {
        return this.http.put(`${this.apiUrl6}${id}`, data);
    }

    deleteProduit(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl4}${id}`);
    }

    searchProduitByName(name: string): Observable<ProduitWrapper> {
        return this.http.get<ProduitWrapper>(`${this.apiUrl5}${name}`);
    }
}
