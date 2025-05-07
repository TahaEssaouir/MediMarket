package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;

public interface IProduitService {

    Response saveProduit(Long categorieId, Long userId, String name, String description, Integer quantite, BigDecimal prix, MultipartFile icon);

    Response findByName(String name);

    Response getAllProduits();

    Response deleteProduit(Long produitId);
}


