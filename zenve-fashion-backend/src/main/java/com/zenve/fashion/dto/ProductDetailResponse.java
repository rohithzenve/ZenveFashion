package com.zenve.fashion.dto;

import com.fasterxml.jackson.annotation.JsonRawValue;
import com.zenve.fashion.entity.Product;
import com.zenve.fashion.service.Slugs;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ProductDetailResponse(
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
        LocalDate createdAt,
        @JsonRawValue String images,
        String description,
        @JsonRawValue String colors,
        @JsonRawValue String humanSizes,
        @JsonRawValue String petSizes,
        @JsonRawValue String petCuts,
        @JsonRawValue String highlights,
        String fabric,
        String pattern,
        String occasion,
        Boolean freeDelivery,
        Boolean codAvailable,
        Integer estimatedDeliveryDays,
        String returnPolicy
) {

    private static final String EMPTY_LIST = "[]";

    public static ProductDetailResponse from(Product product) {
        return new ProductDetailResponse(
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
                product.getCreatedAt() == null ? null : product.getCreatedAt().toLocalDate(),
                listOrEmpty(product.getImageUrls()),
                product.getDescription(),
                listOrEmpty(product.getColors()),
                listOrEmpty(product.getHumanSizes()),
                listOrEmpty(product.getPetSizes()),
                listOrEmpty(product.getPetCuts()),
                listOrEmpty(product.getHighlights()),
                product.getFabric(),
                product.getPattern(),
                product.getOccasion(),
                product.getFreeDelivery(),
                product.getCodAvailable(),
                product.getEstimatedDeliveryDays(),
                product.getReturnPolicy()
        );
    }

    private static String listOrEmpty(String json) {
        return json == null ? EMPTY_LIST : json;
    }
}
