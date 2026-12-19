package com.zenve.fashion.service;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.zenve.fashion.entity.User;
import com.zenve.fashion.enums.UserRole;
import com.zenve.fashion.repository.UserRepository;

@Service
public class CustomUserDetailsService
        implements UserDetailsService {

    private final UserRepository repository;

    public CustomUserDetailsService(UserRepository repository) {
        this.repository = repository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) {

        var user = repository.findByEmail(email)
            .orElseThrow(() ->
                new UsernameNotFoundException("User not found")
            );

        return org.springframework.security.core.userdetails.User
            .withUsername(user.getUserId().toString())
            .password("")
            .authorities("ROLE_" + (user.getRole() == null
                ? UserRole.USER.name() : user.getRole().name()))
            .disabled(user.getStatus().name().equals("INACTIVE"))
            .build();
    }
}
