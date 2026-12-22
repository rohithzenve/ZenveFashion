package com.zenve.fashion.entity;

import java.time.LocalDateTime;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "order_status_history")
@Getter
@Setter
@NoArgsConstructor
public class OrderStatusHistory {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "history_id")
	private Long historyId;
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "order_id", nullable = false)
	private Order order;
	@Column(name = "previous_status", length = 30)
	private String previousStatus;
	@Column(name = "new_status", nullable = false, length = 30)
	private String newStatus;
	@Column(length = 255)
	private String remarks;
	@Column(name = "created_at", insertable = false, updatable = false)
	private LocalDateTime createdAt;
}
