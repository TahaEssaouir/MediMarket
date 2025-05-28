package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.Commandes.UserCommandeDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.auth.*;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserGetDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.UserProduitDTO;
import com.TE_SpringBoot.MediMarketTE.enums.Role;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import com.TE_SpringBoot.MediMarketTE.config.JWTService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService implements IUserService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JWTService jwtService;
    @Autowired
    private AuthenticationManager authenticationManager;


    @Override
    public Response1 register(User user) {
        Response1 response = new Response1();
        try {
            if (user.getRole() == null) {
                user.setRole(Role.USER);
            } else {
                // Vérifier que le rôle fourni est bien un des rôles valides
                boolean roleValide = false;
                for (Role r : Role.values()) {
                    if (r == user.getRole()) {
                        roleValide = true;
                        break;
                    }
                }
                if (!roleValide) {
                    throw new OurExeption("Rôle non valide : " + user.getRole());
                }
            }

            if (userRepository.existsByEmail(user.getEmail()) ) {
                throw new OurExeption(user.getEmail() + " is already registered");
            }
            user.setPassword(passwordEncoder.encode(user.getPassword()));
            User saveUser = userRepository.save(user);
            RegisterUserDto registerUserDto = Mapper.mapRegisterUserDtoToRegisterUserDto(saveUser);
            response.setRegisterUserDto(registerUserDto);

        }catch (OurExeption e){
            response.setMessage(e.getMessage());

        } catch (Exception e){
            response.setMessage("Error Registration" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response1 login(LoginRequest loginRequest) {
        Response1 response = new Response1();


            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));
            var user = userRepository.findByEmail(loginRequest.getEmail()).orElseThrow(() -> new OurExeption("User not found"));

            var token = jwtService.generateToken(user);
            response.setToken(token);
            //response.setRole(user.getRole().name());
            response.setExpirationDate(jwtService.getExpirationDate());
            response.setMessage("Successfully logged in");


        return response;
    }


    @Override
    public Response1 getAllUsers() {
        Response1 response = new Response1();

            List<User> userList = userRepository.findAll();
            List<UserGetDTO> userDTOList = Mapper.mapUserListToUserListDTO(userList);
            response.setUserGetList(userDTOList);

        return response;
    }


    @Override
    public Response1 getMyInfo(String email) {
        Response1 response1 = new Response1();

        User user =  userRepository.findByEmail(email).orElseThrow(() -> new OurExeption("You Are Not Connected Yet"));
        UserGetDTO userGetDTO = Mapper.mapUserGetToUserGetDTO(user);
        response1.setUserGetDTO(userGetDTO);
        return response1;
    }

    @Override
    public Response1 getUsersById(String userId) {
        Response1 response = new Response1();

        User user =  userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
        UserGetDTO userGetDTO = Mapper.mapUserGetToUserGetDTO(user);
        response.setUserGetDTO(userGetDTO);

        return response;
    }


    @Override
    public Response1 deleteUser(String userId) {
        Response1 response = new Response1();

            userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
            userRepository.deleteById(Long.valueOf(userId));
            response.setMessage("Successfull");
        return response;
    }

    @Override
    public Response1 getUsersProduits(String userId) {
        Response1 response = new Response1();

        User user = userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
        UserProduitDTO userProduitDTO = Mapper.mapUserToUserDTOPlusUserProduitsAndCategorie(user);
        // response.setMessage("Successfull");
        response.setUserProduitDto(userProduitDTO);

        return response;
    }

//    @Override
//    public Response1 getUserCommandes(String userId) {
//        Response1 response = new Response1();
//
//            User user = userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
//        UserCommandeDTO userCommandeDTO = Mapper.mapUserToUserDTOPlusCommandes(user);
//            response.setUserCommandeDTO(userCommandeDTO );
//        return response;
//    }

    @Override
    public Response1 updateUser(Long userId, String fullName, String email, String phone) {
        Response1 response = new Response1();

            User user =  userRepository.findById(userId).orElseThrow(() -> new OurExeption("User not found"));
            if (fullName != null) user.setFullName(fullName);
            if (email != null) user.setEmail(email);
            if (phone != null) user.setPhone(phone);

            User updateUser =userRepository.save(user);
        UserGetDTO userDTO = Mapper.mapUserGetToUserGetDTO(updateUser);

            //response.setMessage("successful");
            response.setUserGetDTO(userDTO);

        return response;
    }

    @Override
    public User getAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
    }


}

