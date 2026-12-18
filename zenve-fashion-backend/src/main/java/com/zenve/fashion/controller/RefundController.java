package com.zenve.fashion.controller;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.zenve.fashion.entity.Refund;
import com.zenve.fashion.service.OrderService;

@RestController
@RequestMapping("/api/refunds")
public class RefundController {
	private final OrderService service;

	public RefundController(OrderService service) {
		this.service = service;
	}

	@PostMapping("/{refundId}/success")
	public Refund markSuccess(@PathVariable Long refundId, @RequestParam String gatewayRefundId) {
		return service.markRefundSuccess(refundId, gatewayRefundId);
	}
}
