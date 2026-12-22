package com.zenve.fashion.dto;

import lombok.Data;

@Data
public class CreateOrderPaymentRequest {

    private Long addressId;
    private String couponCode;
}