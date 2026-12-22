package com.zenve.fashion.dto;

import com.zenve.fashion.entity.Product;

import java.math.BigDecimal;

public record SuggestionResponse(
        String productId,
        String title,
        String audience,
        String category,
        BigDecimal sellingPrice,
        String thumbnailUrl
) {

    public static SuggestionResponse from(Product product) {
        return new SuggestionResponse(
                product.getProductId(),
                product.getTitle(),
                product.getAudienceType(),
                product.getCategory(),
                product.getSellingPrice(),
                product.getThumbnailUrl()
        );
    }
}
