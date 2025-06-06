package com.TE_SpringBoot.MediMarketTE.service;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.entities.VendorRequest;
import com.TE_SpringBoot.MediMarketTE.dao.repository.VendorRequestRepository;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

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
}

