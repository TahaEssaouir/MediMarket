package com.TE_SpringBoot.MediMarketTE.service.interfaces.commande;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dto.CommandeDTO;

import java.util.List;

public interface ICommandeService {


    Commande placeOrder(Long userId);

    CommandeDTO getOrder(Long commandeId);

    List<CommandeDTO> getUserOrders(Long userId);

    //Convert Order object to OrderDto object
    CommandeDTO convertToDto(Commande order);


//
//    Response1 saveCommande(Long userId, Commande commande);
//
//   // Response1 findByNomCommande(String nomCommande);
//
//    Response1 deleteCommande(Long commandeId);
//
//    Response1 getAllCommandes();

}
