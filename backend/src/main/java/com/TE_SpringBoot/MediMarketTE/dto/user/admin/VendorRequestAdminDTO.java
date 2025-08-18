package com.TE_SpringBoot.MediMarketTE.dto.user.admin;

import com.TE_SpringBoot.MediMarketTE.enums.VendorStatus;
import com.TE_SpringBoot.MediMarketTE.enums.VendorType;
import lombok.Builder;
import lombok.Data;

@Data @Builder
public class VendorRequestAdminDTO {
    private Long id;
    private String createdAt;
    private String reviewedAt;
    private Long reviewedByAdminId;

    private Long userId;
    private String fullName;
    private String email;
    private String phone;

    private VendorType vendorType;
    private String companyName;
    private String companyAddress;
    private String website;
    private String ice;
    private String rc;

    private VendorStatus status;
    private String adminNote;

    private VendorKycDTO kyc;
}