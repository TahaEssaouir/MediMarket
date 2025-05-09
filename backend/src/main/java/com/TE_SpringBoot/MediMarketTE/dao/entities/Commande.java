package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table(name ="commandes")
@AllArgsConstructor @NoArgsConstructor @ToString @Getter @Setter @Builder
public class Commande {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nomCommande; //En peut Enlever
    private LocalDateTime dateCommande;
    private String statut; //EN ATTENTE, PAYÉ, EXPÉDIÉ, LIVRÉ, ANNULÉE
    private String adresseLivraison;
    private Double montantTotal;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "userId")  // Référence l'id de l'user
    private User user;

//    @OneToMany(mappedBy = "commande", fetch = FetchType.LAZY,cascade = CascadeType.ALL)
//    private List<LigneCommande> ligneCommandes=new ArrayList<>();

}
