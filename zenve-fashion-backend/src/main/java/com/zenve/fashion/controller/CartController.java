
package com.zenve.fashion.controller;

import com.zenve.fashion.dto.CartDtos.AddCartItemRequest;
import com.zenve.fashion.dto.CartDtos.CartResponse;
import com.zenve.fashion.dto.CartDtos.CartSummaryResponse;
import com.zenve.fashion.dto.CartDtos.UpdateCartItemRequest;
import com.zenve.fashion.service.CartService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    private Long getAuthenticatedUserId(Authentication authentication) {

        if (authentication == null || !authentication.isAuthenticated()) {
            throw new org.springframework.web.server.ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "User not authenticated"
            );
        }

        return Long.valueOf(authentication.getName());
    }

    @GetMapping
    public CartResponse getCart(Authentication authentication) {
        return cartService.getCart(
            getAuthenticatedUserId(authentication)
        );
    }

    @GetMapping("/summary")
    public CartSummaryResponse getSummary(Authentication authentication) {
        return cartService.getCart(
            getAuthenticatedUserId(authentication)
        ).summary();
    }

    @PostMapping("/items")
    public CartResponse addItem(
            Authentication authentication,
            @Valid @RequestBody AddCartItemRequest request) {

        return cartService.addItem(
            getAuthenticatedUserId(authentication),
            request
        );
    }

    @PutMapping("/items/{itemId}")
    public CartResponse updateItem(
            Authentication authentication,
            @PathVariable Long itemId,
            @Valid @RequestBody UpdateCartItemRequest request) {

        return cartService.updateItem(
            getAuthenticatedUserId(authentication),
            itemId,
            request.quantity()
        );
    }

    @DeleteMapping("/items/{itemId}")
    public CartResponse removeItem(
            Authentication authentication,
            @PathVariable Long itemId) {

        return cartService.removeItem(
            getAuthenticatedUserId(authentication),
            itemId
        );
    }

    @DeleteMapping("/coupon")
    public CartResponse removeCoupon(Authentication authentication) {
        return cartService.removeCoupon(
            getAuthenticatedUserId(authentication)
        );
    }
}