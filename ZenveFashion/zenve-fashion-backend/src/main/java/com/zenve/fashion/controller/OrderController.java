package com.zenve.fashion.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import com.zenve.fashion.dto.CancelOrderRequest;
import com.zenve.fashion.dto.CreateOrderRequest;
import com.zenve.fashion.dto.PaymentConfirmationRequest;
import com.zenve.fashion.dto.RefundRequest;
import com.zenve.fashion.entity.Order;
import com.zenve.fashion.entity.OrderStatusHistory;
import com.zenve.fashion.entity.Refund;
import com.zenve.fashion.service.OrderService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
	private final OrderService service;

	public OrderController(OrderService s) {
		service = s;
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public Order create(@Valid @RequestBody CreateOrderRequest r) {
		return service.create(r);
	}

	@GetMapping("/{id}")
	public Order get(@PathVariable Long id) {
		return service.get(id);
	}

	@GetMapping("/number/{number}")
	public Order getByNumber(@PathVariable String number) {
		return service.getByNumber(number);
	}

	@GetMapping("/customer/{email}")
	public List<Order> byEmail(@PathVariable String email) {
		return service.byEmail(email);
	}

	@PostMapping("/{id}/payment-success")
	public Order paymentSuccess(@PathVariable Long id, @Valid @RequestBody PaymentConfirmationRequest r) {
		return service.paymentSuccess(id, r);
	}

	@PostMapping("/{id}/payment-failed")
	public Order paymentFailed(@PathVariable Long id) {
		return service.paymentFailed(id);
	}

	@PostMapping("/{id}/cancel")
	public Order cancel(@PathVariable Long id, @Valid @RequestBody CancelOrderRequest r) {
		return service.cancel(id, r.reason());
	}

	@GetMapping("/{id}/history")
	public List<OrderStatusHistory> history(@PathVariable Long id) {
		return service.history(id);
	}

	@PostMapping("/{id}/refunds")
	@ResponseStatus(HttpStatus.CREATED)
	public Refund refund(@PathVariable Long id, @Valid @RequestBody RefundRequest r) {
		return service.requestRefund(id, r);
	}

	@GetMapping("/{id}/refunds")
	public List<Refund> refunds(@PathVariable Long id) {
		return service.refunds(id);
	}
}
