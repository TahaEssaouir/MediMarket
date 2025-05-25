package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Categorie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


public interface CategorieRepository extends JpaRepository<Categorie, Long> {

    boolean existsByNomCategorie(String nomCategorie);

    @Query("SELECT c FROM Categorie c WHERE c.nomCategorie = :nomCategorie")
    Categorie findByNomCategorie(String nomCategorie);

}
