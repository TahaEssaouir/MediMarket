package com.TE_SpringBoot.MediMarketTE.controller;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Avis;
import com.TE_SpringBoot.MediMarketTE.dto.AvisDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.service.Impl.AvisService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/avis")
@RequiredArgsConstructor
public class AvisController {

    private final AvisService avisService;

    @PostMapping("/add/{userId}/{produitId}")
    public ResponseEntity<Response1> addAvis(
            @PathVariable Long userId,
            @PathVariable Long produitId,
            @RequestParam("note") Integer note,
            @RequestParam("commentaire") String commentaire
    ) {
        Response1 response = avisService.ajouterAvis(userId, produitId, note, commentaire, null);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/produit/{produitId}")
    public ResponseEntity<List<AvisDTO>> getAvisByProduit(@PathVariable Long produitId) {
        return ResponseEntity.ok(avisService.getAvisByProduit(produitId));
    }

    @GetMapping("/all")
    public ResponseEntity<List<AvisDTO>> getAllAvis() {
        return ResponseEntity.ok(avisService.getAllAvis());
    }


}
