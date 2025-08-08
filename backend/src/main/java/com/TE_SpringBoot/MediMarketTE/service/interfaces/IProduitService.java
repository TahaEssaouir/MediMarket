package com.TE_SpringBoot.MediMarketTE.service.interfaces;


import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.List;

public interface IProduitService {

    Response1 saveProduit(Long categorieId, Long userId, String name, String description, Integer quantite, BigDecimal prix, MultipartFile icon) throws IOException;

    Response1 getProduitById(String produitId);

    Response1 getProductById2(String produitId);

    Produit getProductById1(Long produitId);

    ProduitDTO convertToDto(Produit product);

    //Response1 updateProduit(Long produitId, Long userId, String name, String description, Integer quantite, BigDecimal prix, MultipartFile icon) throws IOException;

    Response1 updateProduitWithImage(Long produitId, String name, String description,
                                     BigDecimal prix, Integer quantite, MultipartFile icon,
                                     Long categorieId) throws IOException;

    Response1 findByName(String name);

    Response1 getAllProduits();

    Response1 deleteProduit(Long produitId);

   // List<ProduitDTO> getBestSellingProduits();


}


