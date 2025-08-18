export type VendorStatus = 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
export type VendorType   = 'ENTREPRISE' | 'PARTICULIER';

export interface VendorKycDTO {
    cinRectoUrl?: string | null;
    cinVersoUrl?: string | null;
    patenteUrl?: string | null;
    rcUrl?: string | null;
    iceDocUrl?: string | null;
    autreDocUrl?: string | null;
}

export interface VendorRequestAdminDTO {
    id: number;
    createdAt: string;
    reviewedAt?: string | null;
    reviewedByAdminId?: number | null;

    userId: number;
    fullName: string;
    email: string;
    phone: string;

    vendorType: VendorType;
    companyName?: string | null;
    companyAddress?: string | null;
    website?: string | null;
    ice?: string | null;
    rc?: string | null;

    status: VendorStatus;
    adminNote?: string | null;

    kyc?: VendorKycDTO | null;
}
