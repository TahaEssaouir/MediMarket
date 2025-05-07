package com.TE_SpringBoot.MediMarketTE.service.Impl;


import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CommandeRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Utils;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.ICommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommandeService implements ICommandeService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private CommandeRepository commandeRepository;


    @Override
    public Response saveCommande(Long userId, Commande commandeRequest) {
        Response response = new Response();

        try {
            User user = userRepository.findById(userId).orElseThrow(()-> new OurExeption("User not found"));

            commandeRequest.setUser(user);
            commandeRepository.save(commandeRequest);
            response.setStatusCode(200);
            response.setMessage("Success");

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Saving a Commande : " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findByNomCommande(String nomCommande) {
        Response response = new Response();

        try {
            Commande commande = commandeRepository.findByNomCommande(nomCommande).orElseThrow(()-> new OurExeption("Commande not found"));
            CommandeDTO commandeDTO = Utils.mapCommandeToCommandeDTO(commande);
            response.setStatusCode(200);
            response.setMessage("Success");
            response.setCommande(commandeDTO);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Finding a Produit : " + e.getMessage());
        }
        return response;
    }


    @Override
    public Response deleteCommande(Long commandeId) {
        Response response = new Response();

        try {
            commandeRepository.findById(commandeId).orElseThrow(()-> new OurExeption("Commande Does not Exist"));
            commandeRepository.deleteById(commandeId);

            response.setStatusCode(200);
            response.setMessage("Success");


        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Deleting a Commande : " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getAllCommandes() {
        Response response = new Response();

        try {
            List<Commande> commandeList = commandeRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
            List<CommandeDTO> commandeDTOList = Utils.mapCommandeListToCommandeListDTO(commandeList);
            response.setStatusCode(200);
            response.setMessage("Success");
            response.setCommandeList(commandeDTOList);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Getting all Commandes : " + e.getMessage());
        }
        return response;
    }
}
