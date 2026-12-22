package com.zenve.fashion.service;

import com.zenve.fashion.dto.HomepageDtos.BannerResponse;
import com.zenve.fashion.dto.HomepageDtos.CollectionResponse;
import com.zenve.fashion.dto.HomepageDtos.HomepageResponse;
import com.zenve.fashion.dto.HomepageDtos.HomepageSectionResponse;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.entity.Product;
import com.zenve.fashion.repository.HomepageBannerRepository;
import com.zenve.fashion.repository.HomepageSectionRepository;
import com.zenve.fashion.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class HomepageService {

    public static final String TRENDING = "TRENDING";
    public static final String FEATURED = "FEATURED";
    public static final String NEW_ARRIVALS = "NEW_ARRIVALS";
    public static final String BEST_SELLERS = "BEST_SELLERS";
    public static final String SEASONAL = "SEASONAL";

    private static final int HOME_LIMIT = 10;
    private static final int MAX_LIMIT = 50;

    private static final Map<String, String> SECTION_TITLES = new LinkedHashMap<>();
    private static final Map<String, String> FALLBACK_SORT = Map.of(
            TRENDING, "featured",
            FEATURED, "discount",
            NEW_ARRIVALS, "newest",
            BEST_SELLERS, "featured");

    static {
        SECTION_TITLES.put(TRENDING, "Trending Now");
        SECTION_TITLES.put(FEATURED, "Featured Products");
        SECTION_TITLES.put(NEW_ARRIVALS, "New Arrivals");
        SECTION_TITLES.put(BEST_SELLERS, "Best Sellers");
        SECTION_TITLES.put(SEASONAL, "Seasonal Collection");
    }

    private final HomepageBannerRepository bannerRepository;
    private final HomepageSectionRepository sectionRepository;
    private final ProductRepository productRepository;
    private final ProductService productService;

    public HomepageResponse getHomepage() {
        List<HomepageSectionResponse> sections = SECTION_TITLES.entrySet().stream()
                .map(entry -> new HomepageSectionResponse(
                        entry.getKey(), entry.getValue(), getProducts(entry.getKey(), HOME_LIMIT)))
                .filter(section -> !section.products().isEmpty())
                .toList();
        return new HomepageResponse(getBanners(), getCollections(), sections);
    }

    public List<BannerResponse> getBanners() {
        LocalDateTime now = LocalDateTime.now();
        return bannerRepository
                .findByActiveTrueAndStartDateLessThanEqualAndEndDateGreaterThanEqualOrderByDisplayOrderAsc(now, now)
                .stream()
                .map(BannerResponse::from)
                .toList();
    }

    public List<ProductSummaryResponse> getProducts(String sectionType, int limit) {
        int size = Math.min(Math.max(limit, 1), MAX_LIMIT);

        Map<String, Product> curated = new LinkedHashMap<>();
        sectionRepository.findAvailableProductsOfType(sectionType, PageRequest.of(0, MAX_LIMIT))
                .forEach(product -> curated.putIfAbsent(product.getProductId(), product));
        if (!curated.isEmpty()) {
            return curated.values().stream()
                    .limit(size)
                    .map(ProductSummaryResponse::from)
                    .toList();
        }

        String sortBy = FALLBACK_SORT.get(sectionType);
        if (sortBy == null) {
            return List.of();
        }
        return productService
                .getProducts(ProductFilter.firstPage(sortBy, size))
                .items();
    }

    private List<CollectionResponse> getCollections() {
        return List.of(
                collection("Men", "men"),
                collection("Women", "women"),
                collection("Pets", "pets"),
                collection("Twin", "twin"));
    }

    private CollectionResponse collection(String name, String audience) {
        return new CollectionResponse(
                name, audience, "/api/products?audience=" + audience, productRepository.countByAudienceType(audience));
    }
}
