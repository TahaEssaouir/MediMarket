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
import com.TE_SpringBoot.MediMarketTE.service.EmailService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import com.TE_SpringBoot.MediMarketTE.config.JWTService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.panier.ICartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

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
    @Autowired
    private ICartService cartService;

    @Autowired
    private EmailService emailService;


    @Override
    public Response1 register(User user) {
        Response1 response = new Response1();
        try {
            if (user.getRole() == null) {
                user.setRole(Role.USER);
            }

            if (userRepository.existsByEmail(user.getEmail())) {
                throw new OurExeption(user.getEmail() + " is already registered");
            }

            user.setPassword(passwordEncoder.encode(user.getPassword()));
            User savedUser = userRepository.save(user);

            //  Ajoute automatiquement un panier
            cartService.initializeNewCart(savedUser);

            RegisterUserDto registerUserDto = Mapper.mapRegisterUserDtoToRegisterUserDto(savedUser);
            response.setRegisterUserDto(registerUserDto);

        } catch (OurExeption e) {
            response.setMessage(e.getMessage());
        } catch (Exception e) {
            response.setMessage("Error Registration: " + e.getMessage());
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
        response.setRole(user.getRole().name());
        response.setExpirationDate(jwtService.getExpirationDate());
        response.setMessage("Successfully logged in");


        return response;
    }

    @Override
    public ResponseEntity<?> forgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new OurExeption("Email non trouvé"));

        String token = UUID.randomUUID().toString();
        user.setResetToken(token);
        user.setResetTokenExpiration(LocalDateTime.now().plusMinutes(15));
        userRepository.save(user);

        // Envoie réel de l'e-mail
        emailService.sendResetPasswordEmail(user.getEmail(), token);

        return ResponseEntity.ok("Un e-mail de réinitialisation a été envoyé.");
    }


    @Override
    public ResponseEntity<?> resetPassword(String token, String newPassword) {
        User user = userRepository.findAll().stream()
                .filter(u -> token.equals(u.getResetToken()) && u.getResetTokenExpiration() != null && u.getResetTokenExpiration().isAfter(LocalDateTime.now()))
                .findFirst()
                .orElseThrow(() -> new OurExeption("Token invalide ou expiré"));

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetToken(null);
        user.setResetTokenExpiration(null);
        userRepository.save(user);

        return ResponseEntity.ok("Mot de passe réinitialisé avec succès");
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

    @Override
    public Response1 updateUser(Long userId, String fullName, String email, String phone, String password, String oldPassword) {
        Response1 response = new Response1();

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new OurExeption("User not found"));

        if (fullName != null) user.setFullName(fullName);
        if (email != null) user.setEmail(email);
        if (phone != null) user.setPhone(phone);

        // ➕ Vérification ancien mot de passe si changement
        if (password != null && !password.isBlank()) {
            if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
                throw new OurExeption("L'ancien mot de passe est incorrect");
            }
            user.setPassword(passwordEncoder.encode(password));
        }

        User updateUser = userRepository.save(user);
        UserGetDTO userDTO = Mapper.mapUserGetToUserGetDTO(updateUser);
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

    //    @Override
//    public Response1 getUserCommandes(String userId) {//        Response1 response = new Response1();
//
//            User user = userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
//        UserCommandeDTO userCommandeDTO = Mapper.mapUserToUserDTOPlusCommandes(user);
//            response.setUserCommandeDTO(userCommandeDTO );
//        return response;
//    }



