package com.zenve.fashion.dto;

import com.zenve.fashion.entity.StoreVisitSlot;
import com.zenve.fashion.service.SlotPolicy;

import java.time.LocalDate;
import java.time.LocalTime;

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
