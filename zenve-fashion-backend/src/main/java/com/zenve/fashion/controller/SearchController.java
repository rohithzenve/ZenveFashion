package com.zenve.fashion.controller;

import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.SearchResponse;
import com.zenve.fashion.dto.SuggestionResponse;
import com.zenve.fashion.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/search")
@RequiredArgsConstructor
public class SearchController {

    private final SearchService searchService;

    @GetMapping
    public SearchResponse search(
            @RequestParam(required = false) String keyword,
            @ModelAttribute ProductFilter filter) {
        return searchService.search(keyword, filter);
    }

    @GetMapping("/suggestions")
    public List<SuggestionResponse> suggest(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "6") int limit) {
        return searchService.suggest(keyword, limit);
    }
}
