package com.zenve.fashion.repository;

import com.zenve.fashion.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {

    Optional<Cart> findFirstByUserIdAndStatus(Long userId, String status);
}
