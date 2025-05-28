package com.TE_SpringBoot.MediMarketTE.service.Impl.cart;

import com.TE_SpringBoot.MediMarketTE.dao.entities.LignePanier;
import com.TE_SpringBoot.MediMarketTE.dao.entities.Panier;
import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dao.repository.LignePanierRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.PanierRepository;
import com.TE_SpringBoot.MediMarketTE.exceptions.RessourceNotFoundException;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IProduitService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.panier.ICartItemService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.panier.ICartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class CartItemService  implements ICartItemService {

    private final LignePanierRepository cartItemRepository;
    private final PanierRepository cartRepository;
    private final IProduitService productService;
    private final ICartService cartService;


    @Override
    public void addItemToCard(Long cartId, Long produitId, int quantity) {
        //1. Get the cart
        //2. Get the product
        //3. Check if the product already in the cart
        //4. If Yes, then increase the quantity with the requested quantity
        //5. If No, then initiate a new CartItem entry
        Panier cart=cartService.getCart(cartId);
        Produit product=productService.getProductById1(produitId);
        LignePanier cartItem= cart.getItems()
                .stream()
                .filter( item -> item.getProduit().getId().equals(produitId) )
                .findFirst().orElse(new LignePanier());
        if(cartItem.getId() == null){
            cartItem.setPanier(cart);
            cartItem.setProduit(product);
            cartItem.setQuantity(quantity);
            cartItem.setUnitPrice(product.getPrix());
        }
        else {
            cartItem.setQuantity(cartItem.getQuantity()+quantity);
        }
        cartItem.setTotalPrice();
        cart.addItem(cartItem);
        cartItemRepository.save(cartItem);
        cartRepository.save(cart);
    }

    @Override
    public void removeItemFromCard(Long cartId, Long productId) {
        Panier cart=cartService.getCart(cartId);
        LignePanier itemToRemove= getCartItem(cartId, productId);
        cart.removeItem(itemToRemove);
        cartRepository.save(cart);
    }

    @Override
    public void updateItemQuantity(Long cartId, Long productId, int quantity) {
        Panier cart=cartService.getCart(cartId);
        cart.getItems()
                .stream()
                .filter( item->item.getProduit().getId().equals(productId) )
                .findFirst()
                .ifPresent(item->{
                    item.setQuantity(quantity);
                    item.setUnitPrice(item.getProduit().getPrix());
                    item.setTotalPrice();
                });
        BigDecimal totalAmount= cart.getItems()
                .stream().map(LignePanier::getTotalPrice)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        cart.setTotalAmount(totalAmount);
        cartRepository.save(cart);

    }


    @Override
    public LignePanier getCartItem(Long cartId, Long productId) {
        Panier cart=cartService.getCart(cartId);
        return cart.getItems()
                .stream()
                .filter(item->item.getProduit().getId().equals(productId))
                .findFirst().orElseThrow(()->new RessourceNotFoundException("Item not found"));
    }

}
