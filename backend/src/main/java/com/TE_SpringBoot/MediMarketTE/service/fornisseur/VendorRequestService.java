package com.TE_SpringBoot.MediMarketTE.service.fornisseur;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.entities.VendorKyc;
import com.TE_SpringBoot.MediMarketTE.dao.entities.VendorRequest;
import com.TE_SpringBoot.MediMarketTE.dao.repository.VendorRequestRepository;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.user.admin.VendorKycDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.admin.VendorRequestAdminDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur.VendorDecisionDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur.VendorRequestCreateDTO;
import com.TE_SpringBoot.MediMarketTE.dto.user.fornisseur.VendorStatusView;
import com.TE_SpringBoot.MediMarketTE.enums.Role;
import com.TE_SpringBoot.MediMarketTE.enums.VendorStatus;
import com.TE_SpringBoot.MediMarketTE.enums.VendorType;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;


@Service
@RequiredArgsConstructor
public class VendorRequestService {

    private final VendorRequestRepository vendorRequestRepository;
    private final IUserService userService;
    private final FileStorageService fileStorageService;

    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    // --- petit helper pour éviter NPE à l’upload
    private String saveNullable(MultipartFile f) {
        return f == null ? null : fileStorageService.save(f);
    }

    public Response1 requestVendorRole(VendorRequestCreateDTO dto,
                                       MultipartFile cinRecto,
                                       MultipartFile cinVerso,
                                       MultipartFile patente,
                                       MultipartFile rcDoc,
                                       MultipartFile iceDoc,
                                       MultipartFile autre) {

        User user = userService.getAuthenticatedUser();

        boolean hasOpen = vendorRequestRepository.existsByUserAndStatusIn(
                user, List.of(VendorStatus.PENDING, VendorStatus.UNDER_REVIEW)
        );
        if (hasOpen) throw new OurExeption("Vous avez déjà une demande en cours de traitement.");

        // validations
        if (dto.getVendorType() == null) {
            throw new OurExeption("Le type de vendeur est obligatoire (ENTREPRISE ou PARTICULIER).");
        }

        if (dto.getVendorType() == VendorType.ENTREPRISE) {
            if (isBlank(dto.getCompanyName()))
                throw new OurExeption("Nom de l'entreprise obligatoire pour un vendeur ENTREPRISE.");
            if (isBlank(dto.getIce()))
                throw new OurExeption("ICE obligatoire pour un vendeur ENTREPRISE.");
            if (isBlank(dto.getRc()))
                throw new OurExeption("RC obligatoire pour un vendeur ENTREPRISE.");

            if (patente == null) throw new OurExeption("Patente (fichier) obligatoire pour un vendeur ENTREPRISE.");
            if (rcDoc == null)   throw new OurExeption("Document RC obligatoire pour un vendeur ENTREPRISE.");
            if (iceDoc == null)  throw new OurExeption("Document ICE obligatoire pour un vendeur ENTREPRISE.");
        } else {
            if (cinRecto == null || cinVerso == null)
                throw new OurExeption("CIN recto/verso obligatoires pour un vendeur PARTICULIER.");
        }

        // build KYC
        VendorKyc kyc = VendorKyc.builder()
                .cinRectoUrl(saveNullable(cinRecto))
                .cinVersoUrl(saveNullable(cinVerso))
                .patenteUrl(saveNullable(patente))
                .rcUrl(saveNullable(rcDoc))
                .iceDocUrl(saveNullable(iceDoc))
                .autreDocUrl(saveNullable(autre))
                .build();

        VendorRequest request = VendorRequest.builder()
                .user(user)
                .vendorType(dto.getVendorType())
                .companyName(dto.getCompanyName())
                .companyAddress(dto.getCompanyAddress())
                .website(dto.getWebsite())
                .ice(dto.getIce())
                .rc(dto.getRc())
                .kyc(kyc)
                .status(VendorStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        vendorRequestRepository.save(request);

        Response1 res = new Response1();
        res.setMessage("Votre demande fournisseur a été envoyée et est en attente de vérification.");
        return res;
    }

    public List<VendorRequestAdminDTO> getAllForAdmin() {
        List<VendorRequest> list = vendorRequestRepository.findAllWithUserAndKycOrderByCreatedAtDesc();
        return list.stream().map(this::toAdminDTO).toList();
    }

    public VendorRequest getById(Long id) {
        return vendorRequestRepository.findById(id)
                .orElseThrow(() -> new OurExeption("Demande introuvable"));
    }

    public Response1 setStatus(Long requestId, VendorDecisionDTO decision, Long adminId) {
        VendorRequest req = getById(requestId);
        if (decision.getStatus() == null) throw new OurExeption("Statut invalide");

        switch (decision.getStatus()) {
            case UNDER_REVIEW -> {
                if (req.getStatus() != VendorStatus.PENDING)
                    throw new OurExeption("Seules les demandes PENDING peuvent passer en UNDER_REVIEW.");
                req.setStatus(VendorStatus.UNDER_REVIEW);
            }
            case APPROVED -> {
                if (req.getStatus() != VendorStatus.UNDER_REVIEW && req.getStatus() != VendorStatus.PENDING)
                    throw new OurExeption("La demande doit être PENDING ou UNDER_REVIEW pour être approuvée.");
                req.setStatus(VendorStatus.APPROVED);
                User u = req.getUser();
                u.setRole(Role.FOURNISSEUR);
                userService.updateUser(u.getId(), u.getFullName(), u.getEmail(), u.getPhone(), null, null);
            }
            case REJECTED -> {
                if (isBlank(decision.getAdminNote()))
                    throw new OurExeption("Motif de rejet obligatoire.");
                req.setStatus(VendorStatus.REJECTED);
            }
            default -> throw new OurExeption("Transition non prise en charge.");
        }

        req.setAdminNote(decision.getAdminNote());
        req.setReviewedAt(LocalDateTime.now());
        req.setReviewedByAdminId(adminId);
        vendorRequestRepository.save(req);

        Response1 r = new Response1();
        r.setMessage("Statut mis à jour: " + req.getStatus());
        return r;
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }

    // ------ mapping entity -> DTO admin ------
    private VendorRequestAdminDTO toAdminDTO(VendorRequest vr) {
        var u = vr.getUser();
        var k = vr.getKyc();

        return VendorRequestAdminDTO.builder()
                .id(vr.getId())
                .createdAt(vr.getCreatedAt() != null ? vr.getCreatedAt().format(ISO) : null)
                .reviewedAt(vr.getReviewedAt() != null ? vr.getReviewedAt().format(ISO) : null)
                .reviewedByAdminId(vr.getReviewedByAdminId())

                .userId(u != null ? u.getId() : null)
                .fullName(u != null ? u.getFullName() : null)
                .email(u != null ? u.getEmail() : null)
                .phone(u != null ? u.getPhone() : null)

                .vendorType(vr.getVendorType())
                .companyName(vr.getCompanyName())
                .companyAddress(vr.getCompanyAddress())
                .website(vr.getWebsite())
                .ice(vr.getIce())
                .rc(vr.getRc())

                .status(vr.getStatus())
                .adminNote(vr.getAdminNote())

                .kyc(k == null ? null : VendorKycDTO.builder()
                        .cinRectoUrl(publicUrl(k.getCinRectoUrl()))
                        .cinVersoUrl(publicUrl(k.getCinVersoUrl()))
                        .patenteUrl(publicUrl(k.getPatenteUrl()))
                        .rcUrl(publicUrl(k.getRcUrl()))
                        .iceDocUrl(publicUrl(k.getIceDocUrl()))
                        .autreDocUrl(publicUrl(k.getAutreDocUrl()))
                        .build())
                .build();
    }


    private String toAbsolute(String maybeRelative) {
        if (maybeRelative == null) return null;
        if (maybeRelative.startsWith("http://") || maybeRelative.startsWith("https://")) return maybeRelative;
        return ServletUriComponentsBuilder.fromCurrentContextPath()
                .path(maybeRelative)
                .build()
                .toUriString();
    }

    //pour le statut
    public VendorStatusView getMyStatus() {
        User user = userService.getAuthenticatedUser();
        var lastReqOpt = vendorRequestRepository.findFirstByUserOrderByCreatedAtDesc(user);
        String status = lastReqOpt.map(vr -> vr.getStatus().name()).orElse("NONE");
        return new VendorStatusView(status);
    }

    private String publicUrl(String relativePath) {
        if (relativePath == null) return null;
        // relativePath ex: "/static/vendor/059f....png"  OU "059f....png"
        String path = relativePath.startsWith("/") ? relativePath : "/static/vendor/" + relativePath;
        return ServletUriComponentsBuilder.fromCurrentContextPath().path(path).toUriString();
    }

}