package com.TE_SpringBoot.MediMarketTE.service.Impl.cart;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Panier;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.LignePanierRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.PanierRepository;
import com.TE_SpringBoot.MediMarketTE.exceptions.RessourceNotFoundException;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.panier.ICartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

@Service
@RequiredArgsConstructor
public class CartService implements ICartService {

    private final PanierRepository cartRepository;
    private final LignePanierRepository cartItemRepository;
    //  private final AtomicLong cartIdGenerator = new AtomicLong(0);


    @Override
    public Panier getCart(Long id) {
        Panier cart = cartRepository.findById(id)
                .orElseThrow(()->new RessourceNotFoundException("Cart not found"));
        BigDecimal totalAmount = cart.getTotalAmount();
        cart.setTotalAmount(totalAmount);
        return cartRepository.save(cart);
    }

    @Transactional //pourque DELETE http://localhost:9193/api/carts/1/clear marchera bien
    @Override
    public void clearCart(Long id) {
        Panier cart = getCart(id);
        cartItemRepository.deleteAllByPanierId(id);
        cart.getItems().clear();
        cartRepository.deleteById(id);
    }

    @Override
    public BigDecimal getTotalPrice(Long id) {
        Panier cart = getCart(id);
        return cart.getTotalAmount();
    }

    @Override
    public Panier initializeNewCart(User user){
        return Optional.ofNullable(getCartByUserId(user.getId()))
                .orElseGet(()->{
                    Panier cart = new Panier();
                    cart.setUser(user);
                    return cartRepository.save(cart);
                });
    }

    @Override
    public Panier getCartByUserId(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    @Override
    public void resetCartTotalAmount(Long id) {
        Panier cart = getCart(id);  // Obtenir le panier par ID
        cart.setTotalAmount(BigDecimal.ZERO);  // Réinitialiser le montant total à 0.00
        cartRepository.save(cart);  // Enregistrer les modifications dans la base de données
    }

}
