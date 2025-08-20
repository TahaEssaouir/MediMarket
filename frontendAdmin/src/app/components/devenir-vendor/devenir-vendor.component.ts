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


  constructor(
      private service: VendorService,
      private snackBar: MatSnackBar,
      private dialog: MatDialog
  ) {}

  // vues
  toProcess: VendorRequestAdminDTO[] = [];
  historyProcessed: VendorRequestAdminDTO[] = [];

  displayedColumns: string[] = ['id','user','vendorType','company','status','createdAt','action'];
  loading = false;

  // --- Pagination config
  pageSize = 10;

  // À traiter
  tpPage = 1;
  get tpTotalPages(): number {
    return Math.max(1, Math.ceil(this.toProcess.length / this.pageSize));
  }
  get pagedToProcess(): VendorRequestAdminDTO[] {
    const start = (this.tpPage - 1) * this.pageSize;
    return this.toProcess.slice(start, start + this.pageSize);
  }
  tpGoTo(p: number) { this.tpPage = Math.min(Math.max(1, p), this.tpTotalPages); }
  tpPrev() { this.tpGoTo(this.tpPage - 1); }
  tpNext() { this.tpGoTo(this.tpPage + 1); }

  // Historique
  hpPage = 1;
  get hpTotalPages(): number {
    return Math.max(1, Math.ceil(this.historyProcessed.length / this.pageSize));
  }
  get pagedHistoryProcessed(): VendorRequestAdminDTO[] {
    const start = (this.hpPage - 1) * this.pageSize;
    return this.historyProcessed.slice(start, start + this.pageSize);
  }
  hpGoTo(p: number) { this.hpPage = Math.min(Math.max(1, p), this.hpTotalPages); }
  hpPrev() { this.hpGoTo(this.hpPage - 1); }
  hpNext() { this.hpGoTo(this.hpPage + 1); }

  pages(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i + 1);
  }

  ngOnInit() { this.load(); }

  private refreshViews() {
    // tri stable (createdAt DESC)
    const sorted = [...this.requests].sort((a,b) =>
        (b.createdAt ? +new Date(b.createdAt) : 0) - (a.createdAt ? +new Date(a.createdAt) : 0)
    );

    // NON TRAITÉES
    this.toProcess = sorted.filter(r => r.status === 'PENDING' || r.status === 'UNDER_REVIEW');

    // TRAITÉES
    this.historyProcessed = sorted
        .filter(r => r.status === 'APPROVED' || r.status === 'REJECTED')
        .sort((a,b) =>
            (b.reviewedAt ? +new Date(b.reviewedAt) : 0) - (a.reviewedAt ? +new Date(a.reviewedAt) : 0)
        );

    // Sécurise la page courante si la liste a rétréci
    this.tpGoTo(this.tpPage);
    this.hpGoTo(this.hpPage);
  }

  load() {
    this.loading = true;
    this.service.getVendorRequests().subscribe({
      next: (data) => { this.requests = data ?? []; this.refreshViews(); this.loading = false; },
      error: () => { this.snackBar.open('Erreur de chargement', 'Fermer', { duration: 3000 }); this.loading = false; }
    });
  }

  markUnderReview(req: VendorRequestAdminDTO) {
    this.service.setStatus(req.id, 'UNDER_REVIEW').subscribe({
      next: () => { this.snackBar.open('Passée en UNDER_REVIEW', 'Fermer', { duration: 2500 });
        this.updateRowStatus(req.id, 'UNDER_REVIEW'); },
      error: () => this.snackBar.open('Échec mise à jour', 'Fermer', { duration: 3000 })
    });
  }

  approve(req: VendorRequestAdminDTO) {
    this.service.setStatus(req.id, 'APPROVED').subscribe({
      next: () => { this.snackBar.open('Demande approuvée.', 'Fermer', { duration: 3000 });
        this.updateRowStatus(req.id, 'APPROVED'); },
      error: () => this.snackBar.open('Échec approbation', 'Fermer', { duration: 3000 })
    });
  }

  reject(req: VendorRequestAdminDTO) {
    const note = prompt('Motif de rejet (obligatoire) :');
    if (!note || !note.trim()) return;
    this.service.setStatus(req.id, 'REJECTED', note.trim()).subscribe({
      next: () => { this.snackBar.open('Demande rejetée', 'Fermer', { duration: 2500 });
        this.updateRowStatus(req.id, 'REJECTED', note.trim()); },
      error: () => this.snackBar.open('Échec rejet', 'Fermer', { duration: 3000 })
    });
  }

  viewDocs(req: VendorRequestAdminDTO): void {
    const k = req.kyc || {};
    const docs = [
      { label: 'CIN Recto', url: k.cinRectoUrl },
      { label: 'CIN Verso', url: k.cinVersoUrl },
      { label: 'Patente',   url: k.patenteUrl  },
      { label: 'RC',        url: k.rcUrl       },
      { label: 'ICE',       url: k.iceDocUrl   },
      { label: 'Autre',     url: k.autreDocUrl }
    ].filter(d => !!d.url);

    if (!docs.length) { this.snackBar.open('Aucun document KYC disponible', 'Fermer', { duration: 2500 }); return; }

    this.dialog.open(KycDocsDialogComponent, { width: '900px', data: { docs } });
  }

  private updateRowStatus(id: number, status: VendorStatus, adminNote?: string) {
    const nowIso = new Date().toISOString();
    this.requests = this.requests.map(r =>
        r.id === id
            ? { ...r, status, adminNote: adminNote ?? r.adminNote,
              reviewedAt: (status==='APPROVED'||status==='REJECTED') ? nowIso : r.reviewedAt }
            : r
    );
    this.refreshViews();
  }

}
