package com.zenve.fashion.service;

import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.zenve.fashion.entity.BookingStatus;
import com.zenve.fashion.entity.Store;
import com.zenve.fashion.entity.StoreVisitBooking;
import com.zenve.fashion.entity.StoreVisitSlot;
import com.zenve.fashion.entity.User;
import com.zenve.fashion.repository.StoreRepository;
import com.zenve.fashion.repository.StoreVisitBookingRepository;
import com.zenve.fashion.repository.StoreVisitSlotRepository;
import com.zenve.fashion.repository.UserRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AppointmentReminderScheduler {

	private final StoreRepository storeRepository;
	private final StoreVisitSlotRepository slotRepository;
	private final StoreVisitBookingRepository bookingRepository;
	private final UserRepository userRepository;
	private final EmailService emailService;

	private static final ZoneId INDIA_ZONE = ZoneId.of("Asia/Kolkata");

	private static final DateTimeFormatter TIME_FORMATTER = DateTimeFormatter.ofPattern("hh:mm a");

	private static final Set<BookingStatus> ACTIVE_STATUSES = EnumSet.of(BookingStatus.PENDING, BookingStatus.CONFIRMED,
			BookingStatus.RESCHEDULED);

//	@Scheduled(cron = "0 */1 * * * *", zone = "Asia/Kolkata")
	@Scheduled(cron = "0 0 7 * * *", zone = "Asia/Kolkata")
	@Transactional
	public void sendAppointmentReminders() {

		LocalDate today = LocalDate.now(INDIA_ZONE);
		List<StoreVisitSlot> slots = slotRepository.findByVisitDate(today);
		for (StoreVisitSlot slot : slots) {
			List<StoreVisitBooking> bookings = bookingRepository
					.findBySlotIdAndBookingStatusInAndReminderSentFalse(slot.getSlotId(), ACTIVE_STATUSES);
			for (StoreVisitBooking booking : bookings) {
				try {
					Store store = storeRepository.findById(booking.getStoreId()).orElseThrow();
					User customer = userRepository.findById(booking.getUserId()).orElseThrow();
					if (customer.getEmail() == null || customer.getEmail().isBlank()) {
						continue;
					}
					emailService.sendAppointmentReminderEmail(customer.getEmail(), booking.getCustomerName(),
							store.getStoreName(), store.getAddress(), slot.getVisitDate().toString(),
							slot.getStartTime().format(TIME_FORMATTER), slot.getEndTime().format(TIME_FORMATTER),
							booking.getBookingId());
					booking.setReminderSent(true);
					bookingRepository.save(booking);
				} catch (Exception e) {
				    // Ignore email sending failure
				}
			}
		}

	}
}