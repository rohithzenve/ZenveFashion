package com.zenve.fashion.dto;

public record ProductFilter(
        String category,
        String audience,
        String twinFor,
        String petType,
        String season,
        String petGender,
        boolean availableOnly,
        String sort,
        int page,
        int size
) {

    public ProductFilter withCategory(String newCategory) {
        return new ProductFilter(
                newCategory, audience, twinFor, petType, season, petGender, availableOnly, sort, page, size);
    }
}
