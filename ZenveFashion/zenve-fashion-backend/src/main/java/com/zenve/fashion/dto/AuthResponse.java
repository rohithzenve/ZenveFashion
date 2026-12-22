package com.zenve.fashion.dto;


import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {

    private String message;
    private String accessToken;
    private String refreshToken;
    private String tokenType;
    private String role;
}
