package com.zenve.fashion.dto;

import com.zenve.fashion.entity.BookingStatus;
import com.zenve.fashion.entity.Store;
import com.zenve.fashion.entity.StoreVisitBooking;
import com.zenve.fashion.entity.StoreVisitSlot;
import com.zenve.fashion.service.SlotPolicy;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.time.LocalTime;

public final class StoreVisitDtos {

    private StoreVisitDtos() {
    }

    public record StoreResponse(
            Long storeId,
            String storeName,
            String address,
            String city,
            String state,
            String pincode,
            String phone,
            String email,
            LocalTime openingTime,
            LocalTime closingTime
    ) {

        public static StoreResponse from(Store store) {
            return new StoreResponse(
                    store.getStoreId(),
                    store.getStoreName(),
                    store.getAddress(),
                    store.getCity(),
                    store.getState(),
                    store.getPincode(),
                    store.getPhone(),
                    store.getEmail(),
                    store.getOpeningTime(),
                    store.getClosingTime()
            );
        }
    }

    public record SlotResponse(
            Long slotId,
            Long storeId,
            LocalDate visitDate,
            LocalTime startTime,
            LocalTime endTime,
            int seatsLeft
    ) {

        public static SlotResponse from(StoreVisitSlot slot) {
            return new SlotResponse(
                    slot.getSlotId(),
                    slot.getStoreId(),
                    slot.getVisitDate(),
                    slot.getStartTime(),
                    slot.getEndTime(),
                    SlotPolicy.seatsLeft(slot.getCurrentBookings(), slot.getMaximumBookings())
            );
        }
    }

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

    public record CreateBookingRequest(
            @NotNull Long storeId,
            @NotNull Long slotId,
            @NotBlank @Size(max = 100) String customerName,
            @NotBlank @Pattern(regexp = "[6-9][0-9]{9}", message = "must be a 10 digit mobile number") String phone,
            @Size(max = 255) String remarks
    ) {
    }

    public record UpdateBookingRequest(
            Long slotId,
            @Size(min = 1, max = 100) String customerName,
            @Pattern(regexp = "[6-9][0-9]{9}", message = "must be a 10 digit mobile number") String phone,
            @Size(max = 255) String remarks
    ) {
    }
}
