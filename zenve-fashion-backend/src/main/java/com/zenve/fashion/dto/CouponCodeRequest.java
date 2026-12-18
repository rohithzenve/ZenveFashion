package com.zenve.fashion.dto;

import jakarta.validation.constraints.NotBlank;

public record CouponCodeRequest(@NotBlank String couponCode) {
}
