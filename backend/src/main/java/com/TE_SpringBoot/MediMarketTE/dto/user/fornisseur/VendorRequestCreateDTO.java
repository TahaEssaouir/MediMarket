package com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur;

import com.TE_SpringBoot.MediMarketTE.enums.VendorType;
import lombok.Data;


@Data
public class VendorRequestCreateDTO {
    private VendorType vendorType;      // ENTREPRISE ou PARTICULIER

    // Champs entreprise (requis si ENTREPRISE)
    private String companyName;
    private String companyAddress;
    private String website;
    private String ice;
    private String rc;

}
