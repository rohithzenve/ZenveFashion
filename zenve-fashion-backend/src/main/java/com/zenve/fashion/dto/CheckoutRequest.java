package com.zenve.fashion.dto;

import lombok.Data;

@Data
public class CheckoutRequest {
  
    private Long addressId;
    private String couponCode;
    private String paymentMethod;
}