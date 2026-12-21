package com.zenve.fashion.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

import com.zenve.fashion.enums.AddressType;

@Data
@Builder
public class AddressResponse {
    private Long addressId;
    private String fullName;
    private String phone;
    private String addressLine1;
    private String addressLine2;
    private String pincode;
    private String city;
    private String state;
    private AddressType addressType;
    private Boolean isDefault;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
