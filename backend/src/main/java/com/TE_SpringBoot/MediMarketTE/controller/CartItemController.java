package com.TE_SpringBoot.MediMarketTE.controller;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Panier;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dto.Response.ApiResponse;
import com.TE_SpringBoot.MediMarketTE.exceptions.RessourceNotFoundException;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.panier.ICartItemService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.panier.ICartService;
import io.jsonwebtoken.JwtException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import static org.springframework.http.HttpStatus.NOT_FOUND;
import static org.springframework.http.HttpStatus.UNAUTHORIZED;

@RequiredArgsConstructor
@RequestMapping("/panierItems")
@RestController
public class CartItemController {

    @Autowired
    private  ICartItemService cartItemService;
    @Autowired
    private  ICartService cartService;
    @Autowired
    private  IUserService userService;

    @PostMapping("/item/add")
    public ResponseEntity<ApiResponse> addItemToCard(@RequestParam Long productId, @RequestParam int quantity) {
        try {
            User user= userService.getAuthenticatedUser();
            Panier cart= cartService.initializeNewCart(user);

            cartItemService.addItemToCard(cart.getId(), productId, quantity);
            return ResponseEntity.ok(new ApiResponse("Item added successfully",null));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(NOT_FOUND).body(new ApiResponse(e.getMessage(),null));
        }catch (JwtException e){
            return ResponseEntity.status(UNAUTHORIZED).body(new ApiResponse(e.getMessage(),null));
        }
    }

    @DeleteMapping("/cart/{cartId}/item/{itemId}/remove")
    public ResponseEntity<ApiResponse> removeItemFromCard(@PathVariable Long cartId,@PathVariable Long itemId) {
        try {
            cartItemService.removeItemFromCard(cartId, itemId);
            return ResponseEntity.ok(new ApiResponse("Item removed successfully",null));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(NOT_FOUND).body(new ApiResponse(e.getMessage(),null));
        }
    }


    @PutMapping("/cart/{cartId}/item/{itemId}/update")
    public ResponseEntity<ApiResponse> updateItemQuantity(@PathVariable Long cartId, @PathVariable Long itemId, @RequestParam Integer quantity) {
        try {
            cartItemService.updateItemQuantity(cartId, itemId, quantity);
            return ResponseEntity.ok(new ApiResponse("Item updated successfully",null));
        } catch (RessourceNotFoundException e) {
            return ResponseEntity.status(NOT_FOUND).body(new ApiResponse(e.getMessage(),null));

        }
    }

}
