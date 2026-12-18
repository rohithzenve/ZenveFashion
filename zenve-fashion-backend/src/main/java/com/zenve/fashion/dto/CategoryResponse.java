package com.zenve.fashion.dto;

import com.zenve.fashion.entity.Category;

public record CategoryResponse(
        Long id,
        String name,
        String slug,
        String description,
        long productCount
) {

    public static CategoryResponse from(Category category, long productCount) {
        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getSlug(),
                category.getDescription(),
                productCount
        );
    }
}
