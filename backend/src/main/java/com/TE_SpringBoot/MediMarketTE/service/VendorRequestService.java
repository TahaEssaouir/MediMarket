package com.TE_SpringBoot.MediMarketTE.service;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.entities.VendorRequest;
import com.TE_SpringBoot.MediMarketTE.dao.repository.VendorRequestRepository;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.user.VendorRequestDTO;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VendorRequestService {
    private final VendorRequestRepository vendorRequestRepository;
    private final IUserService userService;

    public Response1 requestVendorRole() {
        User user = userService.getAuthenticatedUser();

        if (vendorRequestRepository.existsByUser(user)) {
            throw new OurExeption("Demande déjà envoyée");
        }

        VendorRequest request = new VendorRequest();
        request.setUser(user);
        vendorRequestRepository.save(request);

        Response1 res = new Response1();
        res.setMessage("Demande envoyée à l’administrateur");
        return res;
    }

    public List<VendorRequestDTO> getAllRequests() {
        List<VendorRequest> requests = vendorRequestRepository.findAll();
        return requests.stream()
                .map(req -> new VendorRequestDTO(
                        req.getId(),
                        req.getCreatedAt().toString(),
                        req.getUser().getId(),
                        req.getUser().getFullName(),
                        req.getUser().getEmail(),
                        req.getUser().getPhone()
                ))
                .toList();
    }


}

