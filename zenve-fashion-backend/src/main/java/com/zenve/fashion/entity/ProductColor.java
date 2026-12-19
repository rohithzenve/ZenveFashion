package com.zenve.fashion.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "product_colors")
@Getter
@Setter
@NoArgsConstructor
public class ProductColor {

    @Id
    private Long colorId;

    private String colorHex;
    private String colorName;
    private String productId;
}
