package com.zenve.fashion.controller;

import com.zenve.fashion.dto.StoreVisitDtos.BookingResponse;
import com.zenve.fashion.dto.StoreVisitDtos.CreateBookingRequest;
import com.zenve.fashion.dto.StoreVisitDtos.SlotResponse;
import com.zenve.fashion.dto.StoreVisitDtos.StoreResponse;
import com.zenve.fashion.dto.StoreVisitDtos.UpdateBookingRequest;
import com.zenve.fashion.service.StoreVisitService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/store-visits")
@RequiredArgsConstructor
public class StoreVisitController {

    private final StoreVisitService storeVisitService;

    @GetMapping("/stores")
    public List<StoreResponse> getStores(@RequestParam(required = false) String city) {
        return storeVisitService.getStores(city);
    }

    @GetMapping("/available-slots")
    public List<SlotResponse> getAvailableSlots(
            @RequestParam Long storeId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return storeVisitService.getAvailableSlots(storeId, date);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookingResponse createBooking(
            @RequestParam Long userId,
            @Valid @RequestBody CreateBookingRequest request) {
        return storeVisitService.createBooking(userId, request);
    }

    @GetMapping
    public List<BookingResponse> getBookings(
            @RequestParam Long userId,
            @RequestParam(required = false) String status) {
        return storeVisitService.getBookings(userId, status);
    }

    @GetMapping("/{bookingId}")
    public BookingResponse getBooking(@RequestParam Long userId, @PathVariable Long bookingId) {
        return storeVisitService.getBooking(userId, bookingId);
    }

    @PutMapping("/{bookingId}")
    public BookingResponse updateBooking(
            @RequestParam Long userId,
            @PathVariable Long bookingId,
            @Valid @RequestBody UpdateBookingRequest request) {
        return storeVisitService.updateBooking(userId, bookingId, request);
    }

    @PatchMapping("/{bookingId}/cancel")
    public BookingResponse cancelBooking(@RequestParam Long userId, @PathVariable Long bookingId) {
        return storeVisitService.cancelBooking(userId, bookingId);
    }
}
