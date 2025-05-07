package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;

public interface ICommandeService {


    Response saveCommande(Long userId, Commande commandeRequest);

    Response findByNomCommande(String nomCommande);

    Response deleteCommande(Long commandeId);

    Response getAllCommandes();

}
