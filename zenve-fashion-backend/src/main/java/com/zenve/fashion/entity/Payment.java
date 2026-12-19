package com.zenve.fashion.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "payments")
@Getter
@Setter
@NoArgsConstructor
public class Payment {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "payment_id")
	private Long paymentId;
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "order_id", nullable = false)
	private Order order;
	@Column(name = "payment_reference", nullable = false, unique = true)
	private String paymentReference;
	@Column(name = "gateway_name")
	private String gatewayName;	
	@Column(name = "gateway_order_id", unique = true)
	private String gatewayOrderId;
	@Column(name = "gateway_payment_id")
	private String gatewayPaymentId;
	@Column(name = "payment_method")
	private String paymentMethod;
	@Column(nullable = false, precision = 10, scale = 2)
	private BigDecimal amount;
	@Column(name = "payment_status", nullable = false)
	private String paymentStatus;
	@Column(name = "paid_at")
	private LocalDateTime paidAt;
	@Column(name = "created_at", insertable = false, updatable = false)
	private LocalDateTime createdAt;
}
