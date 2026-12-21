
package com.zenve.fashion.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.zenve.fashion.enums.OrderStatus;

public record OrderTrackingResponse(
        Long orderId,
        String orderNumber,
        OrderStatus currentStatus,
        boolean deliveryCompleted,
        String courierName,
        String trackingNumber,
        String trackingUrl,
        LocalDate estimatedDeliveryDate,
        LocalDateTime shippedAt,
        LocalDateTime deliveredAt,
        List<OrderTrackingHistoryResponse> statusHistory
) {
}
