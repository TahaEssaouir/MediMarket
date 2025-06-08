package com.TE_SpringBoot.MediMarketTE.service.Impl.commande;

import com.TE_SpringBoot.MediMarketTE.dao.entities.*;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CommandeRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.ProduitRepository;
import com.TE_SpringBoot.MediMarketTE.dto.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.enums.StatutCommande;
import com.TE_SpringBoot.MediMarketTE.exceptions.RessourceNotFoundException;
import com.TE_SpringBoot.MediMarketTE.service.Impl.cart.CartService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.commande.ICommandeService;
import lombok.AllArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.List;

@Service
@AllArgsConstructor
public class CommandeService implements ICommandeService {

    @Autowired
    private CommandeRepository commandeRepository;
    @Autowired
    private ProduitRepository produitRepository;
    @Autowired
    private CartService cartService;

    private final ModelMapper modelMapper; // used in convertToDto()


    @Transactional
    @Override
    public Commande placeOrder(Long userId, String adresseLivraison) {
        Panier panier = cartService.getCartByUserId(userId);
        Commande commande = createOrder(panier, adresseLivraison);
        List<LigneCommande> orderItemList = createOrderItems(commande, panier);
        commande.setLigneCommandes(new HashSet<>(orderItemList));
        commande.setTotalAmount(calculateTotalAmount(orderItemList));

        Commande saveOrder = commandeRepository.save(commande);

        // Réinitialiser le montant total du panier à 0.00
        cartService.resetCartTotalAmount(panier.getId());

        // Vider le panier après la commande
        cartService.clearCart(panier.getId());

        return saveOrder;
    }

    // 🔧 Méthode modifiée pour inclure l'adresse de livraison
    private Commande createOrder(Panier panier, String adresseLivraison) {
        Commande order = new Commande();
        order.setUser(panier.getUser());
        order.setStatut(StatutCommande.EN_ATTENTE);
        order.setOrderDate(LocalDate.now());
        order.setAdresseLivraison(adresseLivraison); // Correction ici
        return order;
    }


//pour changer
    @Override
    public CommandeDTO getOrder(Long commandeId) {
        return commandeRepository.findById(commandeId)
                .map(this::convertToDto)
                .orElseThrow(()->new RessourceNotFoundException("Order not found with id " + commandeId));
    }

    //Helper Method
    private BigDecimal calculateTotalAmount(List<LigneCommande> orderItemList) {
        return orderItemList
                .stream()
                .map(item-> item.getPrice()
                        .multiply(new BigDecimal(item.getQuantite())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    //Helper Method
    private List<LigneCommande> createOrderItems(Commande commande, Panier panier){
        return panier.getItems().stream().map(lignePanier -> {
            Produit product = lignePanier.getProduit();
            product.setQuantite(product.getQuantite()-lignePanier.getQuantity());
            produitRepository.save(product);
            return new LigneCommande(
                    commande,
                    product,
                    lignePanier.getQuantity(),
                    lignePanier.getUnitPrice()
            );
        }).toList();
    }


    //Helper Method
    private Commande createOrder(Panier panier){
        Commande order = new Commande();
        // set the user
        order.setUser(panier.getUser());
        order.setStatut(StatutCommande.EN_ATTENTE);
        order.setOrderDate(LocalDate.now());
        return order;
    }

//pour changer
    @Override
    public List<CommandeDTO> getUserOrders(Long userId) {
        return commandeRepository.findByUserId(userId)
                .stream().map(this::convertToDto).toList();
    }

    @Override
    public CommandeDTO convertToDto(Commande order) {
        return modelMapper.map(order, CommandeDTO.class);
    }

}


//    @Autowired
//    private UserRepository userRepository;

//    @Override
//    public Response1 saveCommande(Long userId, Commande commandeRequest) {
//        Response1 response = new Response1();
//
//        User user = userRepository.findById(userId).orElseThrow(()-> new OurExeption("User not found"));
//
//        commandeRequest.setUser(user);
//        Commande savedCommande = commandeRepository.save(commandeRequest);
//        CommandeDTO commandeDTO = Mapper.mapCommandeToCommandeDTO(savedCommande);
//        response.setCommande(commandeDTO);
//        return response;
//    }
//
////    @Override
////    public Response1 findByNomCommande(String nomCommande) {
////        Response1 response = new Response1();
////
////            Commande commande = commandeRepository.findByNomCommande(nomCommande).orElseThrow(()-> new OurExeption("Commande not found"));
////            CommandeDTO commandeDTO = Mapper.mapCommandeToCommandeDTO(commande);
////            response.setCommande(commandeDTO);
////
////        return response;
////    }
//
//
//    @Override
//    public Response1 deleteCommande(Long commandeId) {
//        Response1 response = new Response1();
//
//        try {
//            commandeRepository.findById(commandeId).orElseThrow(()-> new OurExeption("Commande Does not Exist"));
//            commandeRepository.deleteById(commandeId);
//            response.setMessage("Commande Deleted Successful");
//
//        }catch (OurExeption e){
//            response.setMessage(e.getMessage());
//
//        }catch (Exception e){
//            response.setMessage("Error Deleting a Commande : " + e.getMessage());
//        }
//        return response;
//    }
//
//    @Override
//    public Response1 getAllCommandes() {
//        Response1 response = new Response1();
//
//
//            List<Commande> commandeList = commandeRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
//            List<CommandeDTO> commandeDTOList = Mapper.mapCommandeListToCommandeListDTO(commandeList);
//            response.setCommandeList(commandeDTOList);
//
//         return response;
//    }


