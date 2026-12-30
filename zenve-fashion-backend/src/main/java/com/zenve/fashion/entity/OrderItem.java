package com.zenve.fashion.entity;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
public class OrderItem {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "order_item_id")
	private Long orderItemId;
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "order_id", nullable = false)
	@JsonBackReference
	private Order order;
	@Column(name = "product_id", nullable = false, length = 20)
	private String productId;
	@Column(name = "product_title", nullable = false, length = 150)
	private String productTitle;
	@Column(name = "product_image", length = 1000)
	private String productImage;
	@Column(length = 100)
	private String sku;
	@Column(name = "selected_size", nullable = false, length = 100)
	private String selectedSize;
	@Column(name = "selected_color", length = 40)
	private String selectedColor;
	@Column(nullable = false)
	private Integer quantity;
	@Column(name = "unit_price", nullable = false, precision = 10, scale = 2)
	private BigDecimal unitPrice;
	@Column(name = "total_price", nullable = false, precision = 10, scale = 2)
	private BigDecimal totalPrice;
}
