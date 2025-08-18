import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {/*VendorRequest,*/ VendorRequestAdminDTO, VendorStatus} from "../model/vendor.model";

@Injectable({ providedIn: 'root' })
export class VendorService {
  private base = 'http://localhost:9097/vendor';

  constructor(private http: HttpClient) {}

  getVendorRequests(): Observable<VendorRequestAdminDTO[]> {
    const token = localStorage.getItem('token');
    return this.http.get<VendorRequestAdminDTO[]>(`${this.base}/requests`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  getVendorRequest(id: number): Observable<VendorRequestAdminDTO> {
    const token = localStorage.getItem('token');
    return this.http.get<VendorRequestAdminDTO>(`${this.base}/requests/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  setStatus(id: number, status: VendorStatus, adminNote?: string): Observable<any> {
    const token = localStorage.getItem('token');
    const body: any = { status };
    if (adminNote) body.adminNote = adminNote;
    return this.http.put(`${this.base}/requests/${id}/status`, body, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}