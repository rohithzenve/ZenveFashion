package com.zenve.fashion.repository;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.zenve.fashion.entity.Order;
import com.zenve.fashion.entity.Payment;

import jakarta.persistence.LockModeType;

public interface PaymentRepository extends JpaRepository<Payment,Long> {
 Optional<Payment> findByOrder_OrderId(Long orderId);

 Optional<Order> findByTransactionId(String razorpayPaymentId);
 

 Optional<Payment> findByPaymentReference(String paymentReference);

 Optional<Payment> findByGatewayPaymentId(String gatewayPaymentId);

 @Lock(LockModeType.PESSIMISTIC_WRITE)
 @Query("SELECT p FROM Payment p WHERE p.paymentReference = :reference")
 Optional<Payment> findByReferenceForUpdate(
         @Param("reference") String reference);
}
