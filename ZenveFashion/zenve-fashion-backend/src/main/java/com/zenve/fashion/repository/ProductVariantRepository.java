package com.zenve.fashion.repository;

import com.zenve.fashion.entity.ProductVariant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductVariantRepository extends JpaRepository<ProductVariant, Long> {

    List<ProductVariant> findByProductIdAndActiveTrue(String productId);

    @Query("SELECT DISTINCT v.size FROM ProductVariant v WHERE v.active = TRUE")
    List<String> findActiveSizes();
}
