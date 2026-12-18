package com.zenve.fashion.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

import java.time.LocalDateTime;
import java.math.BigDecimal;

public record CreateCouponRequest(
        @NotBlank String couponCode,
        @NotNull @Pattern(regexp = "PERCENTAGE|FIXED", message = "must be PERCENTAGE or FIXED") String discountType,
        @NotNull @Positive BigDecimal discountValue,
        @NotNull @PositiveOrZero BigDecimal minimumOrderAmount,
        @NotNull @Positive BigDecimal maximumDiscount,
        @NotNull LocalDateTime expiryDate,
        @NotNull @Min(1) Integer usageLimit
) {
}
