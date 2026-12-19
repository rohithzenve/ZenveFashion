package com.zenve.fashion.dto;



import com.zenve.fashion.enums.AddressType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AddressRequest {

    @NotBlank
    @Size(max = 100)
    private String fullName;

    @NotBlank
    @Pattern(regexp = "^[0-9]{10,15}$")
    private String phone;

    @NotBlank
    @Size(max = 255)
    private String addressLine1;

    @Size(max = 255)
    private String addressLine2;

    @NotBlank
    @Pattern(regexp = "^[0-9]{5,10}$")
    private String pincode;

    @NotBlank
    private String city;

    @NotBlank
    private String state;

    @NotNull
    private AddressType addressType;

    private Boolean isDefault;
}
