package com.TE_SpringBoot.MediMarketTE.controller.auth;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.entities.VendorRequest;
import com.TE_SpringBoot.MediMarketTE.dao.repository.VendorRequestRepository;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.user.VendorRequestDTO;
import com.TE_SpringBoot.MediMarketTE.enums.Role;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.VendorRequestService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/vendor")
@RequiredArgsConstructor
public class VendorController {

    private final VendorRequestService vendorRequestService;
    private final VendorRequestRepository vendorRequestRepository;
    private final IUserService userService;

    @GetMapping("/all-vendors")
    //@PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<List<VendorRequestDTO>> getAllRequests() {
        return ResponseEntity.ok(vendorRequestService.getAllRequests());
    }

    @PutMapping("/accept/{userId}")
    //@PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> acceptVendorRequest(@PathVariable Long userId) {
        VendorRequest request = vendorRequestRepository.findByUser_Id(userId)
                .orElseThrow(() -> new OurExeption("Demande introuvable"));

        // Supprimer la demande
        vendorRequestRepository.delete(request);

        // Mettre à jour le rôle de l’utilisateur
        User user = request.getUser();
        user.setRole(Role.FOURNISSEUR);
        userService.updateUser(user.getId(), user.getFullName(), user.getEmail(), user.getPhone(), null, null);

        Response1 response = new Response1();
        response.setMessage("Le rôle de l'utilisateur a été changé à FOURNISSEUR");
        return ResponseEntity.ok(response);
    }


    @PostMapping("/request")
    public ResponseEntity<Response1> becomeVendor() {
        return ResponseEntity.ok(vendorRequestService.requestVendorRole());
    }
}

