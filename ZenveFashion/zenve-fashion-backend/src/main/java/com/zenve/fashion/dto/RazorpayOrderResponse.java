package com.zenve.fashion.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class RazorpayOrderResponse {

    private String razorpayOrderId;
    private String key;
    private Long amount;
    private String currency;
}