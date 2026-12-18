package com.zenve.fashion.dto;

import com.zenve.fashion.entity.HomepageBanner;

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
