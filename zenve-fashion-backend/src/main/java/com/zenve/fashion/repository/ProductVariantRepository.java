package com.zenve.fashion.repository;

import com.zenve.fashion.entity.ProductVariant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ProductVariantRepository
        extends JpaRepository<ProductVariant, Long> {

    List<ProductVariant> findByProductIdAndActiveTrue(String productId);

    @Query("SELECT DISTINCT v.size FROM ProductVariant v WHERE v.active = TRUE")
    List<String> findActiveSizes();

    @Query(value = """
        SELECT COUNT(*)
        FROM product_variants
        WHERE product_id = :productId
        """, nativeQuery = true)
    long countVariantsByProductId(@Param("productId") String productId);

    @Query(value = """
        SELECT COUNT(*)
        FROM product_variants
        WHERE product_id = :productId
        AND active = 1
        """, nativeQuery = true)
    long countActiveVariantsByProductId(@Param("productId") String productId);
}