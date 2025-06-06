package com.TE_SpringBoot.MediMarketTE.dto.user;


import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
//@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserGetDTO {

    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String role;// ✅ Ajouté

}
