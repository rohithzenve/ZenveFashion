package com.zenve.fashion.dto;

import java.math.BigDecimal;
import java.util.List;

public record ProductFilter(
        List<String> category,
        String audience,
        String twinFor,
        String petType,
        String season,
        String petGender,
        List<String> brands,
        List<String> sizes,
        List<String> colours,
        BigDecimal minPrice,
        BigDecimal maxPrice,
        Double minRating,
        Boolean availableOnly,
        String sort,
        Integer page,
        Integer size
) {

    private static final int DEFAULT_PAGE_SIZE = 12;

    public ProductFilter {
        category = category == null ? List.of() : category;
        brands = brands == null ? List.of() : brands;
        sizes = sizes == null ? List.of() : sizes;
        colours = colours == null ? List.of() : colours;
        availableOnly = availableOnly == null || availableOnly;
        sort = sort == null || sort.isBlank() ? "featured" : sort;
        page = page == null || page < 1 ? 1 : page;
        size = size == null || size < 1 ? DEFAULT_PAGE_SIZE : size;
    }

    public static ProductFilter firstPage(String sort, int size) {
        return new ProductFilter(null, null, null, null, null, null, null, null, null,
                null, null, null, true, sort, 1, size);
    }

    public ProductFilter withCategory(String slug) {
        return new ProductFilter(List.of(slug), audience, twinFor, petType, season, petGender,
                brands, sizes, colours, minPrice, maxPrice, minRating, availableOnly, sort, page, size);
    }

    public ProductFilter withAvailableOnly(boolean value) {
        return new ProductFilter(category, audience, twinFor, petType, season, petGender,
                brands, sizes, colours, minPrice, maxPrice, minRating, value, sort, page, size);
    }
}
