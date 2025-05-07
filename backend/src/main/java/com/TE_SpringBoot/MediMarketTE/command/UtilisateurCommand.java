package com.TE_SpringBoot.MediMarketTE.command;

import com.TE_SpringBoot.MediMarketTE.core.Validatable;
//import com.TE_SpringBoot.MediMarketTE.enums.Role;
import lombok.Getter;
import lombok.Setter;

import static com.TE_SpringBoot.MediMarketTE.exceptions.RegexExpressions.EMAIL;
import static com.TE_SpringBoot.MediMarketTE.exceptions.RegexExpressions.PHONE_NUMBER;
import static com.TE_SpringBoot.MediMarketTE.util.Assert.assertNotNull;
import static com.TE_SpringBoot.MediMarketTE.util.Assert.assertRegex;

@Getter
@Setter
public class UtilisateurCommand implements Validatable {

    private String fullName;
    private String email;
    private String password;
    private String phone;
    private String role;

    public void validate() throws Exception {
        assertNotNull(fullName);
        assertNotNull(password);
        assertNotNull(role);
        assertNotNull(phone);
        assertRegex(email, EMAIL);
    }

}
