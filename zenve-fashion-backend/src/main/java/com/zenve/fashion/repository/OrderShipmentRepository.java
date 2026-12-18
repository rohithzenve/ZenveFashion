package com.zenve.fashion.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.zenve.fashion.entity.OrderShipment;

@Repository
public interface OrderShipmentRepository extends JpaRepository<OrderShipment, Long> {

	Optional<OrderShipment> findByOrder_OrderId(Long orderId);
}
