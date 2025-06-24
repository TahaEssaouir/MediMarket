package com.TE_SpringBoot.MediMarketTE.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class LigneCommandeDTO {

    private Long productId;
    private String productName;
    private int quantity;
    private BigDecimal price;
    // private UserProduitDTO userProduitDTO;
    // private CommandeDTO commandeDTO;

}
