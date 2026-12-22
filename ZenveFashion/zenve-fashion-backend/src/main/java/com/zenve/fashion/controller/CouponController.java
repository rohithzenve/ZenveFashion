package com.zenve.fashion.controller;

import com.zenve.fashion.dto.CartDtos.CartResponse;
import com.zenve.fashion.dto.CouponDtos.CouponCodeRequest;
import com.zenve.fashion.dto.CouponDtos.CouponValidationResponse;
import com.zenve.fashion.dto.CouponDtos.CreateCouponRequest;
import com.zenve.fashion.entity.Coupon;
import com.zenve.fashion.service.CartService;
import com.zenve.fashion.service.CouponService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/coupons")
@RequiredArgsConstructor
public class CouponController {

    private final CouponService couponService;
    private final CartService cartService;

    @PostMapping
    public Coupon create(@Valid @RequestBody CreateCouponRequest request) {
        return couponService.create(request);
    }

    @PostMapping("/validate")
    public CouponValidationResponse validate(
            @RequestParam Long userId,
            @Valid @RequestBody CouponCodeRequest request) {
        return cartService.validateCoupon(userId, request.couponCode());
    }

    @PostMapping("/apply")
    public CartResponse apply(@RequestParam Long userId, @Valid @RequestBody CouponCodeRequest request) {
        return cartService.applyCoupon(userId, request.couponCode());
    }
}
