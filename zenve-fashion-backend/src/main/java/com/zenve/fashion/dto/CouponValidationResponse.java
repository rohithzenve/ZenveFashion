package com.zenve.fashion.dto;

import java.math.BigDecimal;

public record CouponValidationResponse(boolean valid, String message, BigDecimal discount) {
}
