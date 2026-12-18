package com.zenve.fashion.repository;

import com.zenve.fashion.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProductRepository extends JpaRepository<Product, String> {

    @Query("""
            SELECT p FROM Product p
            WHERE (:category IS NULL OR p.category = :category)
              AND (:audience IS NULL OR p.audienceType = :audience)
              AND (:twinFor IS NULL OR p.twinFor = :twinFor)
              AND (:petType IS NULL OR p.petType = :petType)
              AND (:season IS NULL OR p.season = :season OR p.season = 'All')
              AND (:petCut IS NULL OR p.petCuts LIKE :petCut)
              AND (:availableOnly = FALSE OR EXISTS (
                    SELECT v.variantId FROM ProductVariant v, Inventory i
                    WHERE v.productId = p.productId
                      AND i.variantId = v.variantId
                      AND v.active = TRUE
                      AND i.availableQuantity > 0))
            """)
    Page<Product> findByFilters(
            @Param("category") String category,
            @Param("audience") String audience,
            @Param("twinFor") String twinFor,
            @Param("petType") String petType,
            @Param("season") String season,
            @Param("petCut") String petCut,
            @Param("availableOnly") boolean availableOnly,
            Pageable pageable);

    long countByCategory(String category);

    long countByAudienceType(String audienceType);
}
