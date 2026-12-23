package com.zenve.fashion.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import java.math.BigDecimal;
import java.util.List;

public final class CartDtos {

    private CartDtos() {
    }

    public record AddCartItemRequest(
            @NotNull Long variantId,
            @NotNull @Min(1) Integer quantity,
            @Pattern(regexp = "XS|S|M|L|XL|XXL", message = "must be XS, S, M, L, XL or XXL") String ownerSize,
            Long petId,
            @Pattern(regexp = "[MF]", message = "must be M or F") String petGender,
            @Pattern(regexp = "XS|S|M|L", message = "must be XS, S, M or L") String petSize
    ) {
    }

    public record UpdateCartItemRequest(@NotNull @Min(1) Integer quantity) {
    }

    public record CartItemResponse(
            Long itemId,
            String productId,
            String title,
            String thumbnailUrl,
            Long variantId,
            String size,
            int quantity,
            BigDecimal unitPrice,
            BigDecimal lineTotal,
            String ownerSize,
            Long petId,
            String petGender,
            String petSize,
            boolean inStock,
            String brand,
            String color
    ) {
    }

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

    public record CartResponse(Long userId, List<CartItemResponse> items, CartSummaryResponse summary) {
    }
}
