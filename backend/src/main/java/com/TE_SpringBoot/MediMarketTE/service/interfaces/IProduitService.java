package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;

public interface IProduitService {

    Response saveProduit(Long categorieId, Long userId, Produit produitRequest);

    Response findByName(String name);

    Response getAllProduits();

    Response deleteProduit(Long produitId);
}


