import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../environments/environment';
import { Observable } from 'rxjs';
import { UserGetDTO } from '../model/user.model'; 

@Injectable({
  providedIn: 'root'
})
export class UserService {

      private apiUrl1 = `${environment.backendHost}/users/all`;
      private apiUrl2 = `${environment.backendHost}/users/get-by-id/`;
      private apiUrl3 = `${environment.backendHost}/users/get-user-produits/`;
      private apiUrl4 = `${environment.backendHost}/users/user-by-Commandes/`;
      private apiUrl5 = `${environment.backendHost}/categories/categorie-by-produits/`;

    constructor(private http: HttpClient) {}

    getUserById(id: number): Observable<{ userGetDTO: UserGetDTO }> {
      return this.http.get<{ userGetDTO: UserGetDTO }>(this.apiUrl2 + id);
    }

    getUserProduits(id: number): Observable<{ userProduitDto: any }> {
      return this.http.get<{ userProduitDto: any }>(this.apiUrl3 + id);
    }

    getAllUsers(): Observable<{ userGetList: any[] }> {
      return this.http.get<{ userGetList: any[] }>(this.apiUrl1);
    }

 
}
