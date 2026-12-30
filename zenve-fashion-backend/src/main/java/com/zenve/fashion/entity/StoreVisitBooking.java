package com.zenve.fashion.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "store_visit_bookings")
@Getter
@Setter
@NoArgsConstructor
public class StoreVisitBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long bookingId;

    private Long userId;
    private Long storeId;
    private Long slotId;
    private String customerName;
    private String phone;

    @Enumerated(EnumType.STRING)
    private BookingStatus bookingStatus;

    private String remarks;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    @Column(name = "reminder_sent", nullable = false)
    private Boolean reminderSent = false;
}
