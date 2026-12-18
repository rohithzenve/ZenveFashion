package com.zenve.fashion.dto;

import java.util.List;

public record HomepageSectionResponse(String sectionType, String title, List<ProductSummaryResponse> products) {
}
