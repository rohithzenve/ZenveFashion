package com.zenve.fashion.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
public class Product {

    @Id
    @Column(name = "product_id")
    private String productId;

    @Column(name = "listing_id")
    private String listingId;

    private String title;
    private String brand;
    private String description;
    private String audienceType;
    private String twinFor;
    private String petType;
    private String tab;
    private String category;

    @Column(columnDefinition = "json")
    private String tags;

    private String badge;
    private BigDecimal mrp;
    private BigDecimal sellingPrice;
    private BigDecimal discountPercentage;
    private String currency;
    private String offerTag;
    private Double ratingAverage;
    private Integer totalRatings;
    private Integer totalReviews;

    @Column(name = "rating_5_count")
    private Integer ratingFiveCount;

    @Column(name = "rating_4_count")
    private Integer ratingFourCount;

    @Column(name = "rating_3_count")
    private Integer ratingThreeCount;

    @Column(name = "rating_2_count")
    private Integer ratingTwoCount;

    @Column(name = "rating_1_count")
    private Integer ratingOneCount;

    private String color;
    private String colorHex;

    @Column(columnDefinition = "json")
    private String colors;

    private Integer colorCount;

    @Column(columnDefinition = "json")
    private String sizes;

    @Column(columnDefinition = "json")
    private String humanSizes;

    @Column(columnDefinition = "json")
    private String petSizes;

    @Column(columnDefinition = "json")
    private String petCuts;

    private String fabric;
    private String pattern;
    private String occasion;
    private String idealFor;

    @Column(columnDefinition = "json")
    private String highlights;

    @Column(name = "is_twinning_set")
    private Boolean twinningSet;

    private String twinPairId;
    private String thumbnailUrl;

    @Column(columnDefinition = "json")
    private String imageUrls;

    private String sellerName;
    private Double sellerRating;
    private Boolean assuredBadge;
    private Boolean freeDelivery;
    private Integer estimatedDeliveryDays;
    private Boolean codAvailable;
    private String returnPolicy;
    @Column(name = "season")
    private String season;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

}



