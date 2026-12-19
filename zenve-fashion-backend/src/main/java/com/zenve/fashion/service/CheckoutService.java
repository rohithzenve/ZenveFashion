
package com.zenve.fashion.service;

import java.math.BigDecimal;
import java.util.Objects;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.zenve.fashion.dto.CheckoutRequest;
import com.zenve.fashion.dto.CheckoutResponse;
import com.zenve.fashion.entity.Coupon;
import com.zenve.fashion.exceptions.InvalidRequestException;
import com.zenve.fashion.repository.InventoryRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CheckoutService {

    private static final BigDecimal DELIVERY_CHARGE =
            BigDecimal.valueOf(150);

    private static final BigDecimal FREE_DELIVERY_FROM =
            BigDecimal.valueOf(3000);

    private final CartService cartService;
    private final AddressService addressService;
    private final CouponService couponService;
    private final InventoryRepository inventoryRepository;

    @Transactional(readOnly = true)
    public CheckoutResponse checkout(CheckoutRequest request) {

        // 1. Validate request
        if (request == null) {
            throw new InvalidRequestException(
                    "Checkout request is required");
        }

        if (request.getCustomerId() == null ||
                request.getAddressId() == null) {
            throw new InvalidRequestException(
                    "Customer ID and Address ID are required");
        }

        Long userId = request.getCustomerId();

        // 2. Get customer address
        var address = addressService.getAddress(
                userId,
                request.getAddressId()
        );

        // 3. Get cart
        var cartResponse = cartService.getCart(userId);

        if (cartResponse == null ||
                cartResponse.items() == null ||
                cartResponse.items().isEmpty()) {

            throw new InvalidRequestException(
                    "Cart is empty");
        }

        // 4. Calculate subtotal
        BigDecimal subtotal = cartResponse.summary().subtotal();

        if (subtotal == null ||
                subtotal.compareTo(BigDecimal.ZERO) <= 0) {

            throw new InvalidRequestException(
                    "Invalid cart subtotal");
        }

        // 5. Validate stock
        for (var item : cartResponse.items()) {

            int available = inventoryRepository.availableQuantity(
                    item.variantId()
            );

            if (available < item.quantity()) {

                throw new InvalidRequestException(
                        "Insufficient stock for product: "
                                + item.productName()
                );
            }
        }

        // 6. Calculate shipping
        BigDecimal shipping =
                subtotal.compareTo(FREE_DELIVERY_FROM) >= 0
                        ? BigDecimal.ZERO
                        : DELIVERY_CHARGE;

        // 7. Get coupon code
        String couponCode = request.getCouponCode();

        if (couponCode == null || couponCode.isBlank()) {
            couponCode = cartResponse.summary().couponCode();
        }

        // 8. Calculate discount
        BigDecimal discount = BigDecimal.ZERO;

        if (couponCode != null && !couponCode.isBlank()) {

            Coupon coupon = couponService.findByCode(
                    couponCode
            );

            var problem = couponService.findProblem(
                    coupon,
                    userId,
                    subtotal
            );

            if (problem.isPresent()) {
                throw new InvalidRequestException(
                        problem.get()
                );
            }

            discount = couponService.calculateDiscount(
                    coupon,
                    subtotal
            );
        }

        // 9. Calculate final amount
        BigDecimal finalAmount = subtotal
                .add(shipping)
                .subtract(discount);

        if (finalAmount.compareTo(BigDecimal.ZERO) < 0) {
            throw new InvalidRequestException(
                    "Invalid payable amount");
        }

        // 10. Return checkout response
        return new CheckoutResponse(
                subtotal,
                shipping,
                discount,
                finalAmount,
                address
        );
    }
}
