package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.LigneCommande;
import com.TE_SpringBoot.MediMarketTE.dto.LigneCommandeDTO;

public interface ILigneCommandeService {

    LigneCommande saveLigneCommande(Long produitId,Long commandeId, LigneCommandeDTO ligneCommandeDTO);

//    Response getLigneCommandeById(Long ligneComId);
//
//    Response deleteLigneCommande(Long ligneComId);
}
