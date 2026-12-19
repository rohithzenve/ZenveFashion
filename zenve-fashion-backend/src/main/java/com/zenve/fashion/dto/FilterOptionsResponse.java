package com.zenve.fashion.dto;

import java.math.BigDecimal;
import java.util.List;

public record FilterOptionsResponse(
        List<CategoryOption> categories,
        List<Option> brands,
        PriceRange priceRange,
        List<Option> sizes,
        List<ColourOption> colours,
        List<RatingOption> ratings
) {

    public record Option(String value, long count) {
    }

    public record CategoryOption(String slug, String name, long count) {
    }

    public record ColourOption(String name, String hex, long count) {
    }

    public record PriceRange(BigDecimal min, BigDecimal max) {
    }

    public record RatingOption(int minRating, String label, long count) {
    }
}
