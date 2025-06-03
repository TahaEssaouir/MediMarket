package com.TE_SpringBoot.MediMarketTE.dto.Panier;

import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class LignePanierDTO {

    private Long id;
    private ProduitDTO produitDTO;
    private PanierDTO panierDTO;
    private int quantity;
}
