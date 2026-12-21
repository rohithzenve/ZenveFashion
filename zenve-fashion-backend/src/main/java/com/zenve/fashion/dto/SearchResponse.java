package com.zenve.fashion.dto;

import java.util.List;

public record SearchResponse(
        String keyword,
        String message,
        List<String> popularSearches,
        PagedResponse<ProductSummaryResponse> results
) {
}
