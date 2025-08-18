package com.TE_SpringBoot.MediMarketTE.dto.user.admin;


import lombok.Builder;
import lombok.Data;

@Data @Builder
public class VendorKycDTO {
    private String cinRectoUrl;
    private String cinVersoUrl;
    private String patenteUrl;
    private String rcUrl;
    private String iceDocUrl;
    private String autreDocUrl;
}