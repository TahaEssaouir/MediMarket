package com.TE_SpringBoot.MediMarketTE.dto;

import com.TE_SpringBoot.MediMarketTE.dao.entities.LigneCommande;
import com.TE_SpringBoot.MediMarketTE.dto.auth.UserDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CommandeDTO {

    private Long id;
    private String nomCommande;
    private LocalDateTime dateCommande;
    private String Statut;
    private String adresseLivraison;
    private Double montantTotal;
    private UserDTO user;
//    private List<LigneCommande> ligneCommandes=new ArrayList<>();
}
