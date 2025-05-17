package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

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

    @OneToMany(mappedBy = "panier", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    private List<LignePanier> items= new ArrayList<>();

    private LocalDateTime dateCreation = LocalDateTime.now();
}




