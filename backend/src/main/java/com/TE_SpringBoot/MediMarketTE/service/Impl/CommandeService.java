package com.TE_SpringBoot.MediMarketTE.service.Impl;


import com.TE_SpringBoot.MediMarketTE.dao.entities.Commande;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CommandeRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.Commandes.CommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.ICommandeService;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class CommandeService implements ICommandeService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private CommandeRepository commandeRepository;

    @Override
    public Response1 saveCommande(Long userId, Commande commandeRequest) {
        Response1 response = new Response1();

        User user = userRepository.findById(userId).orElseThrow(()-> new OurExeption("User not found"));

        commandeRequest.setUser(user);
        Commande savedCommande = commandeRepository.save(commandeRequest);
        CommandeDTO commandeDTO = Mapper.mapCommandeToCommandeDTO(savedCommande);
        response.setCommande(commandeDTO);
        return response;
    }

//    @Override
//    public Response1 findByNomCommande(String nomCommande) {
//        Response1 response = new Response1();
//
//            Commande commande = commandeRepository.findByNomCommande(nomCommande).orElseThrow(()-> new OurExeption("Commande not found"));
//            CommandeDTO commandeDTO = Mapper.mapCommandeToCommandeDTO(commande);
//            response.setCommande(commandeDTO);
//
//        return response;
//    }


    @Override
    public Response1 deleteCommande(Long commandeId) {
        Response1 response = new Response1();

        try {
            commandeRepository.findById(commandeId).orElseThrow(()-> new OurExeption("Commande Does not Exist"));
            commandeRepository.deleteById(commandeId);
            response.setMessage("Commande Deleted Successful");

        }catch (OurExeption e){
            response.setMessage(e.getMessage());

        }catch (Exception e){
            response.setMessage("Error Deleting a Commande : " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response1 getAllCommandes() {
        Response1 response = new Response1();


            List<Commande> commandeList = commandeRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
            List<CommandeDTO> commandeDTOList = Mapper.mapCommandeListToCommandeListDTO(commandeList);
            response.setCommandeList(commandeDTOList);

         return response;
    }

}
