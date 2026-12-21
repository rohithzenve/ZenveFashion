package com.zenve.fashion.repository;

import com.zenve.fashion.entity.HomepageSection;
import com.zenve.fashion.entity.Product;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface HomepageSectionRepository extends JpaRepository<HomepageSection, Long> {

    @Query("""
            SELECT p FROM Product p, HomepageSection s, HomepageSectionProduct sp
            WHERE s.sectionType = :type
              AND s.active = TRUE
              AND sp.sectionId = s.sectionId
              AND p.productId = sp.productId
              AND EXISTS (
                    SELECT v.variantId FROM ProductVariant v, Inventory i
                    WHERE v.productId = p.productId
                      AND i.variantId = v.variantId
                      AND v.active = TRUE
                      AND i.availableQuantity > 0)
            ORDER BY s.displayOrder, sp.displayOrder, p.productId
            """)
    List<Product> findAvailableProductsOfType(@Param("type") String type, Pageable pageable);
}
