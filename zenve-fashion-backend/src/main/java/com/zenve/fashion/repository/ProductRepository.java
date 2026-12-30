
package com.zenve.fashion.repository;

import com.zenve.fashion.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, String> {

    String SCOPE = """
            (:audience IS NULL OR p.audienceType = :audience)
            AND (:twinFor IS NULL OR p.twinFor = :twinFor)
            AND (:petType IS NULL OR p.petType = :petType)
            AND (:season IS NULL OR p.season = :season OR p.season = 'All')
            """;

    @Query("""
            SELECT p FROM Product p
            WHERE ('*' IN (:categories) OR p.category IN (:categories))
              AND (:audience IS NULL OR p.audienceType = :audience)
              AND (:twinFor IS NULL OR p.twinFor = :twinFor)
              AND (:petType IS NULL OR p.petType = :petType)
              AND (:season IS NULL OR p.season = :season OR p.season = 'All')
              AND (:petCut IS NULL OR p.petCuts LIKE :petCut)
              AND ('*' IN (:brands) OR LOWER(p.brand) IN (:brands))
              AND p.sellingPrice >= :minPrice
              AND p.sellingPrice <= :maxPrice
              AND p.ratingAverage >= :minRating
              AND ('*' IN (:sizes) OR EXISTS (
                    SELECT v.variantId FROM ProductVariant v, Inventory i
                    WHERE v.productId = p.productId
                      AND i.variantId = v.variantId
                      AND v.active = TRUE
                      AND UPPER(v.size) IN (:sizes)
                      AND (:availableOnly = FALSE OR i.availableQuantity > 0)))
              AND ('*' IN (:colours) OR EXISTS (
                    SELECT c.colorId FROM ProductColor c
                    WHERE c.product.productId = p.productId
                      AND LOWER(c.colorName) IN (:colours)))
              AND (:availableOnly = FALSE OR EXISTS (
                    SELECT v.variantId FROM ProductVariant v, Inventory i
                    WHERE v.productId = p.productId
                      AND i.variantId = v.variantId
                      AND v.active = TRUE
                      AND i.availableQuantity > 0))
            """)
    Page<Product> findByFilters(
            @Param("categories") List<String> categories,
            @Param("audience") String audience,
            @Param("twinFor") String twinFor,
            @Param("petType") String petType,
            @Param("season") String season,
            @Param("petCut") String petCut,
            @Param("brands") List<String> brands,
            @Param("sizes") List<String> sizes,
            @Param("colours") List<String> colours,
            @Param("minPrice") BigDecimal minPrice,
            @Param("maxPrice") BigDecimal maxPrice,
            @Param("minRating") Double minRating,
            @Param("availableOnly") boolean availableOnly,
            Pageable pageable);

    @Query("SELECT p.category, COUNT(p) FROM Product p WHERE " + SCOPE
            + " GROUP BY p.category ORDER BY p.category")
    List<Object[]> countByCategoryInScope(
            @Param("audience") String audience,
            @Param("twinFor") String twinFor,
            @Param("petType") String petType,
            @Param("season") String season);

    @Query("SELECT p.brand, COUNT(p) FROM Product p WHERE " + SCOPE
            + " GROUP BY p.brand ORDER BY p.brand")
    List<Object[]> countByBrandInScope(
            @Param("audience") String audience,
            @Param("twinFor") String twinFor,
            @Param("petType") String petType,
            @Param("season") String season);

    @Query("""
            SELECT DISTINCT v.size, p.productId
            FROM Product p, ProductVariant v, Inventory i
            WHERE v.productId = p.productId
              AND i.variantId = v.variantId
              AND v.active = TRUE
              AND i.availableQuantity > 0
              AND
            """ + SCOPE)
    List<Object[]> findInStockSizesInScope(
            @Param("audience") String audience,
            @Param("twinFor") String twinFor,
            @Param("petType") String petType,
            @Param("season") String season);

    @Query("""
            SELECT c.colorName, c.colorHex, COUNT(DISTINCT p.productId)
            FROM Product p, ProductColor c
            WHERE c.product.productId = p.productId
              AND
            """ + SCOPE + " GROUP BY c.colorName, c.colorHex ORDER BY c.colorName")
    List<Object[]> countByColourInScope(
            @Param("audience") String audience,
            @Param("twinFor") String twinFor,
            @Param("petType") String petType,
            @Param("season") String season);

    @Query("SELECT MIN(p.sellingPrice), MAX(p.sellingPrice) FROM Product p WHERE " + SCOPE)
    List<Object[]> priceRangeInScope(
            @Param("audience") String audience,
            @Param("twinFor") String twinFor,
            @Param("petType") String petType,
            @Param("season") String season);

    @Query("SELECT COUNT(p) FROM Product p WHERE " + SCOPE + " AND p.ratingAverage >= :minRating")
    long countRatedAtLeastInScope(
            @Param("audience") String audience,
            @Param("twinFor") String twinFor,
            @Param("petType") String petType,
            @Param("season") String season,
            @Param("minRating") Double minRating);

    long countByCategory(String category);

    long countByAudienceType(String audienceType);

	@Query("""
			SELECT p FROM Product p
			WHERE p.season IS NOT NULL
			  AND TRIM(p.season) <> ''
			  AND LOWER(p.season) <> 'all'
			""")
	Page<Product> findSeasonalProducts(Pageable pageable);
}