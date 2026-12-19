package com.zenve.fashion.config;


import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.zenve.fashion.entity.User;
import com.zenve.fashion.enums.UserRole;
import com.zenve.fashion.enums.UserStatus;
import com.zenve.fashion.repository.UserRepository;

/** Creates or normalizes the one administrator account at application startup. */
@Component
public class AdminInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final String adminEmail;
    private final String adminName;
    private final String adminPhone;

    public AdminInitializer(
            UserRepository userRepository,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.full-name:Zenve Fashion Admin}") String adminName,
            @Value("${app.admin.phone:}") String adminPhone) {
        this.userRepository = userRepository;
        this.adminEmail = adminEmail.trim().toLowerCase();
        this.adminName = adminName;
        this.adminPhone = adminPhone;
    }

    @Override
    public void run(String... args) {
        userRepository.findAll().stream()
            .filter(user -> user.getRole() == null)
            .forEach(user -> {
                user.setRole(UserRole.USER);
                userRepository.save(user);
            });

        User admin = userRepository.findByEmail(adminEmail).orElse(null);
        Long configuredAdminId = admin == null ? null : admin.getUserId();
        userRepository.findAll().stream()
            .filter(user -> user.getRole() == UserRole.ADMIN
                && (configuredAdminId == null || !user.getUserId().equals(configuredAdminId)))
            .forEach(user -> {
                user.setRole(UserRole.USER);
                userRepository.save(user);
            });
        if (admin == null) {
            admin = User.builder()
                .fullName(adminName)
                .email(adminEmail)
                .phone(adminPhone.isBlank() || userRepository.existsByPhone(adminPhone)
                    ? null : adminPhone)
                .role(UserRole.ADMIN)
                .status(UserStatus.ACTIVE)
                .build();
        } else {
            admin.setRole(UserRole.ADMIN);
            admin.setStatus(UserStatus.ACTIVE);
        }
        userRepository.save(admin);
    }
}
