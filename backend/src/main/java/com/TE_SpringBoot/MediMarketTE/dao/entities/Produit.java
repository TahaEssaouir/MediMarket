package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name ="produits")
@AllArgsConstructor @NoArgsConstructor @ToString @Getter @Setter @Builder
public class Produit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(length = 2000)
    private String description;

    @Column(nullable = false)
    private BigDecimal prix;

    private Integer  quantite;

    @Lob
    @Column(length = 100000)
    private String image;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "userId")  // Référence l'id de l'user
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name ="categorieId")
    private Categorie categorie;

}
