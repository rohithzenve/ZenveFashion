package com.zenve.fashion.controller;

import com.zenve.fashion.dto.PagedResponse;
import com.zenve.fashion.dto.ProductDetailResponse;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.dto.VariantResponse;
import com.zenve.fashion.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public PagedResponse<ProductSummaryResponse> getProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String audience,
            @RequestParam(required = false) String twinFor,
            @RequestParam(required = false) String petType,
            @RequestParam(required = false) String season,
            @RequestParam(required = false) String petGender,
            @RequestParam(defaultValue = "true") boolean availableOnly,
            @RequestParam(defaultValue = "featured") String sort,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "12") int size) {
        return productService.getProducts(new ProductFilter(
                category, audience, twinFor, petType, season, petGender, availableOnly, sort, page, size));
    }

    @GetMapping("/{productId}/variants")
    public List<VariantResponse> getVariants(@PathVariable String productId) {
        return productService.getVariants(productId);
    }

    @GetMapping("/{productId}")
    public ProductDetailResponse getProductById(@PathVariable String productId) {
        return productService.getProductById(productId);
    }
}
