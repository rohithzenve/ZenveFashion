package com.zenve.fashion.service;
import java.time.LocalDateTime;
import java.time.LocalTime;
public final class SlotPolicy {
    private SlotPolicy() {
    }

    public static String findProblem(
            boolean available,
            int currentBookings,
            int maximumBookings,
            LocalDateTime slotStart,
            LocalDateTime now) {
        if (!available) {
            return "This slot is not available.";
        }
        if (!slotStart.isAfter(now)) {
            return "This slot time has already passed.";
        }
        if (currentBookings >= maximumBookings) {
            return "This slot is fully booked.";
        }
        return null;
    }

    public static boolean isWithinOpeningHours(
            LocalTime start, LocalTime end, LocalTime opening, LocalTime closing) {
        return !start.isBefore(opening) && !end.isAfter(closing);
    }

    public static int seatsLeft(int currentBookings, int maximumBookings) {
        return Math.max(maximumBookings - currentBookings, 0);
    }
}
