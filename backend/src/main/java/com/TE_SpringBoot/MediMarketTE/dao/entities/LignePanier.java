package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@AllArgsConstructor @NoArgsConstructor @Getter @Setter @ToString @Builder
@Table(name ="lignePanier")
//Représente un produit dans un panier, avec la quantité souhaitée par l'utilisateur.
public class LignePanier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name ="produitId")
    private Produit produit;

//    @ManyToOne
//    public Panier panier;

    // Quantité de ce produit dans le panier
    private int quantity;
}
