package com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VendorStatusView {
    // "NONE" si aucune demande, sinon "PENDING" | "UNDER_REVIEW" | "APPROVED" | "REJECTED"
    private String status;
}