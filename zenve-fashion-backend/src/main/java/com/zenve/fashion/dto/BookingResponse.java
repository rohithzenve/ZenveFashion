package com.zenve.fashion.dto;

import com.zenve.fashion.entity.BookingStatus;
import com.zenve.fashion.entity.Store;
import com.zenve.fashion.entity.StoreVisitBooking;
import com.zenve.fashion.entity.StoreVisitSlot;

import java.time.LocalDate;
import java.time.LocalTime;

public record BookingResponse(
        Long bookingId,
        BookingStatus status,
        Long storeId,
        String storeName,
        String address,
        String city,
        Long slotId,
        LocalDate visitDate,
        LocalTime startTime,
        LocalTime endTime,
        String customerName,
        String phone,
        String remarks,
        String message
) {

    public static BookingResponse from(StoreVisitBooking booking, Store store, StoreVisitSlot slot) {
        return new BookingResponse(
                booking.getBookingId(),
                booking.getBookingStatus(),
                store.getStoreId(),
                store.getStoreName(),
                store.getAddress(),
                store.getCity(),
                slot.getSlotId(),
                slot.getVisitDate(),
                slot.getStartTime(),
                slot.getEndTime(),
                booking.getCustomerName(),
                booking.getPhone(),
                booking.getRemarks(),
                messageFor(booking.getBookingStatus(), store, slot)
        );
    }

    private static String messageFor(BookingStatus status, Store store, StoreVisitSlot slot) {
        return switch (status) {
            case CONFIRMED -> "Your visit to " + store.getStoreName() + " is confirmed for "
                    + slot.getVisitDate() + " at " + slot.getStartTime() + ".";
            case RESCHEDULED -> "Your visit to " + store.getStoreName() + " is moved to "
                    + slot.getVisitDate() + " at " + slot.getStartTime() + ".";
            case PENDING -> "Your booking is waiting for confirmation.";
            case CANCELLED -> "This booking is cancelled.";
            case COMPLETED -> "This visit is completed.";
        };
    }
}
