package com.zenve.fashion.repository;

import com.zenve.fashion.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    List<CartItem> findByCartIdOrderByCartItemId(Long cartId);
}
