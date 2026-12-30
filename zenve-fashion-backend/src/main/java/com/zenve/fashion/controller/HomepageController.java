package com.zenve.fashion.controller;

import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.service.HomepageService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class HomepageController {

    private final HomepageService homepageService;

    @GetMapping("/api/products/trending")
    public List<ProductSummaryResponse> getTrending(
            @RequestParam(defaultValue = "10") int limit) {

        return homepageService.getTrending(limit);
    }

    @GetMapping("/api/products/featured")
    public List<ProductSummaryResponse> getFeatured(
            @RequestParam(defaultValue = "10") int limit) {

        return homepageService.getFeatured(limit);
    }

    @GetMapping("/api/products/new-arrivals")
    public List<ProductSummaryResponse> getNewArrivals(
            @RequestParam(defaultValue = "10") int limit) {

        return homepageService.getNewArrivals(limit);
    }

    @GetMapping("/api/products/best-sellers")
    public List<ProductSummaryResponse> getBestSellers(
            @RequestParam(defaultValue = "10") int limit) {

        return homepageService.getBestSellers(limit);
    }

    @GetMapping("/api/products/seasonal")
    public List<ProductSummaryResponse> getSeasonal(
            @RequestParam(defaultValue = "10") int limit) {

        return homepageService.getSeasonal(limit);
    }
}