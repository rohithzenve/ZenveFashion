package com.zenve.fashion.repository;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.zenve.fashion.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment,Long> {
 Optional<Payment> findByOrder_OrderId(Long orderId);
}
