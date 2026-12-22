package com.zenve.fashion.service;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.razorpay.RazorpayClient;
import com.razorpay.Utils;
import com.zenve.fashion.exceptions.InvalidRequestException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RazorpayService {

    private final RazorpayClient razorpayClient;

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    public JSONObject createOrder(Long amountPaise) {

        try {
            JSONObject orderRequest = new JSONObject();

            orderRequest.put("amount", amountPaise);
            orderRequest.put("currency", "INR");
            orderRequest.put(
                    "receipt",
                    "receipt_" + System.currentTimeMillis());

            com.razorpay.Order razorpayOrder =
                    razorpayClient.orders.create(orderRequest);

            return razorpayOrder.toJson();

        } catch (Exception e) {
            throw new RuntimeException(
                    "Unable to create Razorpay order", e);
        }
    }

    public boolean verifyPayment(
            String orderId,
            String paymentId,
            String signature) {

        try {
            JSONObject options = new JSONObject();

            options.put("razorpay_order_id", orderId);
            options.put("razorpay_payment_id", paymentId);
            options.put("razorpay_signature", signature);

            return Utils.verifyPaymentSignature(
                    options, keySecret);

        } catch (Exception e) {
            return false;
        }
    }

    public String getKeyId() {
        return keyId;
    }
}