package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.LigneCommande;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LigneCommandeRepo extends JpaRepository<LigneCommande, Integer> {

   // Optional<LigneCommande> getLigneCommandeById(Long ligneComId);
}
