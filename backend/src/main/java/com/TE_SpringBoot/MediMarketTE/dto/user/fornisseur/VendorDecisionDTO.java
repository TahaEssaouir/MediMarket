package com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur;


import com.TE_SpringBoot.MediMarketTE.enums.VendorStatus;
import lombok.Data;

@Data
public class VendorDecisionDTO {
    private VendorStatus status; // UNDER_REVIEW, APPROVED, REJECTED
    private String adminNote;    // motif ou remarques
}
