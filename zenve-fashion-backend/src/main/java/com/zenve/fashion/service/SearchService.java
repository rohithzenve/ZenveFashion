package com.zenve.fashion.service;

import com.zenve.fashion.dto.PagedResponse;
import com.zenve.fashion.dto.ProductFilter;
import com.zenve.fashion.dto.ProductSummaryResponse;
import com.zenve.fashion.dto.SearchResponse;
import com.zenve.fashion.dto.SuggestionResponse;
import com.zenve.fashion.entity.Product;
import com.zenve.fashion.exceptions.InvalidRequestException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class SearchService {

    private static final int MAX_KEYWORD_LENGTH = 50;
    private static final int MIN_SUGGESTION_LENGTH = 2;
    private static final int MAX_SUGGESTIONS = 10;
    private static final int MAX_PAGE_SIZE = 50;

    private static final List<String> POPULAR_SEARCHES =
            List.of("shirt", "dress", "t-shirt", "pet wear", "matching set");

    private static final Map<String, String> EXTRA_KEYWORDS = Map.of(
            "men", "man mens",
            "women", "woman womens ladies",
            "pets", "pet dog puppy kitten cat",
            "twin", "twinning matching owner pet");

    private final ProductService productService;

    public SearchResponse search(String keyword, ProductFilter filter) {
        String cleanKeyword = keyword == null ? "" : keyword.trim();
        if (cleanKeyword.length() > MAX_KEYWORD_LENGTH) {
            throw new InvalidRequestException(
                    "keyword must be at most " + MAX_KEYWORD_LENGTH + " characters");
        }
        List<Product> matches = cleanKeyword.isEmpty()
                ? productService.getAvailableProducts(filter)
                : findMatches(cleanKeyword, filter, false);
        PageRequest pageRequest = PageRequest.of(
                filter.page() - 1,
                Math.min(filter.size(), MAX_PAGE_SIZE));

        List<ProductSummaryResponse> content = matches.stream()
                .skip(pageRequest.getOffset())
                .limit(pageRequest.getPageSize())
                .map(ProductSummaryResponse::from)
                .toList();

        PagedResponse<ProductSummaryResponse> results =
                PagedResponse.from(new PageImpl<>(content, pageRequest, matches.size()));

        if (matches.isEmpty()) {
            return new SearchResponse(cleanKeyword,
                    "No products found for \"" + cleanKeyword + "\"", POPULAR_SEARCHES, results);
        }
        return new SearchResponse(cleanKeyword,
                matches.size() + " products found", List.of(), results);
    }

    public List<SuggestionResponse> suggest(String keyword, int limit) {
        String cleanKeyword = validate(keyword);
        if (cleanKeyword.length() < MIN_SUGGESTION_LENGTH) {
            return List.of();
        }
        return findMatches(cleanKeyword, ProductFilter.firstPage("featured", MAX_PAGE_SIZE), true).stream()
                .limit(Math.min(Math.max(limit, 1), MAX_SUGGESTIONS))
                .map(SuggestionResponse::from)
                .toList();
    }

    private List<Product> findMatches(String keyword, ProductFilter filter, boolean allowPrefix) {
        Set<String> queryWords = FuzzyMatcher.queryWords(keyword);

        return productService.getAvailableProducts(filter).stream()
                .map(product -> new Match(
                        product,
                        FuzzyMatcher.score(queryWords, FuzzyMatcher.productWords(searchableText(product)),
                                allowPrefix)))
                .filter(match -> match.score() > 0)
                .sorted(Comparator.comparingDouble(Match::score).reversed()
                        .thenComparing(match -> match.product().getProductId()))
                .map(Match::product)
                .toList();
    }

    private String searchableText(Product product) {
        return Stream.of(
                        product.getTitle(),
                        product.getBrand(),
                        product.getAudienceType(),
                        product.getTab(),
                        product.getCategory(),
                        product.getTags(),
                        product.getColor(),
                        product.getFabric(),
                        product.getPattern(),
                        product.getOccasion(),
                        product.getSeason(),
                        product.getAudienceType() == null ? null : EXTRA_KEYWORDS.get(product.getAudienceType()))
                .filter(Objects::nonNull)
                .collect(Collectors.joining(" "));
    }

    private String validate(String keyword) {
        String cleanKeyword = keyword.trim();
        if (cleanKeyword.isEmpty() || cleanKeyword.length() > MAX_KEYWORD_LENGTH) {
            throw new InvalidRequestException(
                    "keyword must be between 1 and " + MAX_KEYWORD_LENGTH + " characters");
        }
        return cleanKeyword;
    }

    private record Match(Product product, double score) {
    }
}
