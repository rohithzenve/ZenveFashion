package com.zenve.fashion.service;

import com.zenve.fashion.dto.StoreVisitDtos.BookingResponse;
import com.zenve.fashion.dto.StoreVisitDtos.CreateBookingRequest;
import com.zenve.fashion.dto.StoreVisitDtos.SlotResponse;
import com.zenve.fashion.dto.StoreVisitDtos.StoreResponse;
import com.zenve.fashion.dto.StoreVisitDtos.UpdateBookingRequest;
import com.zenve.fashion.entity.BookingStatus;
import com.zenve.fashion.entity.Store;
import com.zenve.fashion.entity.StoreVisitBooking;
import com.zenve.fashion.entity.StoreVisitSlot;
import com.zenve.fashion.exceptions.InvalidRequestException;
import com.zenve.fashion.exceptions.ResourceNotFoundException;
import com.zenve.fashion.repository.StoreRepository;
import com.zenve.fashion.repository.StoreVisitBookingRepository;
import com.zenve.fashion.repository.StoreVisitSlotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.EnumSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
public class StoreVisitService {

    private static final int DEFAULT_DAYS_AHEAD = 30;
    private static final int MAX_DAYS_AHEAD = 90;
    private static final Set<BookingStatus> ACTIVE_STATUSES =
            EnumSet.of(BookingStatus.PENDING, BookingStatus.CONFIRMED, BookingStatus.RESCHEDULED);

    private final StoreRepository storeRepository;
    private final StoreVisitSlotRepository slotRepository;
    private final StoreVisitBookingRepository bookingRepository;

