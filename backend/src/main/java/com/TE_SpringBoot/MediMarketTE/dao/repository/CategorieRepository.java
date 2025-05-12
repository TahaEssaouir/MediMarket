package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Categorie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


public interface CategorieRepository extends JpaRepository<Categorie, Long> {

    boolean existsByNonCategorie(String nonCategorie);

    @Query("SELECT c FROM Categorie c WHERE c.nonCategorie = :nonCategorie")
    Categorie findByNonCategorie(String nonCategorie);

}
