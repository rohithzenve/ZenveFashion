package com.zenve.fashion.dto;

import java.math.BigDecimal;

public record CartSummaryResponse(
        int itemCount,
        BigDecimal subtotal,
        String couponCode,
        BigDecimal discount,
        BigDecimal deliveryCharge,
        BigDecimal total,
        String couponMessage
) {
}
