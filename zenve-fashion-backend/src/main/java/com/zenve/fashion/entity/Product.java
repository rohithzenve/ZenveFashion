
package com.zenve.fashion.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import tools.jackson.databind.JsonNode;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
public class Product {

    @Id
    @Column(name = "product_id", length = 20, nullable = false)
    private String productId;

    @Column(name = "listing_id", length = 20, nullable = false, unique = true)
    private String listingId;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 60)
    private String brand;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "audience_type", nullable = false, length = 30)
    private String audienceType;

    @Column(name = "twin_for", length = 20)
    private String twinFor;

    @Column(name = "pet_type", length = 20)
    private String petType;

    @Column(nullable = false, length = 30)
    private String tab;

    @Column(nullable = false, length = 30)
    private String category;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "JSON", nullable = false)
    private JsonNode tags;

    @Column(length = 30)
    private String badge;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal mrp;

    @Column(name = "selling_price", nullable = false,
            precision = 10, scale = 2)
    private BigDecimal sellingPrice;

    @Column(name = "discount_percentage",
            precision = 5, scale = 2, nullable = false)
    private BigDecimal discountPercentage = BigDecimal.ZERO;

    @Column(length = 3, nullable = false)
    private String currency = "INR";

    @Column(name = "offer_tag", length = 60)
    private String offerTag;

    @Column(name = "rating_average", precision = 2, scale = 1,
            nullable = false)
    private BigDecimal ratingAverage = BigDecimal.ZERO;

    @Column(name = "total_ratings", nullable = false)
    private Integer totalRatings = 0;

    @Column(name = "total_reviews", nullable = false)
    private Integer totalReviews = 0;

    @Column(name = "rating_5_count", nullable = false)
    private Integer rating5Count = 0;

    @Column(name = "rating_4_count", nullable = false)
    private Integer rating4Count = 0;

    @Column(name = "rating_3_count", nullable = false)
    private Integer rating3Count = 0;

    @Column(name = "rating_2_count", nullable = false)
    private Integer rating2Count = 0;

    @Column(name = "rating_1_count", nullable = false)
    private Integer rating1Count = 0;

    @Column(length = 40)
    private String color;

    @Column(name = "color_hex", length = 7)
    private String colorHex;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "JSON")
    private JsonNode colors;

    @Column(name = "color_count", nullable = false)
    private Integer colorCount = 1;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "JSON", nullable = false)
    private JsonNode sizes;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "human_sizes", columnDefinition = "JSON")
    private JsonNode humanSizes;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "pet_sizes", columnDefinition = "JSON")
    private JsonNode petSizes;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "pet_cuts", columnDefinition = "JSON")
    private JsonNode petCuts;

    @Column(length = 100)
    private String fabric;

    @Column(length = 100)
    private String pattern;

    @Column(length = 100)
    private String occasion;

    @Column(name = "ideal_for", length = 100)
    private String idealFor;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "JSON")
    private JsonNode highlights;

    @Column(name = "is_twinning_set", nullable = false)
    private Boolean isTwinningSet = false;

    @Column(name = "twin_pair_id", length = 30)
    private String twinPairId;

    @Column(name = "thumbnail_url", length = 500, nullable = false)
    private String thumbnailUrl;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "image_urls", columnDefinition = "JSON", nullable = false)
    private JsonNode imageUrls;

    @Column(name = "seller_name", length = 60, nullable = false)
    private String sellerName;

    @Column(name = "seller_rating", precision = 2, scale = 1)
    private BigDecimal sellerRating;

    @Column(name = "assured_badge", nullable = false)
    private Boolean assuredBadge = false;

    @Column(name = "free_delivery", nullable = false)
    private Boolean freeDelivery = false;

    @Column(name = "estimated_delivery_days")
    private Integer estimatedDeliveryDays;

    @Column(name = "cod_available", nullable = false)
    private Boolean codAvailable = false;

    @Column(name = "return_policy", length = 100)
    private String returnPolicy;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;
}
