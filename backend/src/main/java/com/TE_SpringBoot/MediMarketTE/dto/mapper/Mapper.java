package com.TE_SpringBoot.MediMarketTE.dto.mapper;

import com.TE_SpringBoot.MediMarketTE.dao.entities.*;
import com.TE_SpringBoot.MediMarketTE.dto.CategorieDTO;
import com.TE_SpringBoot.MediMarketTE.dto.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.LigneCommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.UserDTO;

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

    public static CategorieDTO mapCategorieToCategorieDTO(Categorie categorie) {
        CategorieDTO categorieDTO = new CategorieDTO();

        categorieDTO.setId(categorie.getId());
        categorieDTO.setNonCategorie(categorie.getNonCategorie());
        categorieDTO.setDescription(categorie.getDescription());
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
        return produitDTO;
    }


    public static CommandeDTO mapCommandeToCommandeDTO(Commande commande) {
        CommandeDTO commandeDTO = new CommandeDTO();

        commandeDTO.setId(commande.getId());
        commandeDTO.setNomCommande(commande.getNomCommande());
        commandeDTO.setDateCommande(commande.getDateCommande());
        commandeDTO.setStatut(commande.getStatut());
        commandeDTO.setAdresseLivraison(commande.getAdresseLivraison());
        commandeDTO.setMontantTotal(commande.getMontantTotal());
        return commandeDTO;
    }

    public static LigneCommandeDTO mapLigneCommandeToLigneCommandeDTO(LigneCommande ligneCommande) {
        LigneCommandeDTO ligneCommandeDTO = new LigneCommandeDTO();

        ligneCommandeDTO.setId(ligneCommande.getId());
        ligneCommandeDTO.setQuantite(ligneCommande.getQuantite());
        return ligneCommandeDTO;
    }


    //Get Categorie-by-produits-----------------------
    public static CategorieDTO mapCategorieToCategorieDTOPlusProduits(Categorie categorie) {
        CategorieDTO categorieDTO = mapCategorieToCategorieDTO(categorie);

        if (categorie.getProduits() != null) {
            categorieDTO.setProduits(categorie.getProduits().stream().map(Mapper::mapProduitToProduitDTO).collect(Collectors.toList()));
        }
        return categorieDTO;
    }

    //Get User-by-Commandes-------------------------
    public static UserDTO mapUserToUserDTOPlusCommandes(User user) {
        UserDTO userDTO = new UserDTO();

        userDTO.setId(user.getId());
        userDTO.setFullName(user.getUsername());
        userDTO.setEmail(user.getEmail());
        userDTO.setPhone(user.getPhone());
        userDTO.setRole(user.getRole());

        if (user.getCommandes() != null) {
            userDTO.setCommande(user.getCommandes().stream().map(Mapper::mapCommandeToCommandeDTO).collect(Collectors.toList()));
        }
        return userDTO;
    }

    //-------------get-user-Produits and Catégorie-----------------------------------
    public static UserDTO mapUserToUserDTOPlusUserProduitsAndCategorie(User user) {
        UserDTO userDTO = new UserDTO();

        userDTO.setId(user.getId());
        userDTO.setFullName(user.getUsername());
        userDTO.setEmail(user.getEmail());
        userDTO.setPhone(user.getPhone());
        userDTO.setRole(user.getRole());

        if (!user.getProduits().isEmpty()){
            userDTO.setProduits(user.getProduits().stream().map(produit -> mapProduitToProduitDTOPlusCategories(produit,false)).collect(Collectors.toList()));
        }
        return userDTO;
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
            produitDTO.setUser(Mapper.mapUserToUserDTO(produit.getUser()));
        }
        if (produit.getCategorie() != null){
            CategorieDTO categorieDTO = new CategorieDTO();

            categorieDTO.setId(produit.getCategorie().getId());
            categorieDTO.setNonCategorie(produit.getCategorie().getNonCategorie());
            categorieDTO.setDescription(produit.getCategorie().getDescription());
            produitDTO.setCategorie(categorieDTO);
        }
        return produitDTO;
    }
//------------------------------------------------------------------------------------------------------


    //List ou getAll---
    public static List<UserDTO> mapUserListToUserListDTO(List<User> userList) {
        return userList.stream().map(Mapper::mapUserToUserDTO).collect(Collectors.toList());
    }

    public static List<CategorieDTO> mapCategorieListToCategorieListDTO(List<Categorie> categorieList) {
        return categorieList.stream().map(Mapper::mapCategorieToCategorieDTO).collect(Collectors.toList());
    }

    public static List<ProduitDTO> mapProduitListToProduitListDTO(List<Produit> produitList) {
        return produitList.stream().map(Mapper::mapProduitToProduitDTO).collect(Collectors.toList());
    }

    public static List<CommandeDTO> mapCommandeListToCommandeListDTO(List<Commande> commandeList) {
        return commandeList.stream().map(Mapper::mapCommandeToCommandeDTO).collect(Collectors.toList());
    }

    public static List<LigneCommandeDTO> mapLigneCommandeListToLigneCommandeListDTO(List<LigneCommande> ligneCommandesList) {
        return ligneCommandesList.stream().map(Mapper::mapLigneCommandeToLigneCommandeDTO).collect(Collectors.toList());
    }
}
