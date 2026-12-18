package com.zenve.fashion.dto;

import java.util.List;

public record CartResponse(Long userId, List<CartItemResponse> items, CartSummaryResponse summary) {
}
