//package com.TE_SpringBoot.MediMarketTE.dao.entities;

//import jakarta.persistence.*;
//import lombok.*;

//import java.util.Date;

//@Entity
//@Table(name ="reclamations")
//@AllArgsConstructor @NoArgsConstructor @ToString @Getter @Setter @Builder
//public class Reclamation {

//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;

//    private String sujet;
//    private String message;
//    private Date dateReclamation;
//    private String statutReclamation;

//    @ManyToOne
//    @JoinColumn(name = "userID")
//    private User user;

//}