package com.zenve.fashion.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.zenve.fashion.entity.OrderStatusHistory;

public interface OrderStatusHistoryRepository extends JpaRepository<OrderStatusHistory, Long> {
	List<OrderStatusHistory> findByOrder_OrderIdOrderByCreatedAtAsc(Long orderId);
}
