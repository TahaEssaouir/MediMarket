import { Injectable } from '@angular/core';
import {environment} from '../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { Response1} from '../model/categorie.model';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {

  private apiUrl1 = `${environment.backendHost}/categories/all`;
  private apiUrl2 = `${environment.backendHost}/categories/add`;
  private apiUrl3 = `${environment.backendHost}/categories/delete/`;
  private apiUrl4 = `${environment.backendHost}/categories/update/`;

  constructor(private http: HttpClient) {}

  getAllCategories(): Observable<Response1> {
    return this.http.get<Response1>(this.apiUrl1);
  }

  addCategorie(data: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl2}`, data);
  }

  deleteCategorie(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl3}${id}`);
  }

  updateCategorie(id: number, data: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl4}${id}`, data); // ✅ ici
  }
}
