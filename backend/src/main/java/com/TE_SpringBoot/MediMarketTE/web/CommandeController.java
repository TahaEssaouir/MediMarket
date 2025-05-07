package com.TE_SpringBoot.MediMarketTE.web;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.ICommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/commandes")
public class CommandeController {

    @Autowired
     ICommandeService commandeService;

    @PostMapping("/add/{userId}")
   //@PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> saveCommande(
                                                @PathVariable Long userId,
                                                @RequestBody Commande commandeRequest){
        Response response = commandeService.saveCommande(userId, commandeRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);

    }

    @GetMapping("/get-by-Nom/{nomCommande}")
    public ResponseEntity<Response> findByNomCommande(@PathVariable String nomCommande) {
        Response response = commandeService.findByNomCommande(nomCommande);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @DeleteMapping("/delete/{commandeId}")
    //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> deleteProduit(@PathVariable Long commandeId){
        Response response = commandeService.deleteCommande(commandeId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/all")
    public ResponseEntity<Response> getAllCommandes() {
        Response response = commandeService.getAllCommandes();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
