import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {VendorRequest} from "../model/vendor.model";

@Injectable({
  providedIn: 'root'
})
export class VendorService {

  constructor(private http: HttpClient) {}

  getVendorRequests(): Observable<VendorRequest[]> {
    const token = localStorage.getItem('token');
    return this.http.get<VendorRequest[]>('http://localhost:9097/vendor/all-vendors', {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  acceptVendorRequest(userId: number): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.put(`http://localhost:9097/vendor/accept/${userId}`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

}
