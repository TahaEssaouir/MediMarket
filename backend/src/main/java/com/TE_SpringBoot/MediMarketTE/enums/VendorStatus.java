package com.TE_SpringBoot.MediMarketTE.enums;

public enum VendorStatus {
    PENDING,        // envoyé par le client, en attente d'examen
    UNDER_REVIEW,   // l'admin a commencé la vérification
    APPROVED,       // validé -> rôle FOURNISSEUR
    REJECTED        // refusé avec motif
}
