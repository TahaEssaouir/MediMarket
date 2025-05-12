package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;

public interface ICommandeService {


    Response1 saveCommande(Long userId, Commande commande);

   // Response1 findByNomCommande(String nomCommande);

    Response1 deleteCommande(Long commandeId);

    Response1 getAllCommandes();

}
