package com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class VendorRequestDTO {
    private Long id;
    private String createdAt;
    private Long userId;
    private String fullName;
    private String email;
    private String phone;
}
