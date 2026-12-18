package com.zenve.fashion.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public record AddCartItemRequest(
        @NotNull Long variantId,
        @NotNull @Min(1) Integer quantity,
        @Pattern(regexp = "XS|S|M|L|XL|XXL", message = "must be XS, S, M, L, XL or XXL") String ownerSize,
        Long petId,
        @Pattern(regexp = "[MF]", message = "must be M or F") String petGender,
        @Pattern(regexp = "XS|S|M|L", message = "must be XS, S, M or L") String petSize
) {
}
