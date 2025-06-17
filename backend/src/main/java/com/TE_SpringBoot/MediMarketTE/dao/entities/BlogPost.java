package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.*;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@ToString
@Builder
public class BlogPost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String slug;  // Slug pour l'URL
    private String content; // Contenu complet de l'article
    private String excerpt; // Un extrait de l'article (pour afficher dans la liste)
    private String image; // L'URL de l'image de l'article
    private String date; // La date de publication

}
