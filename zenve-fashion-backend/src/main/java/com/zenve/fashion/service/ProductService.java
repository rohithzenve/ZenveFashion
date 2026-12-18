package com.zenve.fashion.service;

import com.zenve.fashion.dto.PagedResponse;
import com.zenve.fashion.dto.ProductDetailResponse;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.dto.VariantResponse;
import com.zenve.fashion.entity.Category;
import com.zenve.fashion.entity.Product;
import com.zenve.fashion.exceptions.InvalidRequestException;
import com.zenve.fashion.exceptions.ResourceNotFoundException;
import com.zenve.fashion.repository.CategoryRepository;
import com.zenve.fashion.repository.InventoryRepository;
import com.zenve.fashion.repository.ProductRepository;
import com.zenve.fashion.repository.ProductVariantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ProductService {

    private static final int MAX_PAGE_SIZE = 50;

    private static final List<String> AUDIENCES = List.of("men", "women", "pets", "twin");
    private static final List<String> TWIN_FOR = List.of("men", "women");
    private static final List<String> PET_TYPES = List.of("dog", "kitten");
    private static final List<String> SEASONS = List.of("Summer", "Monsoon", "Winter");

    private static final Map<String, String> PET_CUT_PATTERNS = Map.of(
            "m", "%\"male\"%",
            "male", "%\"male\"%",
            "f", "%\"female\"%",
            "female", "%\"female\"%");

    private static final Map<String, Sort> SORTS = Map.of(
            "featured", Sort.by(Sort.Order.desc("ratingAverage"), Sort.Order.desc("totalRatings")),
            "newest", Sort.by(Sort.Order.desc("createdAt")),
            "pricelowtohigh", Sort.by(Sort.Order.asc("sellingPrice")),
            "pricehightolow", Sort.by(Sort.Order.desc("sellingPrice")),
            "discount", Sort.by(Sort.Order.desc("discountPercentage")));

    private static final String SORT_NAMES = "featured, newest, priceLowToHigh, priceHighToLow, discount";

    private final ProductRepository productRepository;
    private final ProductVariantRepository variantRepository;
    private final InventoryRepository inventoryRepository;
    private final CategoryRepository categoryRepository;

    public PagedResponse<ProductSummaryResponse> getProducts(ProductFilter filter) {
        Page<Product> products = findProducts(filter, buildPageable(filter));
        return PagedResponse.from(products.map(ProductSummaryResponse::from));
    }

    public List<Product> getAvailableProducts(String category) {
        ProductFilter filter = new ProductFilter(
                category, null, null, null, null, null, true, "featured", 1, MAX_PAGE_SIZE);
        return findProducts(filter, Pageable.unpaged()).getContent();
    }

    public ProductDetailResponse getProductById(String productId) {
        return ProductDetailResponse.from(findProduct(productId));
    }

    public List<VariantResponse> getVariants(String productId) {
        findProduct(productId);
        return variantRepository.findByProductIdAndActiveTrue(productId).stream()
                .map(variant -> VariantResponse.from(
                        variant, inventoryRepository.availableQuantity(variant.getVariantId())))
                .toList();
    }

    public long countProductsInCategory(String categoryName) {
        return productRepository.countByCategory(categoryName);
    }

    private Product findProduct(String productId) {
        return productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + productId));
    }

    private Page<Product> findProducts(ProductFilter filter, Pageable pageable) {
        String petGender = clean(filter.petGender());
        String petCut = null;
        if (petGender != null) {
            petCut = PET_CUT_PATTERNS.get(petGender.toLowerCase());
            if (petCut == null) {
                throw new InvalidRequestException("petGender must be one of [M, F, male, female]");
            }
        }
        return productRepository.findByFilters(
                resolveCategory(filter.category()),
                option(filter.audience(), AUDIENCES, "audience"),
                option(filter.twinFor(), TWIN_FOR, "twinFor"),
                option(filter.petType(), PET_TYPES, "petType"),
                option(filter.season(), SEASONS, "season"),
                petCut,
                filter.availableOnly(),
                pageable);
    }

    private String resolveCategory(String value) {
        String requested = clean(value);
        if (requested == null || requested.equalsIgnoreCase("all")) {
            return null;
        }
        return categoryRepository.findBySlugAndActiveTrue(requested.toLowerCase())
                .map(Category::getName)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + requested));
    }

    private Pageable buildPageable(ProductFilter filter) {
        String requested = clean(filter.sort());
        Sort sort = SORTS.get(requested == null ? "featured" : requested.toLowerCase());
        if (sort == null) {
            throw new InvalidRequestException("sort must be one of " + SORT_NAMES);
        }
        int page = Math.max(filter.page(), 1) - 1;
        int size = Math.min(Math.max(filter.size(), 1), MAX_PAGE_SIZE);
        return PageRequest.of(page, size, sort.and(Sort.by("productId")));
    }

    private String option(String value, List<String> allowed, String name) {
        String requested = clean(value);
        if (requested == null || requested.equalsIgnoreCase("all")) {
            return null;
        }
        return allowed.stream()
                .filter(option -> option.equalsIgnoreCase(requested))
                .findFirst()
                .orElseThrow(() -> new InvalidRequestException(name + " must be one of " + allowed));
    }

    private String clean(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
