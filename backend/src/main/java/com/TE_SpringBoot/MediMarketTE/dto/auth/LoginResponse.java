package com.TE_SpringBoot.MediMarketTE.dto.auth;

import lombok.*;

@Getter
@Setter
public class LoginResponse {

    private String token;
    private long expiresIn;
}
