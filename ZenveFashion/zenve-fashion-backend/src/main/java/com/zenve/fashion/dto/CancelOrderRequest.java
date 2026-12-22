package com.zenve.fashion.dto;

import jakarta.validation.constraints.NotBlank;

public record CancelOrderRequest(
		@NotBlank String reason) 
{
}
