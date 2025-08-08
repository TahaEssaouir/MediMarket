package com.TE_SpringBoot.MediMarketTE.service.interfaces.commande;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dto.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.enums.StatutCommande;

import java.time.LocalDate;
import java.util.List;

public interface ICommandeService {

    Commande placeOrder(Long userId,String adresseLivraison, Double fraisLivraison);

    CommandeDTO getOrder(Long commandeId);

    List<CommandeDTO> getUserOrders(Long userId);

    //Convert Order object to OrderDto object
    CommandeDTO convertToDto(Commande order);

    CommandeDTO updateOrderStatus(Long commandeId, StatutCommande newStatus);

    List<CommandeDTO> getRecentOrders(LocalDate orderDate);

    List<CommandeDTO> getAllOrders();


}
