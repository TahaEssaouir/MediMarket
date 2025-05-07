package com.TE_SpringBoot.MediMarketTE.service;

import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.findByEmail(username).orElseThrow(() -> new OurExeption("Username/Email Not Found"));
    }
}
