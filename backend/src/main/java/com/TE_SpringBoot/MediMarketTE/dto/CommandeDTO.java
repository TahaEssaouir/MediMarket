package com.TE_SpringBoot.MediMarketTE.dto;

import com.TE_SpringBoot.MediMarketTE.enums.StatutCommande;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class CommandeDTO {

    private Long id;
    private Long userId;
    private LocalDate orderDate;
    private BigDecimal totalAmount;
    private StatutCommande statut;
    private String adresseLivraison;
    private Double fraisLivraison;
    private List<LigneCommandeDTO> items;
}
