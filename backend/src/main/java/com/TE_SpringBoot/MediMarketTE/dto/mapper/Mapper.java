package com.TE_SpringBoot.MediMarketTE.dto.mapper;

import com.TE_SpringBoot.MediMarketTE.dao.entities.*;
import com.TE_SpringBoot.MediMarketTE.dto.AvisDTO;
import com.TE_SpringBoot.MediMarketTE.dto.CategorieDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Commandes.UserCommandeDTO;
//import com.TE_SpringBoot.MediMarketTE.dto.Panier.CartResponseDTO;
//import com.TE_SpringBoot.MediMarketTE.dto.Panier.CartResponseDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Panier.LignePanierDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Panier.PanierDTO;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.RegisterUserDto;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserGetDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserProduitDTO;

import java.util.List;
import java.util.stream.Collectors;

public class Mapper {

    public static UserDTO mapUserToUserDTO(User user) {
        UserDTO userDTO = new UserDTO();

        userDTO.setId(user.getId());
        userDTO.setFullName(user.getFullName());
        userDTO.setEmail(user.getEmail());
        userDTO.setPhone(user.getPhone());
        userDTO.setRole(user.getRole());
        return userDTO;
    }

    public static RegisterUserDto mapRegisterUserDtoToRegisterUserDto(User user) {
        RegisterUserDto registerUserDto = new RegisterUserDto();

        registerUserDto.setId(user.getId());
        registerUserDto.setFullName(user.getFullName());
        registerUserDto.setEmail(user.getEmail());
        registerUserDto.setPhone(user.getPhone());
        registerUserDto.setRole(user.getRole());
        return registerUserDto;
    }

    public static UserGetDTO mapUserGetToUserGetDTO(User user) {
        UserGetDTO userGetDTO = new UserGetDTO();

        userGetDTO.setId(user.getId());
        userGetDTO.setFullName(user.getFullName());
        userGetDTO.setEmail(user.getEmail());
        userGetDTO.setPhone(user.getPhone());
        userGetDTO.setRole(user.getRole().name()); // ✅ Ajouté

        //userGetDTO.setPanierId(user.getPanier() != null ? user.getPanier().getId() : null);

        return userGetDTO;
    }

    public static UserProduitDTO mapUserProduitToUserProduitDTO(User user) {
        UserProduitDTO userProduitDTO = new UserProduitDTO();

       // userProduitDTO.setId(user.getId());
        userProduitDTO.setFullName(user.getFullName());
        userProduitDTO.setEmail(user.getEmail());
        userProduitDTO.setPhone(user.getPhone());
        //userProduitDTO.setRole(user.getRole());
        return userProduitDTO;
    }

    public static CategorieDTO mapCategorieToCategorieDTO(Categorie categorie) {
        CategorieDTO categorieDTO = new CategorieDTO();

        categorieDTO.setId(categorie.getId());
        categorieDTO.setNomCategorie(categorie.getNomCategorie());
     //   categorieDTO.setDescription(categorie.getDescription());
        return categorieDTO;
    }

    public static ProduitDTO mapProduitToProduitDTO(Produit produit) {
        ProduitDTO produitDTO = new ProduitDTO();

        produitDTO.setId(produit.getId());
        produitDTO.setName(produit.getName());
        produitDTO.setDescription(produit.getDescription());
        produitDTO.setPrix(produit.getPrix());
        produitDTO.setQuantite(produit.getQuantite());
        produitDTO.setIconData(produit.getIconData());
        produitDTO.setIconPath(produit.getIconPath());
        produitDTO.setIcon(produit.getIcon());
        // ✅ Cette ligne est nécessaire pour transmettre le champ au frontend
        produitDTO.setStockEpuise(produit.getQuantite() == null || produit.getQuantite() <= 0);
        return produitDTO;
    }


//    public static CommandeDTO mapCommandeToCommandeDTO(Commande commande) {
//        CommandeDTO commandeDTO = new CommandeDTO();
//
//        commandeDTO.setId(commande.getId());
//        commandeDTO.setNomCommande(commande.get());
//        commandeDTO.setDateCommande(commande.getDateCommande());
//        commandeDTO.setStatut(commande.getStatut());
//        commandeDTO.setAdresseLivraison(commande.getAdresseLivraison());
//        commandeDTO.setMontantTotal(commande.getMontantTotal());
//        return commandeDTO;
//    }
//
//    public static LigneCommandeDTO mapLigneCommandeToLigneCommandeDTO(LigneCommande ligneCommande) {
//        LigneCommandeDTO ligneCommandeDTO = new LigneCommandeDTO();
//
//        ligneCommandeDTO.setId(ligneCommande.getId());
//        ligneCommandeDTO.setQuantite(ligneCommande.getQuantite());
//        return ligneCommandeDTO;
//    }

    public static PanierDTO mapPanierWithItemsToPanierDTO(Panier panier) {
        PanierDTO dto = new PanierDTO();
        dto.setId(panier.getId());
        dto.setUserGetDTO(mapUserGetToUserGetDTO(panier.getUser()));

        List<LignePanierDTO> items = panier.getItems().stream().map(item -> {
            LignePanierDTO ligneDTO = new LignePanierDTO();
            ligneDTO.setId(item.getId());
            ligneDTO.setQuantity(item.getQuantity());

            ProduitDTO produitDTO = mapProduitToProduitDTOPlusCategorie(item.getProduit());
            ligneDTO.setProduitDTO(produitDTO);

            return ligneDTO;
        }).collect(Collectors.toList());

        dto.setLignePaniers(items);
        return dto;
    }

