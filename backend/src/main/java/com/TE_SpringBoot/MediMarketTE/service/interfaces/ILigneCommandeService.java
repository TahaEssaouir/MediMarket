package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.LigneCommande;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;

public interface ILigneCommandeService {

    Response saveLigneCommande(Long produitId,Long commandeId, LigneCommande ligneCommandeRequest);

    Response getLigneCommandeById(Long ligneComId);

    Response deleteLigneCommande(Long ligneComId);
}
