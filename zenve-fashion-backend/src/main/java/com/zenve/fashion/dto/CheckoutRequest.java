package com.zenve.fashion.dto;

import lombok.Data;

@Data
public class CheckoutRequest {
    private Long customerId;
    private Long addressId;
    private String couponCode;
}