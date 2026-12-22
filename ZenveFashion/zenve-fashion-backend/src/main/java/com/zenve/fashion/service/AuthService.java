package com.zenve.fashion.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.zenve.fashion.dto.AuthResponse;
import com.zenve.fashion.dto.RefreshRequest;
import com.zenve.fashion.dto.RegisterRequest;
import com.zenve.fashion.dto.VerifyOtpRequest;
import com.zenve.fashion.entity.User;
import com.zenve.fashion.enums.UserRole;
import com.zenve.fashion.enums.UserStatus;
import com.zenve.fashion.repository.UserRepository;
import com.zenve.fashion.security.JwtService;


@Service
public class AuthService {

    private final UserRepository userRepository;
    private final OtpService otpService;
    private final JwtService jwtService;
    private final TokenService tokenService;

    public AuthService(
            UserRepository userRepository,
            OtpService otpService,
            JwtService jwtService,
            TokenService tokenService) {
        this.userRepository = userRepository;
        this.otpService = otpService;
        this.jwtService = jwtService;
        this.tokenService = tokenService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) throws Exception {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        if (userRepository.existsByPhone(request.getPhone())) {
            throw new RuntimeException("Phone already registered");
        }

        User user = User.builder()
            .fullName(request.getFullName())
            .phone(request.getPhone())
            .email(request.getEmail())
            .profileImage(request.getProfileImage())
            .role(UserRole.USER)
            .status(UserStatus.ACTIVE)
            .build();

        User savedUser = userRepository.save(user);

        // A newly registered active user is logged in immediately.
        return createAuthResponse(savedUser, "Registration successful");
    }

    public void login(String email) throws Exception {

        User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                new RuntimeException("User not registered")
            );

        if (user.getStatus() != UserStatus.ACTIVE) {
            throw new RuntimeException("Account inactive");
        }

        otpService.sendOtp(email);
    }

    @Transactional
    public AuthResponse verify(VerifyOtpRequest request)
            throws Exception {

        otpService.verifyOtp(request.getEmail(), request.getOtp());

        User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() ->
                new RuntimeException("User not found")
            );

        if (user.getStatus() != UserStatus.ACTIVE) {
            throw new RuntimeException("Account inactive");
        }

        return createAuthResponse(user, "Login successful");
    }

    private AuthResponse createAuthResponse(User user, String message)
            throws Exception {
        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = tokenService.createRefreshToken(user);

        return AuthResponse.builder()
            .message(message)
            .accessToken(accessToken)
            .refreshToken(refreshToken)
            .tokenType("Bearer")
            .role(user.getRole() == null ? UserRole.USER.name() : user.getRole().name())
            .build();
    }

    public AuthResponse verifyRegistration(VerifyOtpRequest request)
            throws Exception {
        return verify(request);
    }

    public AuthResponse verifyLogin(VerifyOtpRequest request)
            throws Exception {
        return verify(request);
    }

    @Transactional
    public AuthResponse refreshToken(RefreshRequest request)
            throws Exception {
        String oldToken = request.getRefreshToken();
        String newRefreshToken = tokenService.refresh(oldToken);
        String email = jwtService.extractEmail(oldToken);
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

        return AuthResponse.builder()
            .message("Token refreshed successfully")
            .accessToken(jwtService.generateAccessToken(user.getEmail()))
            .refreshToken(newRefreshToken)
            .tokenType("Bearer")
            .role(user.getRole() == null ? UserRole.USER.name() : user.getRole().name())
            .build();
    }

    public void logout(String authorizationHeader) throws Exception {
        if (authorizationHeader == null || authorizationHeader.isBlank()) {
            return;
        }
        String token = authorizationHeader.startsWith("Bearer ")
            ? authorizationHeader.substring(7)
            : authorizationHeader;
        tokenService.revoke(token);
    }
}
    