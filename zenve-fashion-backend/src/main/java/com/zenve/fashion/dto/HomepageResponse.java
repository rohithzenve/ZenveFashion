package com.zenve.fashion.dto;

import java.util.List;

public record HomepageResponse(
        List<BannerResponse> banners,
        List<CollectionResponse> collections,
        List<HomepageSectionResponse> sections
) {
}
