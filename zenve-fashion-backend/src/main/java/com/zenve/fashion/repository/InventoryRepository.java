
package com.zenve.fashion.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.stereotype.Repository;
import com.zenve.fashion.entity.Inventory;
import jakarta.persistence.LockModeType;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {

	Optional<Inventory> findByProductIdAndSizeAndColor(String productId, String size, String color);

	@Lock(LockModeType.PESSIMISTIC_WRITE)
	Optional<Inventory> findWithLockByProductIdAndSizeAndColor(String productId, String size, String color);

	Optional<Inventory> findByVariantId(Long variantId);

	default int availableQuantity(Long variantId) {
		return findByVariantId(variantId).map(Inventory::getAvailableQuantity).orElse(0);

	}
}
