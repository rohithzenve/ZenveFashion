package com.zenve.fashion.dto;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
public record OrderItemRequest(
    @NotBlank String productId,
    @NotBlank String size,
    String color,
    @Min(1) int quantity
) {}
