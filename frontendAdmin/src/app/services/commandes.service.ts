import { Injectable } from '@angular/core';
import {environment} from "../environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CommandesService {

  private apiUrl = `${environment.backendHost}/commandes`;

  constructor(private http: HttpClient) {}

  updateStatutCommande(commandeId: number, statut: string): Observable<any> {
    const url = `${this.apiUrl}/${commandeId}/update-status?statut=${statut}`;
    return this.http.put(url, null); // Pas besoin de body, c'est passé en query param
  }
}
