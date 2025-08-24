package com.TE_SpringBoot.MediMarketTE.controller.auth;

import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.user.admin.VendorRequestAdminDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur.VendorDecisionDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur.VendorRequestCreateDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur.VendorStatusView;
import com.TE_SpringBoot.MediMarketTE.enums.VendorStatus;
import com.TE_SpringBoot.MediMarketTE.service.fornisseur.VendorRequestService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;


@RestController
@RequestMapping("/vendor")
@RequiredArgsConstructor
public class VendorController {

    private final VendorRequestService vendorRequestService;
    private final IUserService userService;

    @PostMapping(value = "/request", consumes = {"multipart/form-data"})
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Response1> becomeVendor(
            @RequestPart("data") VendorRequestCreateDTO data,
            @RequestPart(name = "cinRecto", required = false) MultipartFile cinRecto,
            @RequestPart(name = "cinVerso", required = false) MultipartFile cinVerso,
            @RequestPart(name = "patente", required = false) MultipartFile patente,
            @RequestPart(name = "rc", required = false) MultipartFile rc,
            @RequestPart(name = "iceDoc", required = false) MultipartFile iceDoc,
            @RequestPart(name = "autre", required = false) MultipartFile autre
    ) {
        return ResponseEntity.ok(
                vendorRequestService.requestVendorRole(data, cinRecto, cinVerso, patente, rc, iceDoc, autre)
        );
    }

    @GetMapping("/requests")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<List<VendorRequestAdminDTO>> getAll() {
        return ResponseEntity.ok(vendorRequestService.getAllForAdmin());
    }

    @GetMapping("/requests/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<VendorRequestAdminDTO> getOne(@PathVariable Long id) {
        // on mappe pour être cohérent avec la liste
        var vr = vendorRequestService.getById(id);
        // petit mapping local pour réutiliser la logique (ou expose une méthode dédiée)
        return ResponseEntity.ok(
                vendorRequestService.getAllForAdmin()
                        .stream().filter(d -> d.getId().equals(id)).findFirst()
                        .orElseThrow(() -> new RuntimeException("Demande introuvable"))
        );
    }

    @PutMapping("/requests/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> setStatus(@PathVariable Long id,
                                               @RequestBody VendorDecisionDTO decision) {
        Long adminId = userService.getAuthenticatedUser().getId();
        return ResponseEntity.ok(vendorRequestService.setStatus(id, decision, adminId));
    }

    // Raccourcis
    @PutMapping("/requests/{id}/approve")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> approve(@PathVariable Long id) {
        VendorDecisionDTO d = new VendorDecisionDTO();
        d.setStatus(VendorStatus.APPROVED);
        return setStatus(id, d);
    }

    @PutMapping("/requests/{id}/reject")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> reject(@PathVariable Long id, @RequestBody VendorDecisionDTO d) {
        d.setStatus(VendorStatus.REJECTED);
        return setStatus(id, d);
    }

    /** Statut vendeur du user connecté : "NONE" | PENDING | UNDER_REVIEW | APPROVED | REJECTED */
    @GetMapping("/my-status")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<VendorStatusView> myStatus() {
        return ResponseEntity.ok(vendorRequestService.getMyStatus());
    }

}