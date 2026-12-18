package com.zenve.fashion.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.zenve.fashion.entity.InventoryTransaction;

@Repository
public interface InventoryTransactionRepository
        extends JpaRepository<InventoryTransaction, Long> {

    List<InventoryTransaction> findByOrderNumber(String orderNumber);

    List<InventoryTransaction> findByOrderNumberOrderByCreatedAtDesc(
            String orderNumber);

    List<InventoryTransaction> findByInventoryInventoryId(
            Long inventoryId);
}
