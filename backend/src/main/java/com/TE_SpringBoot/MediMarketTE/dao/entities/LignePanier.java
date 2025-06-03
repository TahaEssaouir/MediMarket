package com.TE_SpringBoot.MediMarketTE.dao.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@AllArgsConstructor @NoArgsConstructor @Getter @Setter @ToString @Builder
@Table(name ="lignePanier")
//Représente un produit dans un panier, avec la quantité souhaitée par l'utilisateur.
public class LignePanier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    // Quantité de ce produit dans le panier
    private Integer  quantity;
    private BigDecimal unitPrice;
    private BigDecimal totalPrice;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name ="panierId")
    @JsonIgnore
    public Panier panier;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name ="produitId")
    private Produit produit;

    public void setTotalPrice() {
        this.totalPrice = this.unitPrice.multiply(new BigDecimal(quantity));
    }

}