    @Transactional(readOnly = true)
    public List<StoreResponse> getStores(String city) {
        List<Store> stores = city == null || city.isBlank()
                ? storeRepository.findByActiveTrueOrderByStoreNameAsc()
                : storeRepository.findByActiveTrueAndCityIgnoreCaseOrderByStoreNameAsc(city.trim());
        return stores.stream().map(StoreResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public List<SlotResponse> getAvailableSlots(Long storeId, LocalDate date) {
        Store store = findActiveStore(storeId);
        LocalDate today = LocalDate.now();
        LocalDate from = today;
        LocalDate to = today.plusDays(DEFAULT_DAYS_AHEAD);
        if (date != null) {
            if (date.isBefore(today) || date.isAfter(today.plusDays(MAX_DAYS_AHEAD))) {
                throw new InvalidRequestException("date must be between today and the next " + MAX_DAYS_AHEAD + " days");
            }
            from = date;
            to = date;
        }
        LocalDateTime now = LocalDateTime.now();
        return slotRepository
                .findByStoreIdAndVisitDateBetweenAndAvailableTrueOrderByVisitDateAscStartTimeAsc(storeId, from, to)
                .stream()
                .filter(slot -> SlotPolicy.isWithinOpeningHours(slot.getStartTime(), slot.getEndTime(),
                        store.getOpeningTime(), store.getClosingTime()))
                .filter(slot -> SlotPolicy.findProblem(true, slot.getCurrentBookings(),
                        slot.getMaximumBookings(), startOf(slot), now) == null)
                .map(SlotResponse::from)
                .toList();
    }

    public BookingResponse createBooking(Long userId, CreateBookingRequest request) {
        Store store = findActiveStore(request.storeId());
        StoreVisitSlot slot = lockSlots(List.of(request.slotId())).get(request.slotId());
        if (slot == null) {
            throw new ResourceNotFoundException("Slot not found: " + request.slotId());
        }
        if (!slot.getStoreId().equals(store.getStoreId())) {
            throw new InvalidRequestException("This slot does not belong to the selected store");
        }
        checkSlot(slot, store);
        checkNotBookedAlready(userId, slot.getSlotId());

        StoreVisitBooking booking = new StoreVisitBooking();
        booking.setUserId(userId);
        booking.setStoreId(store.getStoreId());
        booking.setSlotId(slot.getSlotId());
        booking.setCustomerName(request.customerName().trim());
        booking.setPhone(request.phone());
        booking.setRemarks(request.remarks());
        booking.setBookingStatus(BookingStatus.CONFIRMED);
        booking.setCreatedAt(LocalDateTime.now());
        booking.setUpdatedAt(LocalDateTime.now());

        slot.setCurrentBookings(slot.getCurrentBookings() + 1);
        slotRepository.save(slot);
        return BookingResponse.from(bookingRepository.save(booking), store, slot);
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getBookings(Long userId, String status) {
        List<StoreVisitBooking> bookings = status == null || status.isBlank()
                ? bookingRepository.findByUserIdOrderByCreatedAtDescBookingIdDesc(userId)
                : bookingRepository.findByUserIdAndBookingStatusOrderByCreatedAtDescBookingIdDesc(
                        userId, parseStatus(status));
        return bookings.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public BookingResponse getBooking(Long userId, Long bookingId) {
        return toResponse(findBooking(userId, bookingId));
    }

    public BookingResponse updateBooking(Long userId, Long bookingId, UpdateBookingRequest request) {
        if (request.slotId() == null && request.customerName() == null
                && request.phone() == null && request.remarks() == null) {
            throw new InvalidRequestException("Send at least one field to update");
        }
        StoreVisitBooking booking = findBooking(userId, bookingId);
        checkActive(booking);

        if (request.slotId() != null && !request.slotId().equals(booking.getSlotId())) {
            moveToSlot(userId, booking, request.slotId());
        }
        if (request.customerName() != null) {
            booking.setCustomerName(request.customerName().trim());
        }
        if (request.phone() != null) {
            booking.setPhone(request.phone());
        }
        if (request.remarks() != null) {
            booking.setRemarks(request.remarks());
        }
        booking.setUpdatedAt(LocalDateTime.now());
        return toResponse(bookingRepository.save(booking));
    }

    public BookingResponse cancelBooking(Long userId, Long bookingId) {
        StoreVisitBooking booking = findBooking(userId, bookingId);
        checkActive(booking);

        StoreVisitSlot slot = lockSlots(List.of(booking.getSlotId())).get(booking.getSlotId());
        if (slot == null) {
            throw new ResourceNotFoundException("Slot not found: " + booking.getSlotId());
        }
        if (!startOf(slot).isAfter(LocalDateTime.now())) {
            throw new InvalidRequestException("A visit that has already started cannot be cancelled");
        }
        releaseSeat(slot);
        booking.setBookingStatus(BookingStatus.CANCELLED);
        booking.setUpdatedAt(LocalDateTime.now());
        return toResponse(bookingRepository.save(booking));
    }

    private void moveToSlot(Long userId, StoreVisitBooking booking, Long newSlotId) {
        Map<Long, StoreVisitSlot> slots = lockSlots(List.of(booking.getSlotId(), newSlotId));
        StoreVisitSlot oldSlot = slots.get(booking.getSlotId());
        StoreVisitSlot newSlot = slots.get(newSlotId);
        if (newSlot == null) {
            throw new ResourceNotFoundException("Slot not found: " + newSlotId);
        }
        if (!newSlot.getStoreId().equals(booking.getStoreId())) {
            throw new InvalidRequestException("Choose a slot of the same store");
        }
        checkSlot(newSlot, findActiveStore(booking.getStoreId()));
        checkNotBookedAlready(userId, newSlotId);

        releaseSeat(oldSlot);
        newSlot.setCurrentBookings(newSlot.getCurrentBookings() + 1);
        slotRepository.save(newSlot);
        booking.setSlotId(newSlotId);
        booking.setBookingStatus(BookingStatus.RESCHEDULED);
    }

    private void releaseSeat(StoreVisitSlot slot) {
        slot.setCurrentBookings(Math.max(slot.getCurrentBookings() - 1, 0));
        slotRepository.save(slot);
    }

    private void checkSlot(StoreVisitSlot slot, Store store) {
        if (!SlotPolicy.isWithinOpeningHours(slot.getStartTime(), slot.getEndTime(),
                store.getOpeningTime(), store.getClosingTime())) {
            throw new InvalidRequestException("The store is open only from "
                    + store.getOpeningTime() + " to " + store.getClosingTime());
        }
        String problem = SlotPolicy.findProblem(
                Boolean.TRUE.equals(slot.getAvailable()),
                slot.getCurrentBookings(),
                slot.getMaximumBookings(),
                startOf(slot),
                LocalDateTime.now());
        if (problem != null) {
            throw new InvalidRequestException(problem);
        }
    }

    private void checkNotBookedAlready(Long userId, Long slotId) {
        if (bookingRepository.existsByUserIdAndSlotIdAndBookingStatusIn(userId, slotId, ACTIVE_STATUSES)) {
            throw new InvalidRequestException("You already have a booking for this slot");
        }
    }

    private void checkActive(StoreVisitBooking booking) {
        if (!booking.getBookingStatus().isActive()) {
            throw new InvalidRequestException("Only active bookings can be changed. This booking is "
                    + booking.getBookingStatus());
        }
    }

    private Map<Long, StoreVisitSlot> lockSlots(List<Long> slotIds) {
        return slotRepository.findAllForUpdate(slotIds).stream()
                .collect(Collectors.toMap(StoreVisitSlot::getSlotId, Function.identity()));
    }

    private Store findActiveStore(Long storeId) {
        return storeRepository.findByStoreIdAndActiveTrue(storeId)
                .orElseThrow(() -> new ResourceNotFoundException("Store not found: " + storeId));
    }

    private StoreVisitBooking findBooking(Long userId, Long bookingId) {
        return bookingRepository.findByBookingIdAndUserId(bookingId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found: " + bookingId));
    }

    private BookingStatus parseStatus(String status) {
        try {
            return BookingStatus.valueOf(status.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException exception) {
            throw new InvalidRequestException("status must be one of " + List.of(BookingStatus.values()));
        }
    }

    private BookingResponse toResponse(StoreVisitBooking booking) {
        Store store = storeRepository.findById(booking.getStoreId())
                .orElseThrow(() -> new ResourceNotFoundException("Store not found: " + booking.getStoreId()));
        StoreVisitSlot slot = slotRepository.findById(booking.getSlotId())
                .orElseThrow(() -> new ResourceNotFoundException("Slot not found: " + booking.getSlotId()));
        return BookingResponse.from(booking, store, slot);
    }

    private LocalDateTime startOf(StoreVisitSlot slot) {
        return LocalDateTime.of(slot.getVisitDate(), slot.getStartTime());
    }
}
