package com.zenve.fashion.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.zenve.fashion.dto.PaymentResponse;
import com.zenve.fashion.dto.PaymentVerificationRequest;
import com.zenve.fashion.entity.Payment;
import com.zenve.fashion.service.PaymentService;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // Create payment
    @PostMapping("/create/{orderId}")
    public ResponseEntity<PaymentResponse> createPayment(
            @PathVariable Long orderId) throws Exception {

        Payment payment = paymentService.createPayment(orderId);

        PaymentResponse response = new PaymentResponse(
                payment.getPaymentReference(),
                payment.getGatewayOrderId(),
                getKeyId(),
                payment.getAmount(),
                "INR",
                payment.getPaymentStatus()
        );

        return ResponseEntity.ok(response);
    }

    // Verify payment
    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(
            @RequestBody PaymentVerificationRequest request)
            throws Exception {

        Payment payment = paymentService.verifyPayment(
                request.paymentReference(),
                request.razorpayOrderId(),
                request.razorpayPaymentId(),
                request.razorpaySignature()
        );

        return ResponseEntity.ok(payment);
    }

    private String getKeyId() {
        return paymentService.getKeyId();
    }
}