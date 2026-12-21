package com.zenve.fashion.controller;

import com.zenve.fashion.dto.FilterOptionsResponse;
import com.zenve.fashion.dto.PagedResponse;
import com.zenve.fashion.dto.ProductDetailResponse;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.dto.VariantResponse;
import com.zenve.fashion.service.FilterOptionService;
import com.zenve.fashion.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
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
    private final FilterOptionService filterOptionService;

    @GetMapping
    public PagedResponse<ProductSummaryResponse> getProducts(@ModelAttribute ProductFilter filter) {
        return productService.getProducts(filter);
    }

    @GetMapping("/filter-options")
    public FilterOptionsResponse getFilterOptions(
            @RequestParam(required = false) String audience,
            @RequestParam(required = false) String twinFor,
            @RequestParam(required = false) String petType,
            @RequestParam(required = false) String season) {
        return filterOptionService.getOptions(audience, twinFor, petType, season);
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
