
package com.zenve.fashion.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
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

    @PostMapping("/preview")
    public ResponseEntity<CheckoutResponse> previewCheckout(
            @Valid @RequestBody CheckoutRequest request,
            Authentication authentication) {

        Long userId = Long.valueOf(authentication.getName());

        CheckoutResponse response =
                checkoutService.checkout(userId, request);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/place-order")
    public ResponseEntity<?> placeOrder(
            @Valid @RequestBody CheckoutRequest request,
            Authentication authentication) {

        Long userId = Long.valueOf(authentication.getName());

        var order = checkoutService.placeOrder(userId, request);

        return ResponseEntity.ok(order);
    }
}
