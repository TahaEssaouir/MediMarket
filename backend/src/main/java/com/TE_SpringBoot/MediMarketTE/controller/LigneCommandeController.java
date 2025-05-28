//package com.TE_SpringBoot.MediMarketTE.controller;
//
//import com.TE_SpringBoot.MediMarketTE.dao.entities.LigneCommande;
//import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
//import com.TE_SpringBoot.MediMarketTE.service.interfaces.commande.ILigneCommandeService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@RequestMapping("/ligneCommandes")
//public class LigneCommandeController {
//
//    @Autowired
//    ILigneCommandeService ligneCommandeService;
//
//    @PostMapping("/add/{produitName}/{commandeId}")
//    public ResponseEntity<Response1> saveLigneCommande(
//            @PathVariable String produitName,
//            @PathVariable Long commandeId,
//            @RequestBody LigneCommande ligneCommande
//    ) {
//        Response1 response = ligneCommandeService.saveLigneCommande(produitName, commandeId, ligneCommande);
//        return ResponseEntity.ok(response);
//    }
//
//    @DeleteMapping("/delete/{ligneComId}")
//    public ResponseEntity<Response1> deleteLigneCommande(@PathVariable Long ligneComId) {
//        Response1 response = ligneCommandeService.deleteLigneCommande(ligneComId);
//        return ResponseEntity.ok(response);
//    }
//
//    @GetMapping("/get/{ligneComId}")
//    public ResponseEntity<Response1> getLigneCommandeById(@PathVariable Long ligneComId) {
//        Response1 response = ligneCommandeService.getLigneCommandeById(ligneComId);
//        return ResponseEntity.ok(response);
//    }
//
//}
