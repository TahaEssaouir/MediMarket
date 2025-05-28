package com.TE_SpringBoot.MediMarketTE.controller.auth;

import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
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
    public ResponseEntity<Response1> getAllUsers() {
        Response1 response = userService.getAllUsers();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/get-by-id/{userId}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> getUserById(@PathVariable("userId") String userId) {
        Response1 response = userService.getUsersById(userId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/delete/{userId}")
    public ResponseEntity<Response1> deleteUser(@PathVariable("userId") String userId) {
        Response1 response = userService.deleteUser(userId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/get-info")
    public ResponseEntity<Response1> getMyInfo() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        Response1 response = userService.getMyInfo(email);
        return ResponseEntity.ok(response);
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/get-user-produits/{userId}")
    public ResponseEntity<Response1> getUsersProduits(@PathVariable("userId") String userId) {
        Response1 response = userService.getUsersProduits(userId);
        return ResponseEntity.ok(response);
    }

//    @GetMapping("/user-by-Commandes/{userId}")
//    @PreAuthorize("hasAuthority('ADMIN')")
//    public ResponseEntity<Response1> getUserCommandes(@PathVariable String userId) {
//        Response1 response = userService.getUserCommandes(userId);
//        return ResponseEntity.ok(response);
//    }

    @PutMapping("/update/{userId}")
    //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> updateUser(@PathVariable Long userId,
                                                    @RequestParam(value = "fullName", required = false)String fullName,
                                                    @RequestParam(value = "email", required = false)String email,
                                                    @RequestParam(value = "phone", required = false)String phone) {

        Response1 response = userService.updateUser(userId, fullName, email, phone);
        return ResponseEntity.ok(response);
    }
}
