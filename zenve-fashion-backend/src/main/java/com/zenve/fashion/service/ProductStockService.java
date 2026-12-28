
package com.zenve.fashion.service;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.zenve.fashion.entity.Inventory;
import com.zenve.fashion.entity.InventoryTransaction;
import com.zenve.fashion.entity.Product;
import com.zenve.fashion.repository.InventoryRepository;
import com.zenve.fashion.repository.InventoryTransactionRepository;
import com.zenve.fashion.repository.ProductRepository;

@Service
public class ProductStockService {

	private static final String ORDER_RESERVED = "ORDER_RESERVED";
	private static final String ORDER_FULFILLED = "ORDER_FULFILLED";
	private static final String ORDER_CANCELLED = "ORDER_CANCELLED";
	private static final String ORDER_CANCELLED_AFTER_FULFILMENT = "ORDER_CANCELLED_PAID";

	private final ProductRepository productRepository;
	private final InventoryRepository inventoryRepository;
	private final InventoryTransactionRepository transactionRepository;

	public ProductStockService(ProductRepository productRepository, InventoryRepository inventoryRepository,
			InventoryTransactionRepository transactionRepository) {

		this.productRepository = productRepository;
		this.inventoryRepository = inventoryRepository;
		this.transactionRepository = transactionRepository;
	}

	public record ProductLine(String productId, String title, BigDecimal price, String sku, String size, String color,
			int quantity, String thumbnailUrl) {
	}

	/**
	 * Reserve available stock when an order is created.
	 */
	@Transactional
	public ProductLine reserve(String productId, String size, String color, int quantity, String orderNumber) {

		validateInput(productId, size, quantity, orderNumber);

		String normalizedSize = size.trim();
		String normalizedColor = normalizeColor(color);

		Product product = productRepository.findById(productId)
				.orElseThrow(() -> new IllegalArgumentException("Product not found: " + productId));

		Inventory inventory = getLockedInventory(productId, normalizedSize, normalizedColor);

		if (inventory.getAvailableQuantity() < quantity) {
			throw new IllegalArgumentException(
					"Insufficient stock. Available quantity: " + inventory.getAvailableQuantity());
		}

		inventory.setAvailableQuantity(inventory.getAvailableQuantity() - quantity);

		inventory.setReservedQuantity(inventory.getReservedQuantity() + quantity);

		inventoryRepository.save(inventory);

		recordTransaction(inventory, orderNumber, ORDER_RESERVED, quantity, "Stock reserved for order.");

		return new ProductLine(product.getProductId(), product.getTitle(), product.getSellingPrice(),
				inventory.getSku(), normalizedSize, normalizedColor, quantity,product.getThumbnailUrl());
	}

	/**
	 * Fulfil reserved stock after successful payment.
	 */
	@Transactional
	public void fulfil(String productId, String size, String color, int quantity, String orderNumber) {

		validateInput(productId, size, quantity, orderNumber);

		Inventory inventory = getLockedInventory(productId, size, color);

		if (inventory.getReservedQuantity() < quantity) {
			throw new IllegalStateException("Insufficient reserved stock for product: " + productId);
		}

		inventory.setReservedQuantity(inventory.getReservedQuantity() - quantity);

		inventoryRepository.save(inventory);

		recordTransaction(inventory, orderNumber, ORDER_FULFILLED, quantity,
				"Payment confirmed; reserved stock fulfilled.");
	}

	/**
	 * Release stock when an order is cancelled or payment fails.
	 */
	@Transactional
	public void release(String productId, String size, String color, int quantity, String orderNumber,
			boolean wasFulfilled) {

		validateInput(productId, size, quantity, orderNumber);

		Inventory inventory = getLockedInventory(productId, size, color);

		if (wasFulfilled) {

			inventory.setAvailableQuantity(inventory.getAvailableQuantity() + quantity);

			inventoryRepository.save(inventory);

			recordTransaction(inventory, orderNumber, ORDER_CANCELLED_AFTER_FULFILMENT, quantity,
					"Stock restored after order cancellation.");

		} else {

			if (inventory.getReservedQuantity() < quantity) {
				throw new IllegalStateException("Insufficient reserved stock to release.");
			}

			inventory.setReservedQuantity(inventory.getReservedQuantity() - quantity);

			inventory.setAvailableQuantity(inventory.getAvailableQuantity() + quantity);

			inventoryRepository.save(inventory);

			recordTransaction(inventory, orderNumber, ORDER_CANCELLED, quantity,
					"Reservation released after cancellation or payment failure.");
		}
	}

	/**
	 * Retrieve inventory with pessimistic write lock.
	 */
	private Inventory getLockedInventory(String productId, String size, String color) {

		String normalizedSize = size.trim();
		String normalizedColor = normalizeColor(color);

		return inventoryRepository.findWithLockByProductIdAndSizeAndColor(productId, normalizedSize, normalizedColor)
				.orElseThrow(() -> new IllegalArgumentException("Inventory not found for product: " + productId));
	}

	/**
	 * Save inventory transaction history.
	 */
	private void recordTransaction(Inventory inventory, String orderNumber, String transactionType, int quantity,
			String remarks) {

		InventoryTransaction inventoryTransaction = new InventoryTransaction();

		inventoryTransaction.setInventory(inventory);
		inventoryTransaction.setOrderNumber(orderNumber);
		inventoryTransaction.setTransactionType(transactionType);
		inventoryTransaction.setQuantity(quantity);
		inventoryTransaction.setRemarks(remarks);

		transactionRepository.save(inventoryTransaction);
	}

	/**
	 * Normalize colour input.
	 */
	private String normalizeColor(String color) {
		return color == null ? "" : color.trim();
	}

	/**
	 * Validate stock operation inputs.
	 */
	private void validateInput(String productId, String size, int quantity, String orderNumber) {

		if (productId == null || productId.isBlank()) {
			throw new IllegalArgumentException("Product ID is required.");
		}

		if (size == null || size.isBlank()) {
			throw new IllegalArgumentException("Product size is required.");
		}

		if (quantity <= 0) {
			throw new IllegalArgumentException("Quantity must be greater than zero.");
		}

		if (orderNumber == null || orderNumber.isBlank()) {
			throw new IllegalArgumentException("Order number is required.");
		}
	}
}
