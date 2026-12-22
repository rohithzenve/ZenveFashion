package com.zenve.fashion.dto;

import java.time.LocalDateTime;

public record OrderTrackingHistoryResponse(
        String previousStatus,
        String newStatus,
        String remarks,
        LocalDateTime createdAt
) {
}
