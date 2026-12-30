
package com.zenve.fashion.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.zenve.fashion.dto.CreateOrderRequest;
import com.zenve.fashion.dto.OrderItemRequest;
import com.zenve.fashion.dto.PaymentConfirmationRequest;
import com.zenve.fashion.dto.RefundRequest;
import com.zenve.fashion.entity.Order;
import com.zenve.fashion.entity.OrderItem;
import com.zenve.fashion.entity.OrderStatusHistory;
import com.zenve.fashion.entity.Payment;
import com.zenve.fashion.entity.Refund;
import com.zenve.fashion.enums.OrderStatus;
import com.zenve.fashion.enums.PaymentStatus;
import com.zenve.fashion.repository.OrderRepository;
import com.zenve.fashion.repository.OrderStatusHistoryRepository;
import com.zenve.fashion.repository.PaymentRepository;
import com.zenve.fashion.repository.RefundRepository;

@Service
public class OrderService {

	private final OrderRepository orderRepository;
	private final OrderStatusHistoryRepository orderStatusHistoryRepository;
	private final PaymentRepository paymentRepository;
	private final ProductStockService productStockService;
	private final RefundRepository refundRepository;

	public OrderService(OrderRepository orderRepository, OrderStatusHistoryRepository orderStatusHistoryRepository,
			PaymentRepository paymentRepository, ProductStockService productStockService,
			RefundRepository refundRepository) {

		this.orderRepository = orderRepository;
		this.orderStatusHistoryRepository = orderStatusHistoryRepository;
		this.paymentRepository = paymentRepository;
		this.productStockService = productStockService;
		this.refundRepository = refundRepository;
	}

	/**
	 * Create a new order and reserve product stock.
	 */
	@Transactional
	public Order create(CreateOrderRequest createOrderRequest) {

		Order order = new Order();

		order.setOrderNumber("ZNV-" + UUID.randomUUID().toString().replace("-", "").substring(0, 16).toUpperCase());

		order.setCustomerName(createOrderRequest.customerName());
		order.setCustomerEmail(createOrderRequest.customerEmail());
		order.setCustomerPhone(createOrderRequest.customerPhone());
		order.setAddressLine1(createOrderRequest.addressLine1());
		order.setAddressLine2(createOrderRequest.addressLine2());
		order.setCity(createOrderRequest.city());
		order.setState(createOrderRequest.state());
		order.setPostalCode(createOrderRequest.postalCode());
		order.setCountry(createOrderRequest.country());

		BigDecimal subtotal = BigDecimal.ZERO;

		for (OrderItemRequest orderItemRequest : createOrderRequest.items()) {

			ProductStockService.ProductLine productLine = productStockService.reserve(orderItemRequest.productId(),
					orderItemRequest.size(), orderItemRequest.color(), orderItemRequest.quantity(),
					order.getOrderNumber());

			OrderItem orderItem = new OrderItem();

			orderItem.setOrder(order);
			orderItem.setProductId(productLine.productId());
			orderItem.setProductTitle(productLine.title());
			orderItem.setSku(productLine.sku());
			orderItem.setSelectedSize(productLine.size());
			orderItem.setSelectedColor(productLine.color());
			orderItem.setQuantity(productLine.quantity());
			orderItem.setUnitPrice(productLine.price());
			orderItem.setTotalPrice(productLine.price().multiply(BigDecimal.valueOf(productLine.quantity())));
			orderItem.setProductImage(productLine.thumbnailUrl());
			order.getItems().add(orderItem);

			subtotal = subtotal.add(orderItem.getTotalPrice());
		}

		BigDecimal shippingAmount = nullToZero(createOrderRequest.shippingAmount());

		BigDecimal discountAmount = nullToZero(createOrderRequest.discountAmount());

		if (discountAmount.compareTo(subtotal.add(shippingAmount)) > 0) {
			throw new IllegalArgumentException("Discount cannot exceed order value.");
		}

		order.setSubtotal(subtotal);
		order.setShippingAmount(shippingAmount);
		order.setDiscountAmount(discountAmount);

		order.setTotalAmount(subtotal.add(shippingAmount).subtract(discountAmount));

		order.setPaymentStatus(PaymentStatus.PENDING);
		order.setOrderStatus(OrderStatus.PENDING_PAYMENT);
		order.setStockReleased(false);
		order.setStockFulfilled(false);

		order = orderRepository.save(order);

		addOrderStatusHistory(order, null, OrderStatus.PENDING_PAYMENT, "Order created; stock reserved.");

		Payment payment = new Payment();

		payment.setOrder(order);
		payment.setPaymentReference("PAY-" + UUID.randomUUID());
		payment.setAmount(order.getTotalAmount());
		payment.setPaymentStatus("PENDING");
		payment.setPaymentMethod(createOrderRequest.paymentMethod());

		paymentRepository.save(payment);

		return order;
	}

