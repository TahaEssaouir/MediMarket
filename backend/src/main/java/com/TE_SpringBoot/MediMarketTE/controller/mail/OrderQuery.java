package com.TE_SpringBoot.MediMarketTE.controller.mail;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dao.entities.LigneCommande;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CommandeRepository;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class OrderQuery {

    private final CommandeRepository commandeRepository;
    private final IUserService userService;

    // ----- Helpers -----
    private static double d(BigDecimal v) { return v == null ? 0.0 : v.doubleValue(); }
    private static double d(Double v)     { return v == null ? 0.0 : v; }

    public OrderDetailView getDetailForAuthenticatedUser(Long orderId) {
        Long userId = userService.getAuthenticatedUser().getId();

        Commande cmd = commandeRepository.findById(orderId)
                .orElseThrow(() -> new OurExeption("Commande introuvable"));

        if (!cmd.getUser().getId().equals(userId)) {
            throw new OurExeption("Accès interdit à cette commande");
        }

        // 1) Produits commandés (nom + quantité + prix unitaire)
        List<ItemView> items = new ArrayList<>();
        for (LigneCommande lc : cmd.getLigneCommandes()) {
            String productName = (lc.getProduit() != null && lc.getProduit().getName() != null)
                    ? lc.getProduit().getName() : "Produit";
            int qty = lc.getQuantite() == null ? 1 : lc.getQuantite();
            double unitPrice = d(lc.getPrice());                       // <- prix unitaire
            double lineTotal = unitPrice * qty;

            items.add(new ItemView(productName, qty, round2(unitPrice), round2(lineTotal)));
        }

        // 2) Montants
        double sousTotal = cmd.getTotalAmount() != null
                ? d(cmd.getTotalAmount())
                : items.stream().mapToDouble(ItemView::lineTotal).sum();

        double livraison = d(cmd.getFraisLivraison());
        double totalTtc  = sousTotal + livraison;

        return new OrderDetailView(
                cmd.getId(),
                cmd.getUser().getEmail(),
                cmd.getUser().getFullName(),
                round2(sousTotal),
                round2(livraison),
                round2(totalTtc),
                items
        );
    }

    private static double round2(double v) { return Math.round(v * 100.0) / 100.0; }

    // ----- DTOs envoyés au service d’e‑mail -----
    public record ItemView(String productName, int quantity, double unitPrice, double lineTotal) {}
    public record OrderDetailView(
            Long id,
            String customerEmail,
            String customerName,
            double sousTotal,
            double livraison,
            double totalTtc,
            List<ItemView> items
    ) {}
}