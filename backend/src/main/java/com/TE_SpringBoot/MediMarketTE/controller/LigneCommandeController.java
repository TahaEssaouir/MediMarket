package com.TE_SpringBoot.MediMarketTE.controller;

import com.TE_SpringBoot.MediMarketTE.dao.entities.LigneCommande;
import com.TE_SpringBoot.MediMarketTE.dto.LigneCommandeDTO;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.ILigneCommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ligneCommandes")
public class LigneCommandeController {

    @Autowired
    ILigneCommandeService ligneCommandeService;

    @PostMapping("/add/{produitId}/{commandeId}")

    public LigneCommande saveProduit(@PathVariable Long produitId,
                                     @PathVariable Long commandeId,
                                     @RequestBody LigneCommandeDTO ligneCommandeDTO
                                         )  {
        return ligneCommandeService.saveLigneCommande(produitId, commandeId,ligneCommandeDTO);

    }

}
