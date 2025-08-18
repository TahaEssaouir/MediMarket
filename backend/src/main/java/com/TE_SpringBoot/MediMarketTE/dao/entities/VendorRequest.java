package com.TE_SpringBoot.MediMarketTE.dao.entities;

import com.TE_SpringBoot.MediMarketTE.enums.VendorStatus;
import com.TE_SpringBoot.MediMarketTE.enums.VendorType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter @Setter @AllArgsConstructor @NoArgsConstructor @Builder
public class VendorRequest {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false/*, unique = true*/) // enlève unique si tu veux l’historique
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VendorType vendorType;   // ENTREPRISE / PARTICULIER

    // Infos entreprise (facultatives si PARTICULIER)
    @Column(nullable = true, length = 128)
    private String companyName;

    @Column(length = 255)
    private String companyAddress;

    @Column(length = 512)
    private String website;

    @Column(length = 64)
    private String ice;   // Identifiant Commun de l’Entreprise (MA)

    @Column(length = 64)
    private String rc;    // Registre Commerce

//    @Column(length = 64)
//    private String rib;

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "kyc_id")
    private VendorKyc kyc;  // pièces jointes

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VendorStatus status = VendorStatus.PENDING;

    @Column(length = 512)
    private String adminNote;        // ex. remarques, motif de rejet

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime reviewedAt;
    private Long reviewedByAdminId;

    @PrePersist
    public void onCreate() {
        if (createdAt == null) createdAt = LocalDateTime.now();
    }
}

