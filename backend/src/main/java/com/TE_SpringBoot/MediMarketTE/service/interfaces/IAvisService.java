package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Avis;
import com.TE_SpringBoot.MediMarketTE.dto.AvisDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;

import java.time.LocalDateTime;
import java.util.List;

public interface IAvisService {
    Response1 ajouterAvis(Long userId, Long produitId, Integer note, String commentaire, LocalDateTime date);

    List<AvisDTO> getAvisByProduit(Long produitId);

    List<AvisDTO> getAllAvis();

}