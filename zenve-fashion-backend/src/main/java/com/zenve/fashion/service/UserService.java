package com.zenve.fashion.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.zenve.fashion.dto.UpdateProfileRequest;
import com.zenve.fashion.entity.User;
import com.zenve.fashion.enums.UserStatus;
import com.zenve.fashion.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public User getProfile(Long userId) {
        return getUser(userId);
    }

    @Transactional
    public User updateProfile(Long userId, UpdateProfileRequest request) {
        User user = getUser(userId);
        if (request.getFullName() != null && !request.getFullName().isBlank()) {
            user.setFullName(request.getFullName());
        }
        if (request.getPhone() != null && !request.getPhone().isBlank()) {
            user.setPhone(request.getPhone());
        }
        if (request.getProfileImage() != null) {
            user.setProfileImage(request.getProfileImage());
        }
        return userRepository.save(user);
    }

    @Transactional
    public void deactivateAccount(Long userId) {
        User user = getUser(userId);
        user.setStatus(UserStatus.INACTIVE);
        userRepository.save(user);
    }

    private User getUser(Long userId) {
        return userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
