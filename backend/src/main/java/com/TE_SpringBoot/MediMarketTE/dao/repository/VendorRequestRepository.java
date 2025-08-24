package com.TE_SpringBoot.MediMarketTE.dao.repository;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.entities.VendorRequest;
import com.TE_SpringBoot.MediMarketTE.enums.VendorStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Collection;
import java.util.List;
import java.util.Optional;


public interface VendorRequestRepository extends JpaRepository<VendorRequest, Long> {

    boolean existsByUserAndStatusIn(User user, Collection<VendorStatus> statuses);

    @Query("""
      select vr from VendorRequest vr
      left join fetch vr.user u
      left join fetch vr.kyc k
      order by vr.createdAt desc
    """)
    List<VendorRequest> findAllWithUserAndKycOrderByCreatedAtDesc();

    Optional<VendorRequest> findFirstByUserOrderByCreatedAtDesc(User user);

}
