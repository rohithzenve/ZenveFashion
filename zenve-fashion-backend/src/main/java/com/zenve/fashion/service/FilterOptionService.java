package com.zenve.fashion.service;

import com.zenve.fashion.dto.FilterOptionsResponse;
import com.zenve.fashion.dto.FilterOptionsResponse.CategoryOption;
import com.zenve.fashion.dto.FilterOptionsResponse.ColourOption;
import com.zenve.fashion.dto.FilterOptionsResponse.Option;
import com.zenve.fashion.dto.FilterOptionsResponse.PriceRange;
import com.zenve.fashion.dto.FilterOptionsResponse.RatingOption;
import com.zenve.fashion.entity.Category;
import com.zenve.fashion.repository.CategoryRepository;
import com.zenve.fashion.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FilterOptionService {

    private static final List<Integer> RATING_STEPS = List.of(4, 3, 2, 1);

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductService productService;

    public FilterOptionsResponse getOptions(String audience, String twinFor, String petType, String season) {
        String audienceValue = productService.audience(audience);
        String twinForValue = productService.twinFor(twinFor);
        String petTypeValue = productService.petType(petType);
        String seasonValue = productService.season(season);

        return new FilterOptionsResponse(
                categories(audienceValue, twinForValue, petTypeValue, seasonValue),
                brands(audienceValue, twinForValue, petTypeValue, seasonValue),
                priceRange(audienceValue, twinForValue, petTypeValue, seasonValue),
                sizes(audienceValue, twinForValue, petTypeValue, seasonValue),
                colours(audienceValue, twinForValue, petTypeValue, seasonValue),
                ratings(audienceValue, twinForValue, petTypeValue, seasonValue));
    }

    private List<CategoryOption> categories(String audience, String twinFor, String petType, String season) {
        Map<String, Long> counts = productRepository.countByCategoryInScope(audience, twinFor, petType, season)
                .stream()
                .collect(Collectors.toMap(row -> (String) row[0], row -> (Long) row[1]));
        return categoryRepository.findByActiveTrueOrderByDisplayOrderAsc().stream()
                .filter(category -> counts.containsKey(category.getName()))
                .map(category -> toCategoryOption(category, counts.get(category.getName())))
                .toList();
    }

    private CategoryOption toCategoryOption(Category category, long count) {
        return new CategoryOption(category.getSlug(), category.getName(), count);
    }

    private List<Option> brands(String audience, String twinFor, String petType, String season) {
        return productRepository.countByBrandInScope(audience, twinFor, petType, season).stream()
                .map(row -> new Option((String) row[0], (Long) row[1]))
                .toList();
    }

    private PriceRange priceRange(String audience, String twinFor, String petType, String season) {
        Object[] row = productRepository.priceRangeInScope(audience, twinFor, petType, season).get(0);
        BigDecimal min = row[0] == null ? BigDecimal.ZERO : (BigDecimal) row[0];
        BigDecimal max = row[1] == null ? BigDecimal.ZERO : (BigDecimal) row[1];
        return new PriceRange(min, max);
    }

    private List<Option> sizes(String audience, String twinFor, String petType, String season) {
        Map<String, Set<String>> productsBySize = productRepository
                .findInStockSizesInScope(audience, twinFor, petType, season).stream()
                .collect(Collectors.groupingBy(
                        row -> SizeCode.of((String) row[0]),
                        Collectors.mapping(row -> (String) row[1], Collectors.toSet())));
        return productsBySize.keySet().stream()
                .sorted(SizeOrder.COMPARATOR)
                .map(size -> new Option(size, productsBySize.get(size).size()))
                .toList();
    }

    private List<ColourOption> colours(String audience, String twinFor, String petType, String season) {
        return productRepository.countByColourInScope(audience, twinFor, petType, season).stream()
                .map(row -> new ColourOption((String) row[0], (String) row[1], (Long) row[2]))
                .toList();
    }

    private List<RatingOption> ratings(String audience, String twinFor, String petType, String season) {
        return RATING_STEPS.stream()
                .map(step -> new RatingOption(
                        step,
                        step + " and above",
                        productRepository.countRatedAtLeastInScope(
                                audience, twinFor, petType, season, step.doubleValue())))
                .toList();
    }
}
