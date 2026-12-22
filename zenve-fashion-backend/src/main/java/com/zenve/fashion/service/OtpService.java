package com.zenve.fashion.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.zenve.fashion.entity.OtpVerification;
import com.zenve.fashion.entity.User;
import com.zenve.fashion.repository.OtpRepository;
import com.zenve.fashion.repository.UserRepository;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.HexFormat;

@Service
public class OtpService {

    private final OtpRepository otpRepository;
    private final UserRepository userRepository;
    private final JavaMailSender mailSender;

    private final SecureRandom random = new SecureRandom();

    @Value("${app.otp.expiration:300000}")
    private long expirationMinutes;

    @Value("${app.otp.max-attempts}")
    private int maxAttempts;

    public OtpService(
            OtpRepository otpRepository,
            UserRepository userRepository,
            JavaMailSender mailSender) {
        this.otpRepository = otpRepository;
        this.userRepository = userRepository;
        this.mailSender = mailSender;
    }

    private String hash(String value) throws Exception {
        MessageDigest digest =
            MessageDigest.getInstance("SHA-256");

        byte[] result = digest.digest(
            value.getBytes(StandardCharsets.UTF_8)
        );

        return HexFormat.of().formatHex(result);
    }

    @Transactional
    public void sendOtp(String email) throws Exception {

        User user = userRepository.findByEmail(email)
            .orElse(null);

        // Invalidate previous outstanding OTPs
        otpRepository
            .findTopByEmailAndVerifiedAtIsNullOrderByCreatedAtDesc(email)
            .ifPresent(oldOtp -> {
                oldOtp.setExpiresAt(LocalDateTime.now());
                otpRepository.save(oldOtp);
            });

        String otp = String.format(
            "%06d", random.nextInt(1_000_000)
        );

        OtpVerification entity = OtpVerification.builder()
            .user(user)
            .email(email)
            .otpHash(hash(otp))
            .expiresAt(
                LocalDateTime.now().plusSeconds(expirationMinutes / 1000)
            )
            .attempts(0)
            .build();

        otpRepository.save(entity);

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject(" Login OTP");
        message.setText(
            "Your  OTP is: " + otp +
            "\nValid for " + Math.max(1, expirationMinutes / 60000) + " minutes."
        );

        mailSender.send(message);
    }

    
    
    @Transactional
    public void resendOtp(String email) throws Exception {

        userRepository.findByEmail(email)
            .orElseThrow(() ->
                new RuntimeException("Registered user not found")
            );

        sendOtp(email);
    }
       @Transactional
    public boolean verifyOtp(String email, String otp)
            throws Exception {

        OtpVerification entity = otpRepository
            .findTopByEmailAndVerifiedAtIsNullOrderByCreatedAtDesc(email)
            .orElseThrow(() ->
                new RuntimeException("OTP not found")
            );

        if (entity.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("OTP expired");
        }

        if (entity.getAttempts() >= maxAttempts) {
            throw new RuntimeException("Maximum attempts exceeded");
        }

        entity.setAttempts(entity.getAttempts() + 1);

        if (!MessageDigest.isEqual(
                entity.getOtpHash().getBytes(StandardCharsets.UTF_8),
                hash(otp).getBytes(StandardCharsets.UTF_8))) {

            otpRepository.save(entity);
            throw new RuntimeException("Invalid OTP");
        }

        entity.setVerifiedAt(LocalDateTime.now());
        otpRepository.save(entity);

        return true;
    }
}