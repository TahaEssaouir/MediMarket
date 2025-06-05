package com.TE_SpringBoot.MediMarketTE.dto.Response;

import com.TE_SpringBoot.MediMarketTE.dto.AvisDTO;
import com.TE_SpringBoot.MediMarketTE.dto.CategorieDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Commandes.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Commandes.UserCommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.LigneCommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.RegisterUserDto;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserGetDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserProduitDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;
import java.util.List;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Response1 {

    private String message;
    private Object data;
    private String token;
    private String role;
    private Date expirationDate;

    private RegisterUserDto registerUserDto;
    private UserProduitDTO userProduitDto;
    private UserGetDTO userGetDTO;
    private UserCommandeDTO userCommandeDTO;
    //private Long panierId; // ✅ Ajoute ceci


    private UserDTO user;
    private CategorieDTO categorie;
    private ProduitDTO produit;
    private CommandeDTO commande;
    private LigneCommandeDTO ligneCommande;
    private AvisDTO avis;

    private List<UserDTO> userList;
    private List<UserGetDTO> userGetList;
    private List<CategorieDTO> categorieList;
    private List<ProduitDTO> produitList;
    private List<CommandeDTO> commandeList;
    private List<LigneCommandeDTO> ligneCommandeList;
}
