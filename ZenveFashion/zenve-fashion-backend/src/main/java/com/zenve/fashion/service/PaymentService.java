
package com.zenve.fashion.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.UUID;

import org.json.JSONObject;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.razorpay.RazorpayClient;
import com.razorpay.Utils;

import com.zenve.fashion.dto.PaymentResponse;
import com.zenve.fashion.entity.Order;
import com.zenve.fashion.entity.Payment;

import com.zenve.fashion.repository.OrderRepository;
import com.zenve.fashion.repository.PaymentRepository;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final RazorpayClient razorpayClient;

    private final String keyId;
    private final String keySecret;

    public PaymentService(
            PaymentRepository paymentRepository,
            OrderRepository orderRepository,
            RazorpayClient razorpayClient,
            org.springframework.core.env.Environment environment) {

        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
        this.razorpayClient = razorpayClient;

        this.keyId = environment.getProperty("razorpay.key.id");
        this.keySecret = environment.getProperty("razorpay.key.secret");

        if (keyId == null || keySecret == null) {
            throw new IllegalStateException(
                    "Razorpay credentials are not configured");
        }
    }

    public String getKeyId() {
        return keyId;
    }

    // =====================================
    // 1. CREATE RAZORPAY PAYMENT
    // =====================================

    @Transactional
    public PaymentResponse createPayment(Long orderId)
            throws Exception {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order not found"));

        BigDecimal amount = order.getTotalAmount();

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {

            throw new RuntimeException("Invalid order amount");
        }

        // Convert INR to paise
        int amountInPaise = amount
                .multiply(BigDecimal.valueOf(100))
                .setScale(0, RoundingMode.UNNECESSARY)
                .intValueExact();

        // Create Razorpay order
        JSONObject options = new JSONObject();

        options.put("amount", amountInPaise);
        options.put("currency", "INR");
        options.put("receipt", "order_" + orderId);

        com.razorpay.Order razorpayOrder =
                razorpayClient.orders.create(options);

        // Save payment in database
        Payment payment = new Payment();

        payment.setOrder(order);

        payment.setPaymentReference(
                UUID.randomUUID().toString());

        payment.setGatewayName("RAZORPAY");

        payment.setGatewayOrderId(
                razorpayOrder.get("id"));

        payment.setAmount(amount);

        payment.setPaymentStatus("PENDING");

        Payment savedPayment =
                paymentRepository.save(payment);

        // Return payment details to frontend
        return new PaymentResponse(
                savedPayment.getPaymentReference(),
                savedPayment.getGatewayOrderId(),
                keyId,
                savedPayment.getAmount(),
                amountInPaise,
                "INR"
        );
    }

    // =====================================
    // 2. VERIFY RAZORPAY PAYMENT
    // =====================================

    @Transactional
    public Payment verifyPayment(
            String paymentReference,
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature) throws Exception {

        // Find payment with database lock
        Payment payment = paymentRepository
                .findByReferenceForUpdate(paymentReference)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found"));

        // Already successful - avoid duplicate processing
        if ("SUCCESS".equals(payment.getPaymentStatus())) {

            if (razorpayPaymentId.equals(
                    payment.getGatewayPaymentId())) {
                return payment;
            }

            throw new RuntimeException(
                    "Payment already completed with another transaction");
        }

        if (!"PENDING".equals(payment.getPaymentStatus())) {
            throw new RuntimeException(
                    "Payment is not in PENDING status");
        }

        // Verify Razorpay order ID
        if (!razorpayOrderId.equals(
                payment.getGatewayOrderId())) {

            throw new RuntimeException(
                    "Invalid Razorpay Order ID");
        }

        // Verify Razorpay signature
        String payload =
                razorpayOrderId + "|" + razorpayPaymentId;

        boolean signatureValid = Utils.verifySignature(
                payload,
                razorpaySignature,
                keySecret
        );

        if (!signatureValid) {
            throw new RuntimeException(
                    "Invalid payment signature");
        }

        // Fetch payment details from Razorpay
        com.razorpay.Payment razorpayPayment =
                razorpayClient.payments.fetch(
                        razorpayPaymentId);

        // Read Razorpay response
        String fetchedOrderId =
                razorpayPayment.get("order_id");

        Integer fetchedAmount =
                razorpayPayment.get("amount");

        String fetchedStatus =
                razorpayPayment.get("status");

        String fetchedMethod =
                razorpayPayment.get("method");

        // Check order ID
        if (!razorpayOrderId.equals(fetchedOrderId)) {
            throw new RuntimeException(
                    "Payment order mismatch");
        }

        // Check amount
        int expectedAmount = payment.getAmount()
                .multiply(BigDecimal.valueOf(100))
                .setScale(0, RoundingMode.UNNECESSARY)
                .intValueExact();

        if (fetchedAmount == null ||
                fetchedAmount != expectedAmount) {

            throw new RuntimeException(
                    "Payment amount mismatch");
        }

        // Check payment captured status
        if (!"captured".equals(fetchedStatus)) {
            throw new RuntimeException(
                    "Payment is not captured");
        }

        // Check duplicate Razorpay payment ID
        paymentRepository
                .findByGatewayPaymentId(razorpayPaymentId)
                .ifPresent(existing -> {

                    if (!existing.getPaymentId()
                            .equals(payment.getPaymentId())) {

                        throw new RuntimeException(
                                "Payment ID already used");
                    }
                });

        // Update payment details
        payment.setGatewayPaymentId(
                razorpayPaymentId);

        payment.setPaymentMethod(
                fetchedMethod);

        payment.setPaymentStatus(
                "SUCCESS");

        payment.setPaidAt(
                LocalDateTime.now());

        return paymentRepository.save(payment);
    }
}
