package com.zenve.fashion.dto;

import java.math.BigDecimal;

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
        boolean inStock
) {
}
