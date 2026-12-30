package com.zenve.fashion.service;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmailService {

	private final JavaMailSender mailSender;

	@Value("${spring.mail.username}")
	private String senderEmail;

	private static final DateTimeFormatter TIME_FORMATTER = DateTimeFormatter.ofPattern("hh:mm a");

	public void sendBookingEmails(String ownerEmail, String customerEmail, String customerName, String storeName,
			String storeAddress, String visitDate, String startTime, String endTime, Long bookingId) {

		String formattedStartTime = LocalTime.parse(startTime).format(TIME_FORMATTER);
		String formattedEndTime = LocalTime.parse(endTime).format(TIME_FORMATTER);
		String visitTime = formattedStartTime + " - " + formattedEndTime;
		String ownerSubject = "New Store Appointment Booking - " + storeName;

		String ownerBody = "<h2>New Appointment Booking</h2>"
				+ "<p>A new customer appointment has been booked at your store.</p>" + "<hr>" + "<p><b>Booking ID:</b> "
				+ bookingId + "</p>" + "<p><b>Customer Name:</b> " + customerName + "</p>"
				+ "<p><b>Customer Email:</b> " + customerEmail + "</p>" + "<p><b>Store:</b> " + storeName + "</p>"
				+ "<hr>" + "<h3>Appointment Schedule</h3>" + "<p><b>Visit Date:</b> " + visitDate + "</p>"
				+ "<p><b>Visit Time:</b> " + visitTime + "</p>" + "<p><b>Booked Slot:</b> " + visitTime + "</p>"
				+ "<hr>" + "<p>Please be prepared for the customer's visit.</p>";

		sendEmail(ownerEmail, ownerSubject, ownerBody);
		String customerSubject = "Your Store Appointment is Confirmed";
		String customerBody = "<h2>Appointment Confirmed!</h2>" + "<p>Dear " + customerName + ",</p>"
				+ "<p>Your appointment has been successfully booked.</p>" + "<hr>" + "<p><b>Booking ID:</b> "
				+ bookingId + "</p>" + "<p><b>Store Name:</b> " + storeName + "</p>" + "<p><b>Store Address:</b> "
				+ storeAddress + "</p>" + "<p><b>Visit Date:</b> " + visitDate + "</p>" + "<p><b>Visit Time:</b> "
				+ visitTime + "</p>" + "<hr>" + "<p>Thank you for choosing Zenve Fashion!</p>"
				+ "<p>We look forward to seeing you.</p>";

		sendEmail(customerEmail, customerSubject, customerBody);
	}

	private void sendEmail(String to, String subject, String body) {

		if (!StringUtils.hasText(to)) {
			return;
		}
		try {
			MimeMessage message = mailSender.createMimeMessage();
			MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
			helper.setFrom(senderEmail);
			helper.setTo(to);
			helper.setSubject(subject);
			helper.setText(body, true);
			mailSender.send(message);
		} catch (MessagingException | MailException e) {
		}
	}

	public void sendAppointmentReminderEmail(String customerEmail, String customerName, String storeName,
			String storeAddress, String visitDate, String startTime, String endTime, Long bookingId) {

		String visitTime = startTime + " - " + endTime;
		String customerBody = "<h2>Appointment Reminder</h2>" + "<p>Dear " + customerName + ",</p>"
				+ "<p>This is a friendly reminder about your store appointment today.</p>" + "<hr>"
				+ "<p><b>Booking ID:</b> " + bookingId + "</p>" + "<p><b>Store Name:</b> " + storeName + "</p>"
				+ "<p><b>Store Address:</b> " + storeAddress + "</p>" + "<p><b>Visit Date:</b> " + visitDate + "</p>"
				+ "<p><b>Visit Time:</b> " + visitTime + "</p>" + "<hr>" + "<p>Please arrive on time.</p>"
				+ "<p>Thank you for choosing Zenve Fashion!</p>";

		sendEmail(customerEmail, "Reminder: Your Store Appointment Today", customerBody);
	}
}