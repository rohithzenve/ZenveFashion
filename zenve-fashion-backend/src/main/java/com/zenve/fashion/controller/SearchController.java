package com.zenve.fashion.controller;

import com.zenve.fashion.dto.SearchResponse;
import com.zenve.fashion.dto.SuggestionResponse;
import com.zenve.fashion.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class SearchController {

    private final SearchService searchService;

    @GetMapping("/search")
    public SearchResponse search(
            @RequestParam String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "12") int size) {
        return searchService.search(keyword, category, page, size);
    }

    @GetMapping("/suggestions")
    public List<SuggestionResponse> suggest(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "6") int limit) {
        return searchService.suggest(keyword, limit);
    }
}
