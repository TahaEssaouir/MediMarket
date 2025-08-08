package com.TE_SpringBoot.MediMarketTE.dao.entities;

import com.TE_SpringBoot.MediMarketTE.enums.StatutCommande;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name ="commandes")
@AllArgsConstructor @NoArgsConstructor @ToString @Getter @Setter @Builder
public class Commande {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate orderDate;
    private BigDecimal totalAmount;
    @Enumerated(EnumType.STRING)
    private StatutCommande statut; //EN ATTENTE, PAYÉ, EXPÉDIÉ, LIVRÉ, ANNULÉE
    private String adresseLivraison;
    private Double fraisLivraison;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "userId")  // Référence l'id de l'user
    private User user;

    @OneToMany(mappedBy = "commande", orphanRemoval = true, cascade = CascadeType.ALL)
    private Set<LigneCommande> ligneCommandes= new HashSet<>();

}
