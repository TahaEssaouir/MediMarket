package com.TE_SpringBoot.MediMarketTE.dto.Commandes;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;
@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserCommandeDTO {
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private List<CommandeDTO> commande= new ArrayList<>();
}
