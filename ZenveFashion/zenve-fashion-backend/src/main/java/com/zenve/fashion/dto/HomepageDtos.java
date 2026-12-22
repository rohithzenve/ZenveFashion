package com.zenve.fashion.dto;

import com.zenve.fashion.entity.HomepageBanner;

import java.util.List;

public final class HomepageDtos {

    private HomepageDtos() {
    }

    public record BannerResponse(
            Long bannerId,
            String title,
            String subtitle,
            String imageUrl,
            String redirectUrl,
            Integer displayOrder
    ) {

        public static BannerResponse from(HomepageBanner banner) {
            return new BannerResponse(
                    banner.getBannerId(),
                    banner.getTitle(),
                    banner.getSubtitle(),
                    banner.getImageUrl(),
                    banner.getRedirectUrl(),
                    banner.getDisplayOrder()
            );
        }
    }

    public record CollectionResponse(String name, String audience, String link, long productCount) {
    }

    public record HomepageSectionResponse(String sectionType, String title, List<ProductSummaryResponse> products) {
    }

    public record HomepageResponse(
            List<BannerResponse> banners,
            List<CollectionResponse> collections,
            List<HomepageSectionResponse> sections
    ) {
    }
}
