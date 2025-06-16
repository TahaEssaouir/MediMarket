package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Avis;
import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.AvisRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.ProduitRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.AvisDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IAvisService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AvisService implements IAvisService {

    private final AvisRepository avisRepository;
    private final UserRepository userRepository;
    private final ProduitRepository produitRepository;

    @Override
    public Response1 ajouterAvis(Long userId, Long produitId, Integer note, String commentaire , LocalDateTime date) {
        Response1 response = new Response1();

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new OurExeption("User not found"));
        Produit produit = produitRepository.findById(produitId)
                .orElseThrow(() -> new OurExeption("Produit not found"));

        Avis avis = new Avis();
        avis.setNote(note);
        avis.setCommentaire(commentaire);
        avis.setDate(LocalDateTime.now());
        avis.setUser(user);
        avis.setProduit(produit);

        Avis savedAvis = avisRepository.save(avis);

        // 🔧 On mappe après avoir sauvegardé
        AvisDTO avisDTO = Mapper.mapAvisToAvisDTO(savedAvis);

        // 🔧 On complète les champs DTO manuellement si besoin
        avisDTO.setUserGetDTO(Mapper.mapUserGetToUserGetDTO(user));
        avisDTO.setProduitDTO(Mapper.mapProduitToProduitDTO(produit));

        response.setAvis(avisDTO);
      //  response.setMessage("Avis enregistré avec succès");

        return response;
    }


    @Override
    public List<AvisDTO> getAvisByProduit(Long produitId) {
        List<Avis> avisList = avisRepository.findByProduitId(produitId);
        return avisList.stream().map(avis -> {
            AvisDTO dto = Mapper.mapAvisToAvisDTO(avis);
            dto.setUserGetDTO(Mapper.mapUserGetToUserGetDTO(avis.getUser()));
            dto.setProduitDTO(Mapper.mapProduitToProduitDTO(avis.getProduit()));
            return dto;
        }).toList();
    }

    @Override
    public List<AvisDTO> getAllAvis() {
        List<Avis> avisList = avisRepository.findAll(); // récupère tous les avis
        return avisList.stream().map(avis -> {
            AvisDTO dto = Mapper.mapAvisToAvisDTO(avis);
            dto.setUserGetDTO(Mapper.mapUserGetToUserGetDTO(avis.getUser()));
            dto.setProduitDTO(Mapper.mapProduitToProduitDTO(avis.getProduit()));
            return dto;
        }).toList();
    }


}
