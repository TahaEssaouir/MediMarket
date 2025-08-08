package com.TE_SpringBoot.MediMarketTE.controller;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.ProduitRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.ApiResponse;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.exceptions.ProductNotFoundException;
import com.TE_SpringBoot.MediMarketTE.exceptions.RessourceNotFoundException;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.security.Principal;
import java.util.List;
import java.util.Map;

import static org.springframework.http.HttpStatus.NOT_FOUND;


@RestController
@RequestMapping("/produits")
public class ProduitController {

    @Autowired
    IProduitService produitService;
    @Autowired
    ProduitRepository produitRepository;
    @Autowired
    UserRepository userRepository;

    //  @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping("/add/{userId}/{categorieId}")

    public ResponseEntity<Response1> saveProduit(@PathVariable Long categorieId,
                                                 @PathVariable Long userId,
                                                 @RequestParam(value = "name") String name,
                                                 @RequestParam("description") String description,
                                                 @RequestParam("quantite") Integer quantite,
                                                 @RequestParam("prix") BigDecimal prix,
                                                 @RequestParam(value = "icon") MultipartFile icon) throws IOException {
        Response1 response = produitService.saveProduit(categorieId, userId,name,description,quantite,prix,icon);
        return ResponseEntity.ok(response);

    }

    @GetMapping("/all")
    public ResponseEntity<Response1> getAllProduits() {
        Response1 response = produitService.getAllProduits();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/get-by-id/{produitId}")
    public ResponseEntity<Response1> getProduitById(@PathVariable("produitId") String produitId) {
        Response1 response = produitService.getProduitById(produitId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/getById/{productId}")
    public ResponseEntity<ApiResponse> getProductById1(@PathVariable Long productId) {
        try {
            Produit product = produitService.getProductById1(productId);
            ProduitDTO productDto=produitService.convertToDto(product);
            return ResponseEntity.ok(new ApiResponse("Product found",productDto));
        } catch (ProductNotFoundException e) {
            return ResponseEntity.status(NOT_FOUND).body(new ApiResponse(e.getMessage(), null));
        }
    }


    @GetMapping("/getProduitsEndCategorie/{produitId}")
    public ResponseEntity<Response1> getProductById2(@PathVariable("produitId") String produitId) {
        Response1 response = produitService.getProductById2(produitId);
        return ResponseEntity.ok(response);
    }


    @GetMapping("/get-by-titre/{name}")
    public ResponseEntity<Response1> findByTitre(@PathVariable String name) {
        Response1 response = produitService.findByName(name);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/delete/{produitId}")
  //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> deleteProduit(@PathVariable Long produitId){
        Response1 response = produitService.deleteProduit(produitId);
        return ResponseEntity.ok(response);
    }


//    @PutMapping("/update/{id}")
//    @PreAuthorize("hasAuthority('FOURNISSEUR')")
//    public ResponseEntity<Response1> updateProduit(
//            @PathVariable Long id,
//            @RequestParam String name,
//            @RequestParam String description,
//            @RequestParam Integer quantite,
//            @RequestParam BigDecimal prix,
//            @RequestParam(required = false) MultipartFile icon,
//            Principal principal) throws IOException {
//
//        User user = userRepository.findByEmail(principal.getName())
//                .orElseThrow(() -> new RessourceNotFoundException("Utilisateur non trouvé"));
//
//        Response1 response = produitService.updateProduit(id, user.getId(), name, description, quantite, prix, icon);
//
//        if ("Vous n'êtes pas autorisé à modifier ce produit.".equals(response.getMessage())) {
//            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
//        }
//
//        return ResponseEntity.ok(response);
//    }


    @PutMapping("/update/{produitId}")
    public ResponseEntity<Response1> updateProduitWithImage(@PathVariable Long produitId,
                                                            @RequestParam("name") String name,
                                                            @RequestParam("description") String description,
                                                            @RequestParam("prix") BigDecimal prix,
                                                            @RequestParam("quantite") Integer quantite,
                                                            @RequestParam(value = "icon", required = false) MultipartFile icon,
                                                            @RequestParam(value = "categorieId", required = false) Long categorieId) throws IOException {
        Response1 response = produitService.updateProduitWithImage(produitId, name, description, prix, quantite, icon, categorieId);
        return ResponseEntity.ok(response);
    }


//    @GetMapping("/best-sellers")
//    public ResponseEntity<?> getBestSellers() {
//        List<ProduitDTO> bestSellers = produitService.getBestSellingProduits();
//        return ResponseEntity.ok(Map.of("produitList", bestSellers));
//    }

}
