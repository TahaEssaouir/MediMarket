package com.TE_SpringBoot.MediMarketTE.controller;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dto.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.ApiResponse;
import com.TE_SpringBoot.MediMarketTE.enums.StatutCommande;
import com.TE_SpringBoot.MediMarketTE.exceptions.RessourceNotFoundException;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.commande.ICommandeService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/commandes")
public class CommandeController {

    @Autowired
    ICommandeService commandeService;

    @PostMapping("/add")
    public ResponseEntity<ApiResponse> createOrder(
            @RequestParam Long userId,
            @RequestParam String adresseLivraison,
            @RequestParam(required = false) Double shippingCost
    ) {
        try {
            Commande order = commandeService.placeOrder(userId, adresseLivraison, shippingCost); // 👈 Ajouté
            CommandeDTO orderDto = commandeService.convertToDto(order);
            return ResponseEntity.ok(new ApiResponse("Item Order Success", orderDto));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse("Error Occured", e.getMessage()));
        }
    }


    @GetMapping("/{orderId}/order")
    public ResponseEntity<ApiResponse> getOrderById(@PathVariable Long orderId) {
        try {
            CommandeDTO order= commandeService.getOrder(orderId);
            return ResponseEntity.ok(new ApiResponse("Item Order Success", order));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ApiResponse("Oops!", e.getMessage()));
        }
    }


    @GetMapping("/{userId}/orders")
    public ResponseEntity<ApiResponse> getUserOrders(@PathVariable Long userId) {
        try {
            List<CommandeDTO> orders= commandeService.getUserOrders(userId);
            return ResponseEntity.ok(new ApiResponse("Item Order Success", orders));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse("Error Occured", e.getMessage()));
        }

    }

    @PutMapping("/{commandeId}/update-status")
    public ResponseEntity<ApiResponse> updateOrderStatus(
            @PathVariable Long commandeId,
            @RequestParam StatutCommande statut) {
        try {
            CommandeDTO updatedCommande = commandeService.updateOrderStatus(commandeId, statut);
            return ResponseEntity.ok(new ApiResponse("Statut mis à jour avec succès", updatedCommande));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ApiResponse("Erreur", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse("Erreur interne", e.getMessage()));
        }
    }

    @GetMapping("/recent-orders")
    public ResponseEntity<ApiResponse> getRecentOrders(
            @RequestParam String orderDate) {
        try {
            // Supprimer les espaces avant la conversion
            orderDate = orderDate.trim();

            // Conversion manuelle de la chaîne en LocalDate
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
            LocalDate date = LocalDate.parse(orderDate, formatter);

            // Passe la date convertie au service
            List<CommandeDTO> recentOrders = commandeService.getRecentOrders(date);
            return ResponseEntity.ok(new ApiResponse("Commandes récentes récupérées avec succès", recentOrders));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse("Erreur interne", e.getMessage()));
        }
    }

    @GetMapping("/all")
    public ResponseEntity<ApiResponse> getAllOrders() {
        try {
            List<CommandeDTO> allOrders = commandeService.getAllOrders();
            return ResponseEntity.ok(new ApiResponse("Toutes les commandes récupérées", allOrders));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse("Erreur interne", e.getMessage()));
        }
    }


}
