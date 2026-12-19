package com.zenve.fashion.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.zenve.fashion.entity.RefreshToken;

import java.util.Optional;

public interface RefreshTokenRepository
        extends JpaRepository<RefreshToken, Long> {

    Optional<RefreshToken> findByTokenHashAndRevokedAtIsNull(
        String tokenHash
    );
}