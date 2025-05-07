//package com.TE_SpringBoot.MediMarketTE.dao.entities;
//
//import jakarta.persistence.*;
//import lombok.*;
//
//import java.time.LocalDateTime;
//
//@Entity
//@AllArgsConstructor
//@NoArgsConstructor
//@Getter
//@Setter
//@ToString
//@Builder
//public class Avis {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    @ManyToOne(fetch = FetchType.EAGER)
//    @JoinColumn(name = "userId")  // Référence l'id de l'user
//    private User user;
//
//    @ManyToOne(fetch = FetchType.LAZY)
//    @JoinColumn(name = "produitID")
//    private Produit produit;
//
//    private Integer note;  // 1 à 5
//
//    @Column(length = 2000)
//    private String commentaire;
//    private LocalDateTime date;
//}
