import {Component, OnInit} from '@angular/core';
import {VendorRequest} from "../../model/vendor.model";
import {VendorService} from "../../services/vendor.service";
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-devenir-vendor',
  standalone: false,
  templateUrl: './devenir-vendor.component.html',
  styleUrl: './devenir-vendor.component.css'
})
export class DevenirVendorComponent implements OnInit{
  requests: VendorRequest[] = [];
  displayedColumns: string[] = ['userId','fullName', 'email', 'phone','createdAt','action'];

  constructor(private service: VendorService, private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.getVendorRequests();
  }

  getVendorRequests() {
    this.service.getVendorRequests().subscribe(data => {
      this.requests = data;
    });
  }

  acceptRequest(userId: number) {
    this.service.acceptVendorRequest(userId).subscribe(() => {
      this.requests = this.requests.filter(r => r.userId !== userId);
      this.snackBar.open("Rôle mis à jour avec succès", "Fermer", { duration: 3000 });
    });
  }

}
