package com.zenve.fashion.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "product_variants")
@Getter
@Setter
@NoArgsConstructor
public class ProductVariant {

    @Id
    @Column(name = "variant_id")
    private Long variantId;

    @Column(name = "product_id")
    private String productId;

    @Column(name = "color_id")
    private Long colorId;

    @Column(name = "size")
    private String size;

    @Column(name = "sku")
    private String sku;

    @Column(name = "active")
    private Boolean active;
}
