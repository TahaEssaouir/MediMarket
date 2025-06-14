package com.TE_SpringBoot.MediMarketTE.dao.repository;


import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface ProduitRepository extends JpaRepository<Produit, Long> {

     //Récupérer les produits par user
  //  List<Produit> findByUserId(Long userId);

    @Query("SELECT p FROM Produit p WHERE p.name = :name")
    Optional<Produit> findFirstByName(String name);

    List<Produit> findByNameContainingIgnoreCase(String name);

//    @Query("SELECT p, SUM(lc.quantite) as totalVendu FROM LigneCommande lc JOIN lc.produit p GROUP BY p ORDER BY totalVendu DESC")
//    List<Object[]> findProduitsByTotalVendu();


}
