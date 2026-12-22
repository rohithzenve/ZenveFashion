package com.zenve.fashion.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.zenve.fashion.entity.OtpVerification;

public interface OtpRepository
extends JpaRepository<OtpVerification, Long> {

Optional<OtpVerification>
findTopByEmailAndVerifiedAtIsNullOrderByCreatedAtDesc(
    String email
);
}