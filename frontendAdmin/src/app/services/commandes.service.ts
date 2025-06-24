import { Injectable } from '@angular/core';
import {environment} from "../environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CommandesService {

  private apiUrl = `${environment.backendHost}/commandes`;
  private apiUrl1 = `${environment.backendHost}/commandes/recent-orders`;
  private apiUrl2 = `${environment.backendHost}/commandes/all`;

  constructor(private http: HttpClient) {}

  updateStatutCommande(commandeId: number, statut: string): Observable<any> {
    const url = `${this.apiUrl}/${commandeId}/update-status?statut=${statut}`;
    return this.http.put(url, null);
  }

  getRecentOrders(orderDate: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl1}?orderDate=${orderDate}`);
  }

  getAllOrders(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl2}`);
  }

}