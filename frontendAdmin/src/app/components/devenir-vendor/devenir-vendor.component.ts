import {Component, OnInit} from '@angular/core';
import {/*VendorRequest,*/ VendorRequestAdminDTO, VendorStatus} from "../../model/vendor.model";
import {VendorService} from "../../services/vendor.service";
import { MatSnackBar } from '@angular/material/snack-bar';
import {environment} from "../../environments/environment";
import {MatDialog} from "@angular/material/dialog";
import {KycDocsDialogComponent} from "../kyc-docs-dialog/kyc-docs-dialog.component";

@Component({
  selector: 'app-devenir-vendor',
  standalone: false,
  templateUrl: './devenir-vendor.component.html',
  styleUrls: ['./devenir-vendor.component.css']
})
export class DevenirVendorComponent implements OnInit {
  requests: VendorRequestAdminDTO[] = [];
  displayedColumns: string[] = [
    'id',
    'user',
    'vendorType',
    'company',
    'status',
    'createdAt',
    'action'
  ];

  loading = false;

  constructor(private service: VendorService, private snackBar: MatSnackBar, private dialog: MatDialog) {}
  private backend = 'http://localhost:9097';

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.service.getVendorRequests().subscribe({
      next: (data) => {
        this.requests = data ?? [];
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Erreur de chargement', 'Fermer', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  markUnderReview(req: VendorRequestAdminDTO) {
    this.service.setStatus(req.id, 'UNDER_REVIEW').subscribe({
      next: () => {
        this.snackBar.open('Passée en UNDER_REVIEW', 'Fermer', { duration: 2500 });
        this.updateRowStatus(req.id, 'UNDER_REVIEW');
      },
      error: () => this.snackBar.open('Échec mise à jour', 'Fermer', { duration: 3000 })
    });
  }

  approve(req: VendorRequestAdminDTO) {
    // Pas de note requise
    this.service.setStatus(req.id, 'APPROVED').subscribe({
      next: () => {
        this.snackBar.open("Demande approuvée. L'utilisateur est maintenant FOURNISSEUR.", 'Fermer', { duration: 3000 });
        this.updateRowStatus(req.id, 'APPROVED');
      },
      error: () => this.snackBar.open('Échec approbation', 'Fermer', { duration: 3000 })
    });
  }

  reject(req: VendorRequestAdminDTO) {
    const note = prompt('Motif de rejet (obligatoire) :');
    if (!note || !note.trim()) return;
    this.service.setStatus(req.id, 'REJECTED', note.trim()).subscribe({
      next: () => {
        this.snackBar.open('Demande rejetée', 'Fermer', { duration: 2500 });
        this.updateRowStatus(req.id, 'REJECTED', note.trim());
      },
      error: () => this.snackBar.open('Échec rejet', 'Fermer', { duration: 3000 })
    });
  }

  viewDocs(req: VendorRequestAdminDTO) {
    const k = req.kyc || {};
    const docs = [
      { label: 'CIN Recto', url: k.cinRectoUrl },
      { label: 'CIN Verso', url: k.cinVersoUrl },
      { label: 'Patente',   url: k.patenteUrl  },
      { label: 'RC',        url: k.rcUrl       },
      { label: 'ICE',       url: k.iceDocUrl   },
      { label: 'Autre',     url: k.autreDocUrl }
    ].filter(d => !!d.url);

    if (docs.length === 0) {
      this.snackBar.open('Aucun document KYC disponible', 'Fermer', { duration: 2500 });
      return;
    }

    this.dialog.open(KycDocsDialogComponent, {
      width: '900px',
      data: { docs }
    });
  }

  private updateRowStatus(id: number, status: VendorStatus, adminNote?: string) {
    this.requests = this.requests.map(r =>
        r.id === id ? { ...r, status, adminNote: adminNote ?? r.adminNote } : r
    );
  }

  private toAbsolute(u?: string | null): string | null {
    if (!u) return null;
    if (/^https?:\/\//i.test(u)) return u;        // déjà absolu
    return environment.backendHost + (u.startsWith('/') ? u : '/static/vendor/' + encodeURIComponent(u));
  }

}
