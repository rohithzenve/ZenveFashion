package com.zenve.fashion.dto;
import java.math.BigDecimal;
import java.util.List;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
public record CreateOrderRequest(
    @NotBlank String customerName,
    @Email @NotBlank String customerEmail,
    @NotBlank String customerPhone,
    @NotBlank String addressLine1,
    String addressLine2,
    @NotBlank String city,
    @NotBlank String state,
    @NotBlank String postalCode,
    @NotBlank String country,
    @DecimalMin("0.00") BigDecimal shippingAmount,
    @DecimalMin("0.00") BigDecimal discountAmount,
    @NotBlank String paymentMethod,
    @NotEmpty List<@Valid OrderItemRequest> items
) {}
