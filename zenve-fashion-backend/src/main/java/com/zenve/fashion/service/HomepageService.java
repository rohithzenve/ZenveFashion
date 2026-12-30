package com.zenve.fashion.service;

import java.util.List;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.repository.ProductRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class HomepageService {

    private static final int MAX_LIMIT = 50;

    private final ProductRepository productRepository;
    private final ProductService productService;

    // Trending products
    public List<ProductSummaryResponse> getTrending(int limit) {
        return getProducts("featured", limit);
    }

    // Featured products
    public List<ProductSummaryResponse> getFeatured(int limit) {
        return getProducts("featured", limit);
    }

    // New arrivals
    public List<ProductSummaryResponse> getNewArrivals(int limit) {
        return getProducts("newest", limit);
    }

    // Best sellers - popularity-based fallback
    public List<ProductSummaryResponse> getBestSellers(int limit) {
        return getProducts("featured", limit);
    }

    // Seasonal products
    public List<ProductSummaryResponse> getSeasonal(int limit) {

        int size = normalizeLimit(limit);

        return productRepository.findSeasonalProducts(
                        PageRequest.of(
                                0,
                                size,
                                Sort.by(Sort.Direction.DESC, "createdAt")
                                        .and(Sort.by(Sort.Direction.ASC, "productId"))
                        )
                )
                .stream()
                .map(ProductSummaryResponse::from)
                .toList();
    }

    // Common method for product sorting
    private List<ProductSummaryResponse> getProducts(String sort, int limit) {

        int size = normalizeLimit(limit);

        return productService
                .getProducts(ProductFilter.firstPage(sort, size))
                .items();
    }

    // Prevent invalid or excessively large limits
    private int normalizeLimit(int limit) {
        return Math.min(Math.max(limit, 1), MAX_LIMIT);
    }
}