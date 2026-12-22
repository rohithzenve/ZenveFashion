package com.zenve.fashion.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "store_visit_slots")
@Getter
@Setter
@NoArgsConstructor
public class StoreVisitSlot {

    @Id
    private Long slotId;

    private Long storeId;
    private LocalDate visitDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private Integer maximumBookings;
    private Integer currentBookings;

    @Column(name = "is_available")
    private Boolean available;
}
