package com.TE_SpringBoot.MediMarketTE.dao.repository;


import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;


public interface ProduitRepository extends JpaRepository<Produit, Long> {


     //Récupérer les produits par user
    List<Produit> findByUserId(Long userId);

    Optional<Produit> findByName(String name);


    // Récupérer les produits par catégorie
    List<Produit> findBycategorieId(Long categorieId);
}
