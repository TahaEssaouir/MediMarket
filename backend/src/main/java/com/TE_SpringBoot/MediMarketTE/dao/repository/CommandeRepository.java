package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface CommandeRepository extends JpaRepository<Commande, Long> {

      //Récupérer les produits par user
      List<Commande> findByUserId(Long userId);
        //  Optional<Commande> findByNomCommande(String nomCommande);

      // Method to get orders placed today
      List<Commande> findByOrderDate(LocalDate orderDate);



}
