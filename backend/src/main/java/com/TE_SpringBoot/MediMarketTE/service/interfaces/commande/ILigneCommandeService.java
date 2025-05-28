package com.TE_SpringBoot.MediMarketTE.service.interfaces.commande;

import com.TE_SpringBoot.MediMarketTE.dao.entities.LigneCommande;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;

public interface ILigneCommandeService {

    Response1 saveLigneCommande(String produitName, Long commandeId, LigneCommande ligneCommande);

    Response1 getLigneCommandeById(Long ligneComId);

    Response1 deleteLigneCommande(Long ligneComId);


}
