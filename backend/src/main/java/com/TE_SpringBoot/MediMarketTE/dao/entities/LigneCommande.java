package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.*;
import lombok.*;

//Représente une ligne dans une commande.Elle permet de détailler quel produit a été commandé,en quelle quantité
@Entity
@Table(name ="ligneCommande")
@AllArgsConstructor @NoArgsConstructor @Getter @Setter @ToString @Builder
public class LigneCommande {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "produitId")
    private Produit produit;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "commandeId")
    private Commande commande;

    private Integer  quantite;

}