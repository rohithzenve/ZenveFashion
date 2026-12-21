package com.zenve.fashion.service;

import com.zenve.fashion.dto.CategoryResponse;
import com.zenve.fashion.dto.PagedResponse;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.entity.Category;
import com.zenve.fashion.exceptions.ResourceNotFoundException;
import com.zenve.fashion.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final ProductService productService;

    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findByActiveTrueOrderByDisplayOrderAsc()
                .stream()
                .map(category -> CategoryResponse.from(
                        category,
                        productService.countProductsInCategory(category.getName())))
                .toList();
    }

    public PagedResponse<ProductSummaryResponse> getProductsByCategorySlug(String slug, ProductFilter filter) {
        Category category = categoryRepository.findBySlugAndActiveTrue(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + slug));
        return productService.getProducts(filter.withCategory(category.getSlug()));
    }
}
