package com.TE_SpringBoot.MediMarketTE.dto.Response;

import com.TE_SpringBoot.MediMarketTE.dto.CategorieDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Commandes.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.LigneCommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
//import com.TE_SpringBoot.MediMarketTE.enums.Role;
import com.TE_SpringBoot.MediMarketTE.dto.auth.RegisterUserDto;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserProduitDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Response {

    private int statusCode;
    private String message;

    private String token;
    private String role;
   // private String expirationDate;

    private RegisterUserDto registerUserDto;
    private UserProduitDTO userProduitDto;
    private UserDTO user;
    private CategorieDTO categorie;
    private ProduitDTO produit;
    private CommandeDTO commande;
    private LigneCommandeDTO ligneCommande;
    private List<UserDTO> userList;
    private List<CategorieDTO> categorieList;
    private List<ProduitDTO> produitList;
    private List<CommandeDTO> commandeList;
    private List<LigneCommandeDTO> ligneCommandeList;
}
