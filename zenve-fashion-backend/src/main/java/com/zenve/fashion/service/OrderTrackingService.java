
package com.zenve.fashion.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.NoSuchElementException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.zenve.fashion.dto.OrderTrackingHistoryResponse;
import com.zenve.fashion.dto.OrderTrackingResponse;
import com.zenve.fashion.dto.UpdateTrackingRequest;
import com.zenve.fashion.entity.Order;
import com.zenve.fashion.entity.OrderShipment;
import com.zenve.fashion.entity.OrderStatusHistory;
import com.zenve.fashion.enums.OrderStatus;
import com.zenve.fashion.repository.OrderRepository;
import com.zenve.fashion.repository.OrderShipmentRepository;
import com.zenve.fashion.repository.OrderStatusHistoryRepository;

@Service
public class OrderTrackingService {

	private final OrderRepository orderRepository;
	private final OrderShipmentRepository shipmentRepository;
	private final OrderStatusHistoryRepository historyRepository;

	public OrderTrackingService(OrderRepository orderRepository, OrderShipmentRepository shipmentRepository,
			OrderStatusHistoryRepository historyRepository) {

		this.orderRepository = orderRepository;
		this.shipmentRepository = shipmentRepository;
		this.historyRepository = historyRepository;
	}

	@Transactional
	public OrderTrackingResponse updateTracking(Long orderId, UpdateTrackingRequest request) {

		Order order = getOrder(orderId);
		OrderStatus currentStatus = order.getOrderStatus();
		OrderStatus newStatus = request.status();

		if (newStatus == null) {
			throw new IllegalArgumentException("Order status is required.");
		}

		if (newStatus == OrderStatus.PACKED) {
			validateTransition(currentStatus, OrderStatus.CONFIRMED);

		} else if (newStatus == OrderStatus.SHIPPED) {

			validateTransition(currentStatus, OrderStatus.PACKED);
			validateShippingDetails(request);
			saveShipment(order, request);

		} else if (newStatus == OrderStatus.DELIVERED) {
			validateTransition(currentStatus, OrderStatus.SHIPPED);
			OrderShipment shipment = getShipment(orderId);
			shipment.setShipmentStatus("DELIVERED");
			shipment.setDeliveredAt(LocalDateTime.now());

			shipmentRepository.save(shipment);

		} else {

			throw new IllegalArgumentException("Only PACKED, SHIPPED and DELIVERED statuses can be updated here.");
		}

		order.setOrderStatus(newStatus);
		saveStatusHistory(order, currentStatus, newStatus, request.remarks());
		orderRepository.save(order);
		return getTracking(orderId);
	}

	@Transactional(readOnly = true)
	public OrderTrackingResponse getTracking(Long orderId) {

		Order order = getOrder(orderId);

		OrderShipment shipment = shipmentRepository.findByOrder_OrderId(orderId).orElse(null);
		List<OrderTrackingHistoryResponse> statusHistory = historyRepository
				.findByOrder_OrderIdOrderByCreatedAtAsc(orderId).stream().map(this::toHistoryResponse).toList();
		return new OrderTrackingResponse(order.getOrderId(), order.getOrderNumber(), order.getOrderStatus(),
				order.getOrderStatus() == OrderStatus.DELIVERED, shipment == null ? null : shipment.getCourierName(),
				shipment == null ? null : shipment.getTrackingNumber(),
				shipment == null ? null : shipment.getTrackingUrl(),
				shipment == null ? null : shipment.getEstimatedDeliveryDate(),
				shipment == null ? null : shipment.getShippedAt(), shipment == null ? null : shipment.getDeliveredAt(),
				statusHistory);
	}

	private void saveShipment(Order order, UpdateTrackingRequest request) {

		OrderShipment shipment = shipmentRepository.findByOrder_OrderId(order.getOrderId())
				.orElseGet(OrderShipment::new);

		shipment.setOrder(order);
		shipment.setCourierName(request.courierName().trim());
		shipment.setTrackingNumber(request.trackingNumber().trim());
		shipment.setTrackingUrl(request.trackingUrl());
		shipment.setShipmentStatus("SHIPPED");
		shipment.setShippedAt(LocalDateTime.now());
		shipment.setEstimatedDeliveryDate(request.estimatedDeliveryDate());

		shipmentRepository.save(shipment);
	}

	private void validateShippingDetails(UpdateTrackingRequest request) {

		if (request.courierName() == null || request.courierName().isBlank()) {
			throw new IllegalArgumentException("Courier partner name is required.");
		}

		if (request.trackingNumber() == null || request.trackingNumber().isBlank()) {
			throw new IllegalArgumentException("Tracking number is required.");
		}

		if (request.trackingUrl() != null && !request.trackingUrl().isBlank()
				&& !request.trackingUrl().startsWith("https://") && !request.trackingUrl().startsWith("http://")) {
			throw new IllegalArgumentException("Tracking URL must start with http:// or https://.");
		}
	}

	private void validateTransition(OrderStatus currentStatus, OrderStatus expectedPreviousStatus) {

		if (currentStatus != expectedPreviousStatus) {
			throw new IllegalStateException("Invalid order status transition. Current status: " + currentStatus
					+ ", expected: " + expectedPreviousStatus);
		}
	}

	private void saveStatusHistory(Order order, OrderStatus previousStatus, OrderStatus newStatus, String remarks) {

		OrderStatusHistory statusHistory = new OrderStatusHistory();

		statusHistory.setOrder(order);
		statusHistory.setPreviousStatus(previousStatus.name());
		statusHistory.setNewStatus(newStatus.name());
		statusHistory.setRemarks(remarks);
		historyRepository.save(statusHistory);
	}

	private OrderTrackingHistoryResponse toHistoryResponse(OrderStatusHistory statusHistory) {

		return new OrderTrackingHistoryResponse(statusHistory.getPreviousStatus(), statusHistory.getNewStatus(),
				statusHistory.getRemarks(), statusHistory.getCreatedAt());
	}

	private Order getOrder(Long orderId) {

		return orderRepository.findById(orderId)
				.orElseThrow(() -> new NoSuchElementException("Order not found: " + orderId));
	}

	private OrderShipment getShipment(Long orderId) {

		return shipmentRepository.findByOrder_OrderId(orderId)
				.orElseThrow(() -> new NoSuchElementException("Shipment not found for order: " + orderId));
	}
}
