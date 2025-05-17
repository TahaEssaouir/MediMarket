package com.TE_SpringBoot.MediMarketTE.dto.Panier;

import com.TE_SpringBoot.MediMarketTE.dto.LignePanierDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserGetDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PanierDTO {

    private Long id;
    private UserGetDTO userGetDTO;
    private List<LignePanierDTO> lignePaniers= new ArrayList<>();
}
