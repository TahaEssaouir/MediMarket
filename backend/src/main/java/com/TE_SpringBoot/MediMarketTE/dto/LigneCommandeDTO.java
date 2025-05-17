package com.TE_SpringBoot.MediMarketTE.dto;

import com.TE_SpringBoot.MediMarketTE.dto.Commandes.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserProduitDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class LigneCommandeDTO {

    private Long id;
    private UserProduitDTO userProduitDTO;
    private CommandeDTO commandeDTO;
    private Integer  quantite;
}
