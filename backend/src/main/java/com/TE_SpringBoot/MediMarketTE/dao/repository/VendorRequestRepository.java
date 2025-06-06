package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.entities.VendorRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VendorRequestRepository extends JpaRepository<VendorRequest, Long> {
    Optional<VendorRequest> findByUser_Id(Long userId);


    boolean existsByUser(User user);
}