	/**
	 * Confirm payment and fulfil reserved stock.
	 */
	@Transactional
	public Order paymentSuccess(Long orderId, PaymentConfirmationRequest paymentConfirmationRequest) {

		Order order = get(orderId);

		if (order.getPaymentStatus() == PaymentStatus.SUCCESS) {
			return order;
		}

		if (order.getOrderStatus() == OrderStatus.CANCELLED) {
			throw new IllegalStateException("Cancelled order cannot be confirmed.");
		}

		if (Boolean.TRUE.equals(order.getStockReleased())) {
			throw new IllegalStateException("Released stock cannot be fulfilled.");
		}

		order.setPaymentStatus(PaymentStatus.SUCCESS);

		if (!Boolean.TRUE.equals(order.getStockFulfilled())) {

			for (OrderItem orderItem : order.getItems()) {

				productStockService.fulfil(orderItem.getProductId(), orderItem.getSelectedSize(),
						orderItem.getSelectedColor(), orderItem.getQuantity(), order.getOrderNumber());
			}

			order.setStockFulfilled(true);
		}

		changeOrderStatus(order, OrderStatus.CONFIRMED, "Payment verified successfully.");

		Payment payment = paymentRepository.findByOrder_OrderId(orderId)
				.orElseThrow(() -> new NoSuchElementException("Payment not found."));

		payment.setPaymentStatus("SUCCESS");
		payment.setGatewayName(paymentConfirmationRequest.gatewayName());
		payment.setGatewayPaymentId(paymentConfirmationRequest.gatewayPaymentId());
		payment.setPaymentMethod(paymentConfirmationRequest.paymentMethod());
		payment.setPaidAt(LocalDateTime.now());

		return order;
	}

	/**
	 * Handle payment failure and release reserved stock.
	 */
	@Transactional
	public Order paymentFailed(Long orderId) {

		Order order = get(orderId);

		if (order.getOrderStatus() == OrderStatus.CANCELLED) {
			return order;
		}

		if (order.getPaymentStatus() == PaymentStatus.SUCCESS) {
			throw new IllegalStateException("Successful payment cannot be marked failed.");
		}

		releaseStock(order);

		order.setPaymentStatus(PaymentStatus.FAILED);

		changeOrderStatus(order, OrderStatus.CANCELLED, "Payment failed; reserved stock released.");

		return order;
	}

	/**
	 * Cancel an order and release its stock.
	 */
	@Transactional
	public Order cancel(Long orderId, String cancellationReason) {

		Order order = get(orderId);

		if (order.getOrderStatus() == OrderStatus.SHIPPED || order.getOrderStatus() == OrderStatus.DELIVERED) {

			throw new IllegalStateException("Shipped or delivered orders cannot be cancelled through this endpoint.");
		}

		if (order.getOrderStatus() == OrderStatus.CANCELLED) {
			return order;
		}

		releaseStock(order);

		changeOrderStatus(order, OrderStatus.CANCELLED, cancellationReason);

		if (order.getPaymentStatus() == PaymentStatus.SUCCESS) {
			order.setPaymentStatus(PaymentStatus.REFUND_PENDING);
		} else {
			order.setPaymentStatus(PaymentStatus.FAILED);
		}

		return order;
	}

	/**
	 * Create a refund request.
	 */
	@Transactional
	public Refund requestRefund(Long orderId, RefundRequest refundRequest) {

		Order order = get(orderId);

		if (order.getPaymentStatus() != PaymentStatus.SUCCESS
				&& order.getPaymentStatus() != PaymentStatus.REFUND_PENDING) {

			throw new IllegalStateException("Refund is available only for a successfully paid order.");
		}

		BigDecimal alreadyRefundedAmount = refundRepository.findByOrder_OrderIdOrderByCreatedAtDesc(orderId).stream()
				.filter(refund -> !"FAILED".equals(refund.getRefundStatus())).map(Refund::getAmount)
				.reduce(BigDecimal.ZERO, BigDecimal::add);

		BigDecimal remainingRefundAmount = order.getTotalAmount().subtract(alreadyRefundedAmount);

		if (refundRequest.amount().compareTo(remainingRefundAmount) > 0) {
			throw new IllegalArgumentException("Refund exceeds remaining paid amount.");
		}

		Refund refund = new Refund();

		refund.setOrder(order);
		refund.setRefundReference("RFD-" + UUID.randomUUID());
		refund.setAmount(refundRequest.amount());
		refund.setReason(refundRequest.reason());
		refund.setRefundStatus("REQUESTED");

		refundRepository.save(refund);

		changeOrderStatus(order, OrderStatus.REFUND_PENDING, "Refund requested: " + refund.getRefundReference());

		order.setPaymentStatus(PaymentStatus.REFUND_PENDING);

		return refund;
	}

