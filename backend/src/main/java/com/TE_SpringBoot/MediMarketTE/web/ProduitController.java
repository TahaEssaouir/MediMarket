package com.TE_SpringBoot.MediMarketTE.web;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;


@RestController
@RequestMapping("/produits")
public class ProduitController {

    @Autowired
    IProduitService produitService;

    //  @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping("/add/{userId}/{categorieId}")

    public ResponseEntity<Response> saveProduit(@PathVariable Long categorieId,
                                  @PathVariable Long userId,
                                  @RequestParam(value = "name") String name,
                                  @RequestParam("description") String description,
                                  @RequestParam("quantite") Integer quantite,
                                  @RequestParam("prix") BigDecimal prix,
                                  @RequestParam(value = "icon") MultipartFile icon) throws IOException {
        Response response = produitService.saveProduit(categorieId, userId,name,description,quantite,prix,icon);
        return ResponseEntity.status(response.getStatusCode()).body(response);

    }

    @GetMapping("/all")
    public ResponseEntity<Response> getAllProduits() {
        Response response = produitService.getAllProduits();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/get-by-titre/{name}")
    public ResponseEntity<Response> findByTitre(@PathVariable String name) {
        Response response = produitService.findByName(name);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @DeleteMapping("/delete/{produitId}")
  //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> deleteProduit(@PathVariable Long produitId){
        Response response = produitService.deleteProduit(produitId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }



}
