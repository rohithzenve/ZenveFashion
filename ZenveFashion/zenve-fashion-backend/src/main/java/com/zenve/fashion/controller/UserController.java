package com.zenve.fashion.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import com.zenve.fashion.dto.UpdateProfileRequest;
import com.zenve.fashion.service.UserService;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(
            Authentication authentication) {

        Long userId = Long.valueOf(
            authentication.getName()
        );

        return ResponseEntity.ok(
            userService.getProfile(userId));
    }

    @PutMapping("/me")
    public ResponseEntity<?> updateProfile(
            Authentication authentication,
            @RequestBody UpdateProfileRequest request) {

        Long userId = Long.valueOf(
            authentication.getName()
        );

        return ResponseEntity.ok(
            userService.updateProfile(userId, request));
    }

    @PatchMapping("/deactivate")
    public ResponseEntity<?> deactivate(
            Authentication authentication) {

        Long userId = Long.valueOf(
            authentication.getName()
        );

        userService.deactivateAccount(userId);

        return ResponseEntity.ok(
            "Account deactivated");
    }
}
