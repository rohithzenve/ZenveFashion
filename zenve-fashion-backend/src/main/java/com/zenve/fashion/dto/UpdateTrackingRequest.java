package com.zenve.fashion.dto;

import java.time.LocalDate;

import com.zenve.fashion.enums.OrderStatus;

public record UpdateTrackingRequest(
        OrderStatus status,
        String remarks,
        String courierName,
        String trackingNumber,
        String trackingUrl,
        LocalDate estimatedDeliveryDate
) {
}
