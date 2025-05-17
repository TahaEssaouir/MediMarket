package com.TE_SpringBoot.MediMarketTE.dto.Commandes;

import com.TE_SpringBoot.MediMarketTE.dto.user.UserDTO;
import com.TE_SpringBoot.MediMarketTE.enums.StatutCommande;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CommandeDTO {

    private Long id;
    private String nomCommande;
    private LocalDateTime dateCommande;
    private StatutCommande Statut;
    private String adresseLivraison;
    private Double montantTotal;
    private UserDTO user;
//    private List<LigneCommande> ligneCommandes=new ArrayList<>();
}
