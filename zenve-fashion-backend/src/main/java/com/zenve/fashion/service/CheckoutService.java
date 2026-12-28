
package com.zenve.fashion.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.zenve.fashion.dto.CheckoutRequest;
import com.zenve.fashion.dto.CheckoutResponse;
import com.zenve.fashion.dto.CreateOrderRequest;
import com.zenve.fashion.dto.OrderItemRequest;
import com.zenve.fashion.entity.Coupon;
import com.zenve.fashion.entity.Order;
import com.zenve.fashion.entity.ProductColor;
import com.zenve.fashion.entity.ProductVariant;
import com.zenve.fashion.exceptions.InvalidRequestException;
import com.zenve.fashion.repository.InventoryRepository;
import com.zenve.fashion.repository.ProductColorRepository;
import com.zenve.fashion.repository.ProductVariantRepository;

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
    private final OrderService orderService;
    private final ProductVariantRepository productVariantRepository;
    private final ProductColorRepository productColorRepository;

    @Transactional(readOnly = true)
    public CheckoutResponse checkout(Long userId, CheckoutRequest request) {

        if (userId == null || request == null
                || request.getAddressId() == null) {
            throw new InvalidRequestException(
                    "Address ID is required");
        }

        var address = addressService.getAddress(
                userId, request.getAddressId());

        var cartResponse = cartService.getCart(userId);

        if (cartResponse == null
                || cartResponse.items() == null
                || cartResponse.items().isEmpty()) {
            throw new InvalidRequestException("Cart is empty");
        }

        BigDecimal subtotal = cartResponse.summary().subtotal();

        if (subtotal == null
                || subtotal.compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidRequestException(
                    "Invalid cart subtotal");
        }

        for (var item : cartResponse.items()) {

            int available =
                    inventoryRepository.availableQuantity(
                            item.variantId());

            if (available < item.quantity()) {
                throw new InvalidRequestException(
                        "Insufficient stock for product: "
                                + item.title());
            }
        }

        BigDecimal shipping =
                subtotal.compareTo(FREE_DELIVERY_FROM) >= 0
                        ? BigDecimal.ZERO
                        : DELIVERY_CHARGE;

        String couponCode = request.getCouponCode();

        if (couponCode == null || couponCode.isBlank()) {
            couponCode = cartResponse.summary().couponCode();
        }

        BigDecimal discount = BigDecimal.ZERO;

        if (couponCode != null && !couponCode.isBlank()) {

            Coupon coupon = couponService.findByCode(couponCode);

            var problem =
                    couponService.findProblem(
                            coupon, userId, subtotal);

            if (problem.isPresent()) {
                throw new InvalidRequestException(problem.get());
            }

            discount =
                    couponService.calculateDiscount(
                            coupon, subtotal);
        }

        BigDecimal finalAmount =
                subtotal.add(shipping).subtract(discount);

        if (finalAmount.compareTo(BigDecimal.ZERO) < 0) {
            throw new InvalidRequestException(
                    "Invalid payable amount");
        }

        return new CheckoutResponse(
                subtotal, shipping, discount,
                finalAmount, address);
    }

    @Transactional
    public Order placeOrder(
            Long userId,
            CheckoutRequest request) {

        if (request == null) {
            throw new InvalidRequestException(
                    "Checkout request is required");
        }

        String paymentMethod = request.getPaymentMethod();

        if (paymentMethod == null
                || paymentMethod.isBlank()) {

            throw new InvalidRequestException(
                    "Payment method is required");
        }

        paymentMethod =
                paymentMethod.trim().toLowerCase();

        if (!paymentMethod.equals("razorpay")
                && !paymentMethod.equals("cod")) {

            throw new InvalidRequestException(
                    "Invalid payment method");
        }

        CheckoutResponse checkoutResponse =
                checkout(userId, request);

        var address = addressService.getAddress(
                userId, request.getAddressId());

        var user = address.getUser();

        var cartResponse = cartService.getCart(userId);

        List<OrderItemRequest> orderItems =
                cartResponse.items().stream().map(item -> {

                    ProductVariant variant =
                            productVariantRepository
                                    .findById(item.variantId())
                                    .orElseThrow(() ->
                                            new InvalidRequestException(
                                                    "Product variant not found"));

                    ProductColor color =
                            productColorRepository
                                    .findById(variant.getColorId())
                                    .orElseThrow(() ->
                                            new InvalidRequestException(
                                                    "Product color not found"));

                    return new OrderItemRequest(
                            item.productId(),
                            item.size(),
                            color.getColorName(),
                            item.quantity());
                }).toList();

        CreateOrderRequest orderRequest =
                new CreateOrderRequest(
                        address.getFullName(),
                        user.getEmail(),
                        address.getPhone(),
                        address.getAddressLine1(),
                        address.getAddressLine2(),
                        address.getCity(),
                        address.getState(),
                        address.getPincode(),
                        "India",
                        checkoutResponse.getShippingCharge(),
                        checkoutResponse.getDiscount(),
                        paymentMethod,
                        orderItems);

        return orderService.create(orderRequest);
    }
}
