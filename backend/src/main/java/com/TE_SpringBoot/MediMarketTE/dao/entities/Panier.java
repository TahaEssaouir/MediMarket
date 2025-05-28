package com.TE_SpringBoot.MediMarketTE.dao.entities;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name ="panier")
@AllArgsConstructor @NoArgsConstructor @Getter @Setter @ToString @Builder
public class Panier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private BigDecimal totalAmount=BigDecimal.ZERO;

    //cascade = CascadeType.ALL : Cette option indique que toutes les opérations (insertion, mise à jour, suppression, etc.) effectuées sur un Cart seront propagées aux CartItem associés.
    //cascade = CascadeType.ALL : when a Cart is deleted => all cartItems related to this cart are deleted
    //orphanRemoval = true : when there is any cartItems not referenced by any Cart it will be deleted
    //Avec orphanRemoval = true : Lorsque vous retirez item1 du Cart, il sera également supprimé de CartItem
    @OneToOne
    @JoinColumn(name = "userID")
    private User user;

    @OneToMany(mappedBy = "panier", orphanRemoval = true, cascade = CascadeType.ALL)
    private Set<LignePanier> items= new HashSet<>();


    public void addItem(LignePanier item) {
        this.items.add(item);
        item.setPanier(this);
        updateTotalAmount();
    }

    public void removeItem(LignePanier item) {
        this.items.remove(item);
        item.setPanier(null);
        updateTotalAmount();
    }

    private void updateTotalAmount() {
        this.totalAmount = items.stream()
                .map( item -> {
                    // Étape 1: Récupérer le prix unitaire
                    BigDecimal unitPrice = item.getUnitPrice();
                    // Étape 2: Vérifier si le prix unitaire est nul
                    if (unitPrice == null) {
                        // Si nul, retourner zéro
                        return  BigDecimal.ZERO;
                    }
                    // Étape 3: Calculer le total pour cet item
                    return unitPrice.multiply(BigDecimal.valueOf(item.getQuantity()));
                } )
                // Étape 4: Réduire en une somme totale
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

   // private LocalDateTime dateCreation = LocalDateTime.now();
}




