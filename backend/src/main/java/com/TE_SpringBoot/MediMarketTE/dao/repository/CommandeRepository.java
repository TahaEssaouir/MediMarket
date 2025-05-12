package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommandeRepository extends JpaRepository<Commande, Long> {

      //Récupérer les produits par user
         // List<Commande> findByUserId(Long userId);
        //  Optional<Commande> findByNomCommande(String nomCommande);

}
