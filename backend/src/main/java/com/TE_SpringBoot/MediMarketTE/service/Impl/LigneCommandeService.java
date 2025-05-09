package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.*;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CommandeRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.LigneCommandeRepo;
import com.TE_SpringBoot.MediMarketTE.dao.repository.ProduitRepository;
import com.TE_SpringBoot.MediMarketTE.dto.LigneCommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.ILigneCommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class LigneCommandeService implements ILigneCommandeService {

    @Autowired
    private LigneCommandeRepo ligneCommandeRepo;
    @Autowired
    private ProduitRepository produitRepository;
    @Autowired
    private CommandeRepository commandeRepository;


    @Override
    public LigneCommande saveLigneCommande(Long produitId, Long commandeId, LigneCommandeDTO ligneCommandeDTO) {

        Produit produit = produitRepository.findById(produitId).orElseThrow(() -> new OurExeption("Produit not found"));
        Commande commande = commandeRepository.findById(commandeId).orElseThrow(() -> new OurExeption("Commande not found"));

        LigneCommande ligneCommande = new LigneCommande();
        ligneCommande.setProduit(produit);
        ligneCommande.setCommande(commande);
        ligneCommande.setQuantite(ligneCommandeDTO.getQuantite()); // ne pas oublier ça !

        ligneCommandeRepo.save(ligneCommande);

        return ligneCommande;
    }


//    @Override
//    public Response getLigneCommandeById(Long ligneComId) {
//        return null;
//    }
//
//    @Override
//    public Response deleteLigneCommande(Long ligneComId) {
//        return null;
//    }
}
