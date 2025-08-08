package com.TE_SpringBoot.MediMarketTE.dto;

import com.TE_SpringBoot.MediMarketTE.dto.user.UserProduitDTO;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ProduitDTO {

    private Long id;
    private String name;
    private String description;
    private BigDecimal prix;
    private Integer quantite;
    @JsonIgnore
    private byte[] iconData;
    @JsonIgnore
    private String iconPath;

    private String icon;

    private UserProduitDTO userProduit;
    private CategorieDTO categorie;
    // private UserDTO user;

    //stock
    private boolean stockEpuise;


}