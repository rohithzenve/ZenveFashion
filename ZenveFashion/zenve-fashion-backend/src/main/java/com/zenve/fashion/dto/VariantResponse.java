package com.zenve.fashion.dto;

import com.zenve.fashion.entity.ProductVariant;

public record VariantResponse(Long variantId, String size, String sku, int availableQuantity) {

    public static VariantResponse from(ProductVariant variant, int availableQuantity) {
        return new VariantResponse(variant.getVariantId(), variant.getSize(), variant.getSku(), availableQuantity);
    }
}
