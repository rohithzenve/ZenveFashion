package com.zenve.fashion.entity;



import java.security.SecureRandom;
import java.util.Base64;

public class GenerateJwtKey {

    public static void main(String[] args) {

        // Generate 256-bit (32 bytes) secure random key
        byte[] key = new byte[32];

        SecureRandom secureRandom = new SecureRandom();
        secureRandom.nextBytes(key);

        // Convert to Base64
        String secretKey = Base64.getEncoder()
                .encodeToString(key);

        System.out.println("Generated JWT Secret Key:");
        System.out.println(secretKey);
    }
}
