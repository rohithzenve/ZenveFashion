package com.zenve.fashion.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import com.zenve.fashion.dto.OrderTrackingResponse;
import com.zenve.fashion.dto.UpdateTrackingRequest;
import com.zenve.fashion.service.OrderTrackingService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/orders")
public class OrderTrackingController {

	private final OrderTrackingService orderTrackingService;

	public OrderTrackingController(OrderTrackingService orderTrackingService) {
		this.orderTrackingService = orderTrackingService;
	}

	@GetMapping("/{orderId}/tracking")
	public OrderTrackingResponse getTracking(@PathVariable Long orderId) {
		return orderTrackingService.getTracking(orderId);
	}

	@PatchMapping("/{orderId}/tracking")
	@ResponseStatus(HttpStatus.OK)
	public OrderTrackingResponse updateTracking(@PathVariable Long orderId,
			@Valid @RequestBody UpdateTrackingRequest request) {
		return orderTrackingService.updateTracking(orderId, request);
	}
}
