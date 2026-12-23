package com.zenve.fashion.service;

import com.zenve.fashion.dto.PagedResponse;
import com.zenve.fashion.dto.ProductDetailResponse;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.dto.VariantResponse;
import com.zenve.fashion.entity.Category;
import com.zenve.fashion.entity.Product;
import com.zenve.fashion.entity.ProductVariant;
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

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.function.Function;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class ProductService {

    private static final int MAX_PAGE_SIZE = 50;
    private static final String ANY_VALUE = "*";
    private static final List<String> ANY = List.of(ANY_VALUE);
    private static final BigDecimal MAX_PRICE = new BigDecimal("99999999");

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

    public List<Product> getAvailableProducts(ProductFilter filter) {
        return findProducts(filter.withAvailableOnly(true), Pageable.unpaged()).getContent();
    }

    public String audience(String value) {
        return option(value, AUDIENCES, "audience");
    }

    public String twinFor(String value) {
        return option(value, TWIN_FOR, "twinFor");
    }

    public String petType(String value) {
        return option(value, PET_TYPES, "petType");
    }

    public String season(String value) {
        return option(value, SEASONS, "season");
    }

    public ProductDetailResponse getProductById(String productId) {
        return ProductDetailResponse.from(findProduct(productId));
    }


    public List<VariantResponse> getVariants(String productId) {

        findProduct(productId);

        List<ProductVariant> variants =
                variantRepository.findByProductIdAndActiveTrue(productId);
        return variants.stream()
                .map(variant -> VariantResponse.from(
                        variant,
                        inventoryRepository.availableQuantity(
                                variant.getVariantId()
                        )
                ))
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
        checkPriceAndRating(filter);
        return productRepository.findByFilters(
                resolveCategories(filter.category()),
                audience(filter.audience()),
                twinFor(filter.twinFor()),
                petType(filter.petType()),
                season(filter.season()),
                petCut,
                values(filter.brands(), String::toLowerCase),
                expandSizes(filter.sizes()),
                values(filter.colours(), String::toLowerCase),
                filter.minPrice() == null ? BigDecimal.ZERO : filter.minPrice(),
                filter.maxPrice() == null ? MAX_PRICE : filter.maxPrice(),
                filter.minRating() == null ? 0.0 : filter.minRating(),
                filter.availableOnly(),
                pageable);
    }

    private void checkPriceAndRating(ProductFilter filter) {
        if (filter.minPrice() != null && filter.minPrice().signum() < 0) {
            throw new InvalidRequestException("minPrice cannot be negative");
        }
        if (filter.maxPrice() != null && filter.maxPrice().signum() < 0) {
            throw new InvalidRequestException("maxPrice cannot be negative");
        }
        if (filter.minPrice() != null && filter.maxPrice() != null
                && filter.minPrice().compareTo(filter.maxPrice()) > 0) {
            throw new InvalidRequestException("minPrice cannot be more than maxPrice");
        }
        if (filter.minRating() != null && (filter.minRating() < 0 || filter.minRating() > 5)) {
            throw new InvalidRequestException("minRating must be between 0 and 5");
        }
    }

    private List<String> values(List<String> requested, Function<String, String> format) {
        List<String> cleaned = requested.stream()
                .map(this::clean)
                .filter(Objects::nonNull)
                .map(format)
                .distinct()
                .toList();
        return cleaned.isEmpty() ? ANY : cleaned;
    }

    private List<String> expandSizes(List<String> requested) {
        List<String> codes = values(requested, String::toUpperCase);
        if (codes.equals(ANY)) {
            return ANY;
        }
        List<String> activeSizes = variantRepository.findActiveSizes();
        return codes.stream()
                .flatMap(code -> Stream.concat(
                        Stream.of(code),
                        activeSizes.stream().filter(size -> SizeCode.matches(code, size)).map(String::toUpperCase)))
                .distinct()
                .toList();
    }

    private List<String> resolveCategories(List<String> slugs) {
        List<String> names = values(slugs, String::toLowerCase).stream()
                .filter(slug -> !slug.equals("all") && !slug.equals(ANY_VALUE))
                .map(this::categoryName)
                .toList();
        return names.isEmpty() ? ANY : names;
    }

    private String categoryName(String slug) {
        return categoryRepository.findBySlugAndActiveTrue(slug)
                .map(Category::getName)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + slug));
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
