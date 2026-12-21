package com.zenve.fashion.dto;



public record PaymentVerificationRequest(
        String paymentReference,
        String razorpayOrderId,
        String razorpayPaymentId,
        String razorpaySignature
) {}