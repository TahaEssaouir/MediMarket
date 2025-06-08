package com.TE_SpringBoot.MediMarketTE.controller;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Panier;
//import com.TE_SpringBoot.MediMarketTE.dto.Panier.CartResponseDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Panier.PanierDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.ApiResponse;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
import com.TE_SpringBoot.MediMarketTE.exceptions.RessourceNotFoundException;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.panier.ICartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

import static org.springframework.http.HttpStatus.NOT_FOUND;

@RequiredArgsConstructor
@RequestMapping("/carts")
@RestController
public class CartController {

    private final ICartService cartService;

    @GetMapping("/{cartId}/my-cart")
    public ResponseEntity<ApiResponse> getCart(@PathVariable Long cartId) {
        try {
            Panier cart = cartService.getCart(cartId);

            PanierDTO cartDTO = Mapper.mapPanierWithItemsToPanierDTO(cart); // méthode à ajouter
            return ResponseEntity.ok(new ApiResponse("Success", cartDTO));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(NOT_FOUND).body(new ApiResponse(e.getMessage(), null));
        }
    }


    @DeleteMapping("/{cartId}/clear")
    public ResponseEntity<ApiResponse> clearCart(@PathVariable Long cartId){
        try {
            cartService.clearCart(cartId);
            return ResponseEntity.ok(new ApiResponse("Clear Cart Success",null));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(NOT_FOUND).body(new ApiResponse(e.getMessage(),null));
        }
    }

    @GetMapping("/{cartId}/total-price")
    public ResponseEntity<ApiResponse> getTotalAmount(@PathVariable Long cartId) {
        try {
            BigDecimal totalPrice= cartService.getTotalPrice(cartId);
            return ResponseEntity.ok(new ApiResponse("Total Price", totalPrice));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(NOT_FOUND).body(new ApiResponse(e.getMessage(),null));
        }
    }

    @GetMapping("/user/{userId}/my-cart-id")
    public ResponseEntity<ApiResponse> getCartIdByUserId(@PathVariable Long userId) {
        try {
            Panier cart = cartService.getCartByUserId(userId);
            if (cart == null) throw new RessourceNotFoundException("Panier non trouvé");

            return ResponseEntity.ok(new ApiResponse("Success", cart.getId()));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(NOT_FOUND).body(new ApiResponse(e.getMessage(), null));
        }
    }


}