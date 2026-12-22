package com.zenve.fashion.dto;

import jakarta.validation.constraints.NotBlank;

public record PaymentConfirmationRequest(
		@NotBlank String gatewayPaymentId,
		String gatewayName,
		String paymentMethod
		)
{
}
