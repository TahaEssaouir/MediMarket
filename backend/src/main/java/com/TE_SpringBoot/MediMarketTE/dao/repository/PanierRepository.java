package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Panier;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PanierRepository extends JpaRepository<Panier,Long> {

    Panier findByUserId(Long userId);
}
