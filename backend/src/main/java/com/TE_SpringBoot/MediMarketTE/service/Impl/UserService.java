package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.auth.LoginRequest;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import com.TE_SpringBoot.MediMarketTE.dto.auth.UserDTO;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
import com.TE_SpringBoot.MediMarketTE.enums.Role;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import com.TE_SpringBoot.MediMarketTE.config.JWTService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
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
    public Response register(User user) {
        Response response = new Response();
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
            UserDTO userDTO = Mapper.mapUserToUserDTO(saveUser);
            response.setStatusCode(200);
            response.setUser(userDTO);

        }catch (OurExeption e){
            response.setStatusCode(400);
            response.setMessage(e.getMessage());

        } catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Registration" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response login(LoginRequest loginRequest) {
        Response response = new Response();

        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));
            var user = userRepository.findByEmail(loginRequest.getEmail()).orElseThrow(() -> new OurExeption("User not found"));

            var token = jwtService.generateToken(user);
            response.setStatusCode(200);
            response.setToken(token);
            response.setRole(user.getRole().name());
            response.setExpirationTime("7 Days");
            response.setMessage("Successfully logged in");

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());

        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Registration" + e.getMessage());
        }
        return response;
    }



    @Override
    public Response getAllUsers() {
        Response response = new Response();

        try {
            List<User> userList = userRepository.findAll();
            List<UserDTO> userDTOList = Mapper.mapUserListToUserListDTO(userList);
            response.setStatusCode(200);
            response.setMessage("Successfully retrieved all users");
            response.setUserList(userDTOList);

        }catch (OurExeption e){
            response.setStatusCode(500);
            response.setMessage("Error Getting All Users" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getUsersProduits(String userId) {
        Response response = new Response();

        try {
            User user = userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
            UserDTO userDTO = Mapper.mapUserToUserDTOPlusUserProduitsAndCategorie(user);
            response.setStatusCode(200);
            response.setMessage("Successfull");
            response.setUser(userDTO);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());

        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Getting All Users" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response deleteUser(String userId) {
        Response response = new Response();

        try {
            userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
            userRepository.deleteById(Long.valueOf(userId));
            response.setStatusCode(200);
            response.setMessage("Successfull");

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());

        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Getting All Users" + e.getMessage());
        }
        return response;
    }

//    @Override
//    public Response getUsersById(String userId) {
//        Response response = new Response();
//
//        try {
//            User user =  userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
//            UserDTO userDTO = Mapper.mapUserToUserDTO(user);
//            response.setStatusCode(200);
//            response.setMessage("Successfull");
//            response.setUser(userDTO);
//
//        }catch (OurExeption e){
//            response.setStatusCode(404);
//            response.setMessage(e.getMessage());
//
//        }catch (Exception e){
//            response.setStatusCode(500);
//            response.setMessage("Error Getting All Users" + e.getMessage());
//        }
//        return response;
//    }
//
//    @Override
//    public Response getMyInfo(String email) {
//        Response response = new Response();
//
//        try {
//            User user =  userRepository.findByEmail(email).orElseThrow(() -> new OurExeption("User not found"));
//            UserDTO userDTO = Mapper.mapUserToUserDTO(user);
//            response.setStatusCode(200);
//            response.setMessage("Successfull");
//            response.setUser(userDTO);
//
//        }catch (OurExeption e){
//            response.setStatusCode(404);
//            response.setMessage(e.getMessage());
//
//        }catch (Exception e){
//            response.setStatusCode(500);
//            response.setMessage("Error Getting  User" + e.getMessage());
//        }
//        return response;
//    }

    @Override
    public Response getUserCommandes(String userId) {
        Response response = new Response();

        try {
            User user = userRepository.findById(Long.valueOf(userId)).orElseThrow(() -> new OurExeption("User not found"));
            UserDTO userDTO = Mapper.mapUserToUserDTOPlusCommandes(user);
            response.setStatusCode(200);
            response.setMessage("successful");
            response.setUser(userDTO);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }
        catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error adding Categorie" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response updateUser(Long userId, String fullName, String email, String phone) {
        Response response = new Response();

        try {
            User user =  userRepository.findById(userId).orElseThrow(() -> new OurExeption("User not found"));
            if (fullName != null) user.setFullName(fullName);
            if (email != null) user.setEmail(email);
            if (phone != null) user.setPhone(phone);

            User updateUser =userRepository.save(user);
            UserDTO userDTO = Mapper.mapUserToUserDTO(updateUser);

            response.setStatusCode(200);
            response.setMessage("successful");
            response.setUser(userDTO);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }
        catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error adding Categorie" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getMyInfo(String email) {
        Response response = new Response();

        try {
            User user =  userRepository.findByEmail(email).orElseThrow(() -> new OurExeption("You Are Not Connected Yet"));
            UserDTO userDTO = Mapper.mapUserToUserDTO(user);
            response.setStatusCode(200);
            response.setMessage("Successfull");
            response.setUser(userDTO);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());

        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Getting  User" + e.getMessage());
        }
        return response;
    }
}

