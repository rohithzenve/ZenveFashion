
package com.zenve.fashion.dto;

import java.math.BigDecimal;

public record PaymentResponse(
        String paymentReference,
        String razorpayOrderId,
        String keyId,
        BigDecimal amount,
        Integer amountInPaise,
        String currency
) {}
