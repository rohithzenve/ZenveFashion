package com.zenve.fashion.entity;

public enum BookingStatus {
    PENDING,
    CONFIRMED,
    COMPLETED,
    CANCELLED,
    RESCHEDULED;

    public boolean isActive() {
        return this == PENDING || this == CONFIRMED || this == RESCHEDULED;
    }
}
