package com.zenve.fashion.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateProfileRequest {
    @Size(max = 150)
    private String fullName;

    @Pattern(regexp = "^[0-9]{10,15}$")
    private String phone;

    private String profileImage;
}
