package com.TE_SpringBoot.MediMarketTE.dao.repository;


import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    boolean existsByEmail(String email);

    Optional<User> findByEmail(String email);
}
