import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../environments/environment';
import { Observable } from 'rxjs';
import { ProduitResponse } from '../model/produit.model';
import { ProduitWrapper } from '../model/produit.model';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

      private apiUrl1 = `${environment.backendHost}/produits/all`;
      private apiUrl2 = `${environment.backendHost}/produits/get-by-id/`;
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

    
    getProduitById(id: number): Observable<{ produit: ProduitResponse }> {
      return this.http.get<{ produit: ProduitResponse }>(`${this.apiUrl2}${id}`);
    }

    updateProduit(id: number, data: FormData): Observable<any> {
      return this.http.put(`${environment.backendHost}/produits/update/${id}`, data);
    }

    deleteProduit(id: number): Observable<any> {
      return this.http.delete(`${this.apiUrl4}${id}`);
    }

    searchProduitByName(name: string): Observable<ProduitWrapper> {
      return this.http.get<ProduitWrapper>(`${this.apiUrl5}${name}`);
    }

}
