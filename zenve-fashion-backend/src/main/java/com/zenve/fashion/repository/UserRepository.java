package com.zenve.fashion.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.zenve.fashion.entity.User;
import com.zenve.fashion.enums.UserRole;

public interface UserRepository
extends JpaRepository<User, Long> {

Optional<User> findByEmail(String email);

boolean existsByEmail(String email);

    boolean existsByPhone(String phone);

    long countByRole(UserRole role);
}
