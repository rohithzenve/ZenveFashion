package com.zenve.fashion.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateBookingRequest(
        Long slotId,
        @Size(min = 1, max = 100) String customerName,
        @Pattern(regexp = "[6-9][0-9]{9}", message = "must be a 10 digit mobile number") String phone,
        @Size(max = 255) String remarks
) {
}
