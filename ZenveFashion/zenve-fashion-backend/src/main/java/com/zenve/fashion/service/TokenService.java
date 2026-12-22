package com.zenve.fashion.service;


import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.zenve.fashion.entity.RefreshToken;
import com.zenve.fashion.entity.User;
import com.zenve.fashion.repository.RefreshTokenRepository;
import com.zenve.fashion.repository.UserRepository;
import com.zenve.fashion.security.JwtService;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.LocalDateTime;
import java.util.HexFormat;

@Service
public class TokenService {

    private final RefreshTokenRepository repository;
    private final JwtService jwtService;
    private final UserRepository userRepository;

    public TokenService(
            RefreshTokenRepository repository,
            JwtService jwtService,
            UserRepository userRepository) {
        this.repository = repository;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    private String hash(String token) throws Exception {
        byte[] bytes = MessageDigest.getInstance("SHA-256")
            .digest(token.getBytes(StandardCharsets.UTF_8));

        return HexFormat.of().formatHex(bytes);
    }

    @Transactional
    public String createRefreshToken(User user) throws Exception {

        String token = jwtService.generateRefreshToken(user.getEmail());

        RefreshToken entity = RefreshToken.builder()
            .user(user)
            .tokenHash(hash(token))
            .expiresAt(LocalDateTime.now().plusSeconds(
                jwtService.getRefreshExpiration() / 1000
            ))
            .build();

        repository.save(entity);

        return token;
    }

    @Transactional
    public String refresh(String oldToken) throws Exception {

        if (!jwtService.isTokenValid(oldToken)) {
            throw new RuntimeException("Invalid refresh token");
        }

        String email = jwtService.extractEmail(oldToken);

        RefreshToken stored = repository
            .findByTokenHashAndRevokedAtIsNull(hash(oldToken))
            .orElseThrow(() ->
                new RuntimeException("Refresh token revoked or invalid")
            );

        if (stored.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Refresh token expired");
        }

        stored.setRevokedAt(LocalDateTime.now());
        repository.save(stored);

        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

        return createRefreshToken(user);
    }

    @Transactional
    public void revoke(String token) throws Exception {

        repository.findByTokenHashAndRevokedAtIsNull(hash(token))
            .ifPresent(entity -> {
                entity.setRevokedAt(LocalDateTime.now());
                repository.save(entity);
            });
    }
}
