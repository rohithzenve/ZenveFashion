package com.zenve.fashion.repository;

import com.zenve.fashion.entity.BookingStatus;
import com.zenve.fashion.entity.StoreVisitBooking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface StoreVisitBookingRepository extends JpaRepository<StoreVisitBooking, Long> {

    List<StoreVisitBooking> findByUserIdOrderByCreatedAtDescBookingIdDesc(Long userId);

    List<StoreVisitBooking> findByUserIdAndBookingStatusOrderByCreatedAtDescBookingIdDesc(
            Long userId, BookingStatus status);

    Optional<StoreVisitBooking> findByBookingIdAndUserId(Long bookingId, Long userId);

    boolean existsByUserIdAndSlotIdAndBookingStatusIn(
            Long userId, Long slotId, Collection<BookingStatus> statuses);
    
	List<StoreVisitBooking> findBySlotIdAndBookingStatusInAndReminderSentFalse(Long slotId,
			Collection<BookingStatus> statuses);
}
