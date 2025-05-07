package com.TE_SpringBoot.MediMarketTE.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class LigneCommandeDTO {

    private Long id;
    private ProduitDTO produit;
    private CommandeDTO commande;
    private Integer  quantite;
}
