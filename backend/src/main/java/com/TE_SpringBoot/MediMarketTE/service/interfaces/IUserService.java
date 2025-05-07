package com.TE_SpringBoot.MediMarketTE.service.interfaces;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dto.auth.LoginRequest;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;

public interface IUserService {

    Response register(User user);

    Response login(LoginRequest loginRequest);

    Response getAllUsers();

    Response getUsersProduits(String userId);

    Response deleteUser(String userId);

  //  Response getUsersById(String userId);

  //  Response getMyInfo(String email);

    Response getUserCommandes(String userId);

    Response updateUser(Long userId, String fullName, String email, String phone);

}
