package com.zenve.fashion.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.zenve.fashion.entity.Refund;

public interface RefundRepository extends JpaRepository<Refund,Long> {
 List<Refund> findByOrder_OrderIdOrderByCreatedAtDesc(Long orderId);
}
