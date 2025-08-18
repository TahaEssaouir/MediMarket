package com.TE_SpringBoot.MediMarketTE.dao.entities;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VendorKyc {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // URLs ou paths de stockage (S3, disque, …)
    private String cinRectoUrl;
    private String cinVersoUrl;
    private String patenteUrl;
    private String rcUrl;
    private String iceDocUrl; // si distinct du RC
    private String ribUrl;
    private String autreDocUrl;
}