package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CommandeRepository extends JpaRepository<Commande, Long> {

    //Récupérer les produits par user
    List<Commande> findByUserId(Long userId);

    Optional<Commande> findByNomCommande(String nomCommande);
}
