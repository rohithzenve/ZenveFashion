package com.zenve.fashion.security;



import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.zenve.fashion.entity.User;

import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    @Value("${app.jwt.secret}")
    private String secret;

    @Value("${app.jwt.access-expiration}")
    private long accessExpiration;

    @Value("${app.jwt.refresh-expiration}")
    private long refreshExpiration;

    private SecretKey getKey() {
        return Keys.hmacShaKeyFor(
            Decoders.BASE64.decode(secret)
        );
    }

    /**
     * Creates an access token for a persisted user.  The user id is kept as
     * the subject for callers that need it, while the email is also included
     * for authentication by JwtAuthFilter.
     */
    public String generateAccessToken(User user) {

        return Jwts.builder()
            .subject(user.getUserId().toString())
            .claim("userId", user.getUserId())
            .claim("email", user.getEmail())
            .claim("role", user.getRole() == null ? "USER" : user.getRole().name())
            .issuedAt(new Date())
            .expiration(new Date(
                System.currentTimeMillis() + accessExpiration))
            .signWith(getKey())
            .compact();
    }

    /** Generates an access token when only the customer's email is available. */
    public String generateAccessToken(String email) {
        return buildEmailToken(email, accessExpiration);
    }

    public String generateRefreshToken(User user) {

        return Jwts.builder()
            .subject(user.getUserId().toString())
            .claim("userId", user.getUserId())
            .claim("email", user.getEmail())
            .claim("role", user.getRole() == null ? "USER" : user.getRole().name())
            .issuedAt(new Date())
            .expiration(new Date(
                System.currentTimeMillis() + refreshExpiration))
            .signWith(getKey())
            .compact();
    }

    /** Generates a refresh token when only the customer's email is available. */
    public String generateRefreshToken(String email) {
        return buildEmailToken(email, refreshExpiration);
    }

    private String buildEmailToken(String email, long expiration) {
        if (email == null || email.isBlank()) {
            throw new IllegalArgumentException("Email must not be blank");
        }

        return Jwts.builder()
            .subject(email)
            .claim("email", email)
            .issuedAt(new Date())
            .expiration(new Date(System.currentTimeMillis() + expiration))
            .signWith(getKey())
            .compact();
    }

    public Long extractUserId(String token) {

        var claims = Jwts.parser()
            .verifyWith(getKey())
            .build()
            .parseSignedClaims(token)
            .getPayload();

        Object userId = claims.get("userId");
        if (userId instanceof Number number) {
            return number.longValue();
        }

        return Long.valueOf(claims.getSubject());
    }

    public String extractEmail(String token) {
        var claims = Jwts.parser()
            .verifyWith(getKey())
            .build()
            .parseSignedClaims(token)
            .getPayload();

        String email = claims.get("email", String.class);
        return email != null ? email : claims.getSubject();
    }

    public long getRefreshExpiration() {
        return refreshExpiration;
    }

    public boolean isValid(String token) {
        try {
            Jwts.parser()
                .verifyWith(getKey())
                .build()
                .parseSignedClaims(token);
            return true;
        } catch (JwtException | IllegalArgumentException ex) {
            return false;
        }
    }

    /** Alias used by the authentication filter and refresh-token service. */
    public boolean isTokenValid(String token) {
        return isValid(token);
    }
}
