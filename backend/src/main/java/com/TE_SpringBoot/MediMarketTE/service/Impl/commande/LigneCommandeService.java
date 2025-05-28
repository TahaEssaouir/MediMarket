//package com.TE_SpringBoot.MediMarketTE.service.Impl.commande;
//
//import com.TE_SpringBoot.MediMarketTE.dao.entities.*;
//import com.TE_SpringBoot.MediMarketTE.dao.repository.CommandeRepository;
//import com.TE_SpringBoot.MediMarketTE.dao.repository.LigneCommandeRepo;
//import com.TE_SpringBoot.MediMarketTE.dao.repository.ProduitRepository;
//import com.TE_SpringBoot.MediMarketTE.dto.LigneCommandeDTO;
//import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
//import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
//import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
//import com.TE_SpringBoot.MediMarketTE.service.interfaces.commande.ILigneCommandeService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//@Service
//public class LigneCommandeService implements ILigneCommandeService {
//
//    @Autowired
//    private LigneCommandeRepo ligneCommandeRepo;
//    @Autowired
//    private ProduitRepository produitRepository;
//    @Autowired
//    private CommandeRepository commandeRepository;
//
//
//    @Override
//    public Response1 saveLigneCommande(String produitName, Long commandeId, LigneCommande ligneCommande) {
//        Response1 response = new Response1();
//
//        // Corriger ici : utiliser Optional et non List
//        Produit produit = produitRepository.findFirstByName(produitName)
//                .orElseThrow(() -> new OurExeption("Produit not found with name: " + produitName));
//
//        Commande commande = commandeRepository.findById(commandeId)
//                .orElseThrow(() -> new OurExeption("Commande not found with ID: " + commandeId));
//
//        ligneCommande.setProduit(produit);
//        ligneCommande.setCommande(commande);
//
//        LigneCommande saved = ligneCommandeRepo.save(ligneCommande);
//        LigneCommandeDTO dto = Mapper.mapLigneCommandeToLigneCommandeDTO(saved);
//        response.setLigneCommande(dto);
//
//        return response;
//    }
//
//
////    @Override
////    public Response1 saveLigneCommande(String produitName, Long commandeId, LigneCommande ligneCommande) {
////        Response1 response = new Response1();
////
////        // Récupère la liste des produits qui portent le même nom
////        List<Produit> produits = produitRepository.findFirstByName(produitName);
////        if (produits.isEmpty()) {
////            throw new OurExeption("Produit not found with name: " + produitName);
////        }
////
////        // Prend le premier trouvé
////        Produit produit = produits.get(0);
////
////        Commande commande = commandeRepository.findById(commandeId)
////                .orElseThrow(() -> new OurExeption("Commande not found with ID: " + commandeId));
////
////        ligneCommande.setProduit(produit);
////        ligneCommande.setCommande(commande);
////
////        LigneCommande saved = ligneCommandeRepo.save(ligneCommande);
////        LigneCommandeDTO dto = Mapper.mapLigneCommandeToLigneCommandeDTO(saved);
////        response.setLigneCommande(dto);
////
////        return response;
////    }
//
//    @Override
//    public Response1 deleteLigneCommande(Long ligneComId) {
//        Response1 response = new Response1();
//
//        try {
//            ligneCommandeRepo.findById(ligneComId).orElseThrow(()-> new OurExeption("LigneCommande Does not Exist"));
//            ligneCommandeRepo.deleteById(ligneComId);
//            response.setMessage("LigneCommande Deleted Successful");
//
//        }catch (OurExeption e){
//            response.setMessage(e.getMessage());
//
//        }catch (Exception e){
//            response.setMessage("Error Deleting a LigneCommande : " + e.getMessage());
//        }
//        return response;
//    }
//
//    @Override
//    public Response1 getLigneCommandeById(Long ligneComId) {
//        Response1 response = new Response1();
//
//        LigneCommande ligneCommande = ligneCommandeRepo.findById(Long.valueOf(ligneComId)).orElseThrow(() -> new OurExeption("LigneCommande not found"));
//        LigneCommandeDTO ligneCommandeDTO = Mapper.mapLigneCommandeToLigneCommandeDTO(ligneCommande);
//        response.setLigneCommande(ligneCommandeDTO);
//
//        return response;
//    }
//
//
//}
