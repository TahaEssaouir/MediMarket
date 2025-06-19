package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.auth.LoginRequest;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response;
import org.springframework.http.ResponseEntity;

public interface IUserService {

    Response1 register(User user);

    Response1 login(LoginRequest loginRequest);

    ResponseEntity<?> forgotPassword(String email);
    ResponseEntity<?> resetPassword(String token, String newPassword);


    Response1 getAllUsers();

    Response1 getUsersProduits(String userId);

    Response1 deleteUser(String userId);

    Response1 getUsersById(String userId);

    Response1 getMyInfo(String email);

   // Response1 getUserCommandes(String userId);

    Response1 updateUser(Long userId, String fullName, String email, String phone,String password, String oldPassword);

    User getAuthenticatedUser();
}
