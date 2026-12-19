package com.zenve.fashion.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.zenve.fashion.dto.LoginRequest;
import com.zenve.fashion.dto.RefreshRequest;
import com.zenve.fashion.dto.RegisterRequest;
import com.zenve.fashion.dto.VerifyOtpRequest;
import com.zenve.fashion.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @Valid @RequestBody RegisterRequest request) throws Exception {

        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @Valid @RequestBody LoginRequest request) throws Exception {

        authService.login(request.getEmail());

        return ResponseEntity.ok(
            "OTP sent successfully");
    }

    @PostMapping("/verify-login")
    public ResponseEntity<?> verifyLogin(
            @Valid @RequestBody VerifyOtpRequest request) throws Exception {

        return ResponseEntity.ok(
            authService.verifyLogin(request));
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(
            @RequestBody RefreshRequest request) throws Exception {

        return ResponseEntity.ok(
            authService.refreshToken(request));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
            @RequestHeader("Authorization") String token) throws Exception {

        authService.logout(token);

        return ResponseEntity.ok("Logged out successfully");
    }
}
