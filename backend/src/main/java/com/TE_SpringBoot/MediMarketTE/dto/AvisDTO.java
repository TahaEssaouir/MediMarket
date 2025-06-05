package com.TE_SpringBoot.MediMarketTE.dto;

import com.TE_SpringBoot.MediMarketTE.dto.user.UserGetDTO;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class AvisDTO {

    private Long id;
    private UserGetDTO userGetDTO;
    private ProduitDTO produitDTO;
    private Integer note;
    private String commentaire;
    private LocalDateTime date;
}
