package com.zenve.fashion.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "refunds")
@Getter
@Setter
@NoArgsConstructor
public class Refund {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "refund_id")
	private Long refundId;
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "order_id", nullable = false)
	private Order order;
	@Column(name = "refund_reference", nullable = false, unique = true)
	private String refundReference;
	@Column(nullable = false, precision = 10, scale = 2)
	private BigDecimal amount;
	@Column(nullable = false)
	private String reason;
	@Column(name = "refund_status", nullable = false)
	private String refundStatus;
	@Column(name = "gateway_refund_id")
	private String gatewayRefundId;
	@Column(name = "created_at", insertable = false, updatable = false)
	private LocalDateTime createdAt;
	@Column(name = "updated_at", insertable = false, updatable = false)
	private LocalDateTime updatedAt;
}
