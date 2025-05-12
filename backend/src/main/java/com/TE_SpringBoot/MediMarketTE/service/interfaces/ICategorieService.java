package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;

public interface ICategorieService {

    Response1 addNewCategorie(String nonCategorie, String description);

    Response1 getAllCategories();

    Response1 deleteCategorie(Long categorieId);

    Response1 updateCategorie(Long categorieId, String nonCategorie, String description);

    Response1 getCategorieProduitsByNom(String nonCategorie);

    //Response getByNom(String nonCategorie);

}
