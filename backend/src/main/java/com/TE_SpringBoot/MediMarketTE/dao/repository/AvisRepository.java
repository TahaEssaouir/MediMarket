package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Avis;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AvisRepository extends JpaRepository<Avis, Long> {

    List<Avis> findByProduitId(Long produitId);
}
