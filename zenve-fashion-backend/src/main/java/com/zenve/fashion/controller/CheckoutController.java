package com.zenve.fashion.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.zenve.fashion.dto.CheckoutRequest;
import com.zenve.fashion.dto.CheckoutResponse;
import com.zenve.fashion.service.CheckoutService;

@RestController
@RequestMapping("/api/checkout")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class CheckoutController {

    private final CheckoutService checkoutService;

    // 1. Preview checkout details
    @PostMapping("/preview")
    public ResponseEntity<CheckoutResponse> previewCheckout(
            @Valid @RequestBody CheckoutRequest request) {

        CheckoutResponse response =
                checkoutService.checkout(request);

        return ResponseEntity.ok(response);
    }

    // 2. Place order
    @PostMapping("/place-order")
    public ResponseEntity<?> placeOrder(
            @Valid @RequestBody CheckoutRequest request) {

        var order = checkoutService.placeOrder(request);

        return ResponseEntity.ok(order);
    }
}