	/**
	 * Update refund status after gateway confirmation.
	 */
	@Transactional
	public Refund markRefundSuccess(Long refundId, String gatewayRefundId) {

		Refund refund = refundRepository.findById(refundId)
				.orElseThrow(() -> new NoSuchElementException("Refund not found."));

		refund.setRefundStatus("SUCCESS");
		refund.setGatewayRefundId(gatewayRefundId);

		Order order = refund.getOrder();

		List<Refund> refunds = refundRepository.findByOrder_OrderIdOrderByCreatedAtDesc(order.getOrderId());

		boolean allRefundsCompleted = refunds.stream()
				.allMatch(existingRefund -> "SUCCESS".equals(existingRefund.getRefundStatus()));

		if (allRefundsCompleted) {

			order.setPaymentStatus(PaymentStatus.REFUNDED);

			changeOrderStatus(order, OrderStatus.REFUNDED, "Refund completed.");
		}

		return refund;
	}

	/**
	 * Get order by ID.
	 */
	@Transactional(readOnly = true)
	public Order get(Long orderId) {

		return orderRepository.findById(orderId)
				.orElseThrow(() -> new NoSuchElementException("Order not found: " + orderId));
	}

	/**
	 * Get order by order number.
	 */
	@Transactional(readOnly = true)
	public Order getByNumber(String orderNumber) {

		return orderRepository.findByOrderNumber(orderNumber)
				.orElseThrow(() -> new NoSuchElementException("Order not found: " + orderNumber));
	}

	/**
	 * Get customer orders by email.
	 */
	@Transactional(readOnly = true)
	public List<Order> byEmail(String customerEmail) {

		return orderRepository.findByCustomerEmailOrderByCreatedAtDesc(customerEmail);
	}

	/**
	 * Get order status history.
	 */
	@Transactional(readOnly = true)
	public List<OrderStatusHistory> history(Long orderId) {

		get(orderId);

		return orderStatusHistoryRepository.findByOrder_OrderIdOrderByCreatedAtAsc(orderId);
	}

	/**
	 * Get refunds for an order.
	 */
	@Transactional(readOnly = true)
	public List<Refund> refunds(Long orderId) {

		get(orderId);

		return refundRepository.findByOrder_OrderIdOrderByCreatedAtDesc(orderId);
	}

	/**
	 * Release stock only once for an order.
	 */
	private void releaseStock(Order order) {

		if (Boolean.TRUE.equals(order.getStockReleased())) {
			return;
		}

		for (OrderItem orderItem : order.getItems()) {

			productStockService.release(orderItem.getProductId(), orderItem.getSelectedSize(),
					orderItem.getSelectedColor(), orderItem.getQuantity(), order.getOrderNumber(),
					Boolean.TRUE.equals(order.getStockFulfilled()));
		}

		order.setStockReleased(true);
	}

	/**
	 * Update order status and save status history.
	 */
	private void changeOrderStatus(Order order, OrderStatus newStatus, String remarks) {

		OrderStatus previousStatus = order.getOrderStatus();

		order.setOrderStatus(newStatus);

		addOrderStatusHistory(order, previousStatus, newStatus, remarks);
	}

	/**
	 * Save order status history.
	 */
	private void addOrderStatusHistory(Order order, OrderStatus previousStatus, OrderStatus newStatus,
			String remarks) {

		OrderStatusHistory statusHistory = new OrderStatusHistory();

		statusHistory.setOrder(order);

		statusHistory.setPreviousStatus(previousStatus == null ? null : previousStatus.name());

		statusHistory.setNewStatus(newStatus.name());
		statusHistory.setRemarks(remarks);

		orderStatusHistoryRepository.save(statusHistory);
	}

	/**
	 * Convert null monetary values to zero.
	 */
	private BigDecimal nullToZero(BigDecimal amount) {

		return amount == null ? BigDecimal.ZERO : amount;
	}
}
