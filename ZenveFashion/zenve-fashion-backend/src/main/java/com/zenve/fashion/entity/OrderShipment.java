
package com.zenve.fashion.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "order_shipments")
@Data
@NoArgsConstructor
public class OrderShipment {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "shipment_id")
	private Long shipmentId;

	@OneToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "order_id", nullable = false, unique = true)
	private Order order;

	@Column(name = "courier_name", nullable = false, length = 100)
	private String courierName;

	@Column(name = "tracking_number", nullable = false, length = 100)
	private String trackingNumber;

	@Column(name = "tracking_url", length = 500)
	private String trackingUrl;

	@Column(name = "shipment_status", nullable = false, length = 30)
	private String shipmentStatus = "PENDING";

	@Column(name = "shipped_at")
	private LocalDateTime shippedAt;

	@Column(name = "estimated_delivery_date")
	private LocalDate estimatedDeliveryDate;

	@Column(name = "delivered_at")
	private LocalDateTime deliveredAt;

	@Column(name = "created_at", insertable = false, updatable = false)
	private LocalDateTime createdAt;
}
