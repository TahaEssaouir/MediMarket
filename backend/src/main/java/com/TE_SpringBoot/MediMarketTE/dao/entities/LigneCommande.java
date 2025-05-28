package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name ="ligneCommande")// Utilisation de backticks pour éviter le conflit avec le mot réservé ORDER (qui est normalement utilisé pour ORDER BY dans SQL).
@AllArgsConstructor @NoArgsConstructor @Getter @Setter @ToString @Builder
public class LigneCommande {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Integer  quantite;
    private BigDecimal price;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "commandeId")
    private Commande commande;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "produitName")
    private Produit produit;


    public LigneCommande(Commande commande, Produit produit, Integer quantite, BigDecimal price) {
        this.commande = commande;
        this.produit = produit;
        this.quantite = quantite;
        this.price = price;
    }
}