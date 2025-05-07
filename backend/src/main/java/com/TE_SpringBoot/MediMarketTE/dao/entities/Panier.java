package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name ="panier")
@AllArgsConstructor @NoArgsConstructor @Getter @Setter @ToString @Builder
public class Panier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "userID")
    private User user;

//    @OneToMany(mappedBy = "panier")
//    private List<LignePanier> items;

}




