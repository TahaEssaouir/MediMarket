package com.TE_SpringBoot.MediMarketTE.dto.auth;


//import com.TE_SpringBoot.MediMarketTE.enums.Role;
import lombok.*;


@Getter
@Setter
public class RegisterUserDto {

    private String email;
    private String password;
    private String fullName;
    private String phone;
    private String role;

}
