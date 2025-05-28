package com.TE_SpringBoot.MediMarketTE.service.interfaces.panier;

import com.TE_SpringBoot.MediMarketTE.dao.entities.LignePanier;

public interface ICartItemService {

    void addItemToCard(Long cartId, Long produitId, int quantity);

    void removeItemFromCard(Long cartId, Long productId);

    void updateItemQuantity(Long cartId, Long productId, int quantity);

    LignePanier getCartItem(Long cartId, Long productId);
}
