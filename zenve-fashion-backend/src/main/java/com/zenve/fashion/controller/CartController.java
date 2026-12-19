package com.zenve.fashion.controller;

import com.zenve.fashion.dto.CartDtos.AddCartItemRequest;
import com.zenve.fashion.dto.CartDtos.CartResponse;
import com.zenve.fashion.dto.CartDtos.CartSummaryResponse;
import com.zenve.fashion.dto.CartDtos.UpdateCartItemRequest;
import com.zenve.fashion.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public CartResponse getCart(@RequestParam Long userId) {
        return cartService.getCart(userId);
    }

    @GetMapping("/summary")
    public CartSummaryResponse getSummary(@RequestParam Long userId) {
        return cartService.getCart(userId).summary();
    }

    @PostMapping("/items")
    public CartResponse addItem(@RequestParam Long userId, @Valid @RequestBody AddCartItemRequest request) {
        return cartService.addItem(userId, request);
    }

    @PutMapping("/items/{itemId}")
    public CartResponse updateItem(
            @RequestParam Long userId,
            @PathVariable Long itemId,
            @Valid @RequestBody UpdateCartItemRequest request) {
        return cartService.updateItem(userId, itemId, request.quantity());
    }

    @DeleteMapping("/items/{itemId}")
    public CartResponse removeItem(@RequestParam Long userId, @PathVariable Long itemId) {
        return cartService.removeItem(userId, itemId);
    }

    @DeleteMapping("/coupon")
    public CartResponse removeCoupon(@RequestParam Long userId) {
        return cartService.removeCoupon(userId);
    }
}
