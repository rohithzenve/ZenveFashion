package com.zenve.fashion.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class CheckoutResponse {

    private BigDecimal subtotal;

    private BigDecimal shippingCharge;

    private BigDecimal discount;

    private BigDecimal finalAmount;

    private Object deliveryAddress;
}
