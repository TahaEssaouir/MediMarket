package com.TE_SpringBoot.MediMarketTE.controller;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.ICommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/commandes")
public class CommandeController {

    @Autowired
    ICommandeService commandeService;

    @PostMapping("/add/{userId}")
   //@PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> saveCommande(
                                                @PathVariable Long userId,
                                                @RequestBody Commande commande){
        Response1 response = commandeService.saveCommande(userId, commande);
        return ResponseEntity.ok(response);

    }


//    @ExceptionHandler(OurExeption.class)
//    @GetMapping("/get-by-Nom/{nomCommande}")
//    public ResponseEntity<Response1> findByNomCommande(@PathVariable String nomCommande) {
//        Response1 response = commandeService.findByNomCommande(nomCommande);
//        return ResponseEntity.ok(response);
//    }

    @DeleteMapping("/delete/{commandeId}")
    //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> deleteProduit(@PathVariable Long commandeId){
        Response1 response = commandeService.deleteCommande(commandeId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/all")
    public ResponseEntity<Response1> getAllCommandes() {
        Response1 response = commandeService.getAllCommandes();
        return ResponseEntity.ok(response);
    }
}
