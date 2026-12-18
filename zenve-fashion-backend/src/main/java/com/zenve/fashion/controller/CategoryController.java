package com.zenve.fashion.controller;

import com.zenve.fashion.dto.CategoryResponse;
import com.zenve.fashion.dto.PagedResponse;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public List<CategoryResponse> getAllCategories() {
        return categoryService.getAllCategories();
    }

    @GetMapping("/{slug}/products")
    public PagedResponse<ProductSummaryResponse> getProductsByCategory(
            @PathVariable String slug,
            @RequestParam(required = false) String audience,
            @RequestParam(required = false) String twinFor,
            @RequestParam(required = false) String petType,
            @RequestParam(required = false) String season,
            @RequestParam(required = false) String petGender,
            @RequestParam(defaultValue = "true") boolean availableOnly,
            @RequestParam(defaultValue = "featured") String sort,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "12") int size) {
        return categoryService.getProductsByCategorySlug(slug, new ProductFilter(
                null, audience, twinFor, petType, season, petGender, availableOnly, sort, page, size));
    }
}
