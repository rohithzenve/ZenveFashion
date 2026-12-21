package com.zenve.fashion.dto;

import com.zenve.fashion.entity.Product;
import com.zenve.fashion.service.Slugs;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ProductSummaryResponse(
        String id,
        String name,
        String brand,
        String image,
        BigDecimal price,
        BigDecimal mrp,
        BigDecimal discountPercent,
        String badge,
        String category,
        String audience,
        String twinFor,
        String petType,
        Integer colourCount,
        Double rating,
        Integer totalRatings,
        Boolean freeDelivery,
        LocalDate createdAt
) {

    public static ProductSummaryResponse from(Product product) {
        return new ProductSummaryResponse(
                product.getProductId(),
                product.getTitle(),
                product.getBrand(),
                product.getThumbnailUrl(),
                product.getSellingPrice(),
                product.getMrp(),
                product.getDiscountPercentage(),
                product.getBadge(),
                Slugs.of(product.getCategory()),
                product.getAudienceType(),
                product.getTwinFor(),
                product.getPetType(),
                product.getColorCount(),
                product.getRatingAverage(),
                product.getTotalRatings(),
                product.getFreeDelivery(),
                product.getCreatedAt() == null ? null : product.getCreatedAt().toLocalDate()
        );
    }
}
