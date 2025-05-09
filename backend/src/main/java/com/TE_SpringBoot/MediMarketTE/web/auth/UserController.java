package com.TE_SpringBoot.MediMarketTE.web.auth;

import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private IUserService userService;

    @GetMapping("/all")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> getAllUsers() {
        Response response = userService.getAllUsers();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

//    @GetMapping("/get-by-id/{userId}")
//    public ResponseEntity<Response> getUserById(@PathVariable("userId") String userId) {
//        Response response = userService.getUsersById(userId);
//        return ResponseEntity.status(response.getStatusCode()).body(response);
//    }

    @DeleteMapping("/delete/{userId}")
    public ResponseEntity<Response> deleteUser(@PathVariable("userId") String userId) {
        Response response = userService.deleteUser(userId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/get-info")
    public ResponseEntity<Response> getMyInfo() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        Response response = userService.getMyInfo(email);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/get-user-produits/{userId}")
//    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> getUsersProduits(@PathVariable("userId") String userId) {
        Response response = userService.getUsersProduits(userId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }


    @GetMapping("/user-by-Commandes/{userId}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> getUserCommandes(@PathVariable String userId) {
        Response response = userService.getUserCommandes(userId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }


    @PutMapping("/update/{userId}")
    //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> updateUser(@PathVariable Long userId,
                                                    @RequestParam(value = "fullName", required = false)String fullName,
                                                    @RequestParam(value = "email", required = false)String email,
                                                    @RequestParam(value = "phone", required = false)String phone) {

        Response response = userService.updateUser(userId, fullName, email, phone);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
