package com.TE_SpringBoot.MediMarketTE.service.interfaces.panier;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Panier;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;

import java.math.BigDecimal;

public interface ICartService {

    Panier getCart(Long id);

    void clearCart(Long id);

    BigDecimal getTotalPrice(Long id);

    Panier initializeNewCart(User user);

    //new
    Panier getCartByUserId(Long userId);

    void resetCartTotalAmount(Long id);
}
