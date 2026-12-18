package com.zenve.fashion.repository;

import com.zenve.fashion.entity.CouponUsage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CouponUsageRepository extends JpaRepository<CouponUsage, Long> {

    long countByCouponId(Long couponId);

    boolean existsByCouponIdAndUserId(Long couponId, Long userId);
}
