package com.TE_SpringBoot.MediMarketTE.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

import java.util.List;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CategorieDTO {

    private Long id;
    private String nomCategorie;
  //  private String description ;
    private List<ProduitDTO> produits;
}