    public static AvisDTO mapAvisToAvisDTO(Avis avis) {
        AvisDTO avisDTO = new AvisDTO();

        avisDTO.setId(avis.getId());
        avisDTO.setNote(avis.getNote());
        avisDTO.setCommentaire(avis.getCommentaire());
        avisDTO.setDate(avis.getDate());
        return avisDTO;
    }


    public static PanierDTO mapPanierToPanierDTO(Panier panier) {
        PanierDTO panierDTO = new PanierDTO();

        panierDTO.setId(panier.getId());
        return panierDTO;
    }

    //Get Categorie-by-produits-----------------------
    public static CategorieDTO mapCategorieToCategorieDTOPlusProduits(Categorie categorie) {
        CategorieDTO categorieDTO = mapCategorieToCategorieDTO(categorie);

        if (categorie.getProduits() != null) {
            categorieDTO.setProduits(categorie.getProduits().stream().map(Mapper::mapProduitToProduitDTO).collect(Collectors.toList()));
        }
        return categorieDTO;
    }

    //Get produits-by-Categorie-----------------------
    public static ProduitDTO mapProduitToProduitDTOPlusCategorie(Produit produit) {
        ProduitDTO produitDTO = mapProduitToProduitDTO(produit);

        produitDTO.setId(produit.getId());
        produitDTO.setName(produit.getName());
        produitDTO.setDescription(produit.getDescription());
        produitDTO.setPrix(produit.getPrix());
        produitDTO.setIcon(produit.getIcon());
        produitDTO.setCategorie(Mapper.mapCategorieToCategorieDTO(produit.getCategorie()));


        return produitDTO;
    }

    //Get User-by-Commandes-------------------------
    public static UserCommandeDTO mapUserCommandeToUserCommandeDTO(User user) {
        UserCommandeDTO userDTO = new UserCommandeDTO();

        userDTO.setId(user.getId());
        userDTO.setFullName(user.getFullName());
        userDTO.setEmail(user.getEmail());
        userDTO.setPhone(user.getPhone());
        return userDTO;
    }

//    public static UserCommandeDTO mapUserToUserDTOPlusCommandes(User user) {
//        UserCommandeDTO userDTO = new UserCommandeDTO();
//
//        userDTO.setId(user.getId());
//        userDTO.setFullName(user.getUsername());
//        userDTO.setEmail(user.getEmail());
//        userDTO.setPhone(user.getPhone());
//
//        if (user.getCommandes() != null) {
//            userDTO.setCommande(user.getCommandes().stream().map(Mapper::mapCommandeToCommandeDTO).collect(Collectors.toList()));
//        }
//        return userDTO;
//    }

    //-------------get-user-Produits and Catégorie-----------------------------------
    public static UserProduitDTO mapUserToUserDTOPlusUserProduitsAndCategorie(User user) {
        UserProduitDTO userProduitDTO = new UserProduitDTO();

      //  userProduitDTO.setId(user.getId());
        userProduitDTO.setFullName(user.getFullName());
        userProduitDTO.setEmail(user.getEmail());
        userProduitDTO.setPhone(user.getPhone());
       // userProduitDTO.setRole(user.getRole());

        if (!user.getProduits().isEmpty()){
            userProduitDTO.setProduits(user.getProduits().stream().map(produit -> mapProduitToProduitDTOPlusCategories(produit,false)).collect(Collectors.toList()));
        }
        return userProduitDTO;
    }

    public static ProduitDTO mapProduitToProduitDTOPlusCategories(Produit produit, boolean mapUser){
        ProduitDTO produitDTO = new ProduitDTO();

        produitDTO.setId(produit.getId());
        produitDTO.setName(produit.getName());
        produitDTO.setDescription(produit.getDescription());
        produitDTO.setPrix(produit.getPrix());
        produitDTO.setQuantite(produit.getQuantite());
        produitDTO.setIconData(produit.getIconData());
        produitDTO.setIconPath(produit.getIconPath());
        produitDTO.setIcon(produit.getIcon());
        if (mapUser){
            produitDTO.setUserProduit(Mapper.mapUserProduitToUserProduitDTO(produit.getUser()));
        }
        if (produit.getCategorie() != null){
            CategorieDTO categorieDTO = new CategorieDTO();

          //  categorieDTO.setId(produit.getCategorie().getId());
            categorieDTO.setNomCategorie(produit.getCategorie().getNomCategorie());
          //  categorieDTO.setDescription(produit.getCategorie().getDescription());
            produitDTO.setCategorie(categorieDTO);
        }
        return produitDTO;
    }
//------------------------------------------------------------------------------------------------------


    //List ou getAll---
    public static List<UserGetDTO> mapUserListToUserListDTO(List<User> userList) {
        return userList.stream().map(Mapper::mapUserGetToUserGetDTO).collect(Collectors.toList());
    }


    public static List<CategorieDTO> mapCategorieListToCategorieListDTO(List<Categorie> categorieList) {
        return categorieList.stream().map(Mapper::mapCategorieToCategorieDTO).collect(Collectors.toList());
    }

    public static List<ProduitDTO> mapProduitListToProduitListDTO(List<Produit> produitList) {
        return produitList.stream().map(Mapper::mapProduitToProduitDTO).collect(Collectors.toList());
    }

//    public static List<CommandeDTO> mapCommandeListToCommandeListDTO(List<Commande> commandeList) {
//        return commandeList.stream().map(Mapper::mapCommandeToCommandeDTO).collect(Collectors.toList());
//    }
//
//    public static List<LigneCommandeDTO> mapLigneCommandeListToLigneCommandeListDTO(List<LigneCommande> ligneCommandesList) {
//        return ligneCommandesList.stream().map(Mapper::mapLigneCommandeToLigneCommandeDTO).collect(Collectors.toList());
//    }
}
