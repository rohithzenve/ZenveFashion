package com.zenve.fashion.service;

import com.zenve.fashion.dto.CouponDtos.CreateCouponRequest;
import com.zenve.fashion.entity.Coupon;
import com.zenve.fashion.exceptions.InvalidRequestException;
import com.zenve.fashion.repository.CouponRepository;
import com.zenve.fashion.repository.CouponUsageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CouponService {

    private final CouponRepository couponRepository;
    private final CouponUsageRepository couponUsageRepository;

    public Coupon create(CreateCouponRequest request) {
        String code = request.couponCode().trim().toUpperCase();
        if (couponRepository.findByCouponCodeIgnoreCase(code).isPresent()) {
            throw new InvalidRequestException("Coupon code already exists");
        }
        if (request.discountType().equals("PERCENTAGE")
                && request.discountValue().compareTo(BigDecimal.valueOf(100)) > 0) {
            throw new InvalidRequestException("Percentage cannot be more than 100");
        }
        Coupon coupon = new Coupon();
        coupon.setCouponCode(code);
        coupon.setDiscountType(request.discountType());
        coupon.setDiscountValue(request.discountValue());
        coupon.setMinimumOrderAmount(request.minimumOrderAmount());
        coupon.setMaximumDiscount(request.maximumDiscount());
        coupon.setStartDate(LocalDateTime.now());
        coupon.setExpiryDate(request.expiryDate());
        coupon.setUsageLimit(request.usageLimit());
        coupon.setActive(true);
        coupon.setCreatedAt(LocalDateTime.now());
        return couponRepository.save(coupon);
    }

    public Coupon findByCode(String code) {
        return couponRepository.findByCouponCodeIgnoreCase(code.trim())
                .orElseThrow(() -> new InvalidRequestException("Invalid coupon code"));
    }

    public Optional<Coupon> findById(Long couponId) {
        return couponId == null ? Optional.empty() : couponRepository.findById(couponId);
    }

    public Optional<String> findProblem(Coupon coupon, Long userId, BigDecimal subtotal) {
        LocalDateTime now = LocalDateTime.now();
        if (!coupon.getActive() || now.isBefore(coupon.getStartDate())) {
            return Optional.of("Coupon is not active");
        }
        if (now.isAfter(coupon.getExpiryDate())) {
            return Optional.of("Coupon has expired");
        }
        if (subtotal.compareTo(coupon.getMinimumOrderAmount()) < 0) {
            return Optional.of("Minimum order value is " + coupon.getMinimumOrderAmount());
        }
        if (couponUsageRepository.countByCouponId(coupon.getCouponId()) >= coupon.getUsageLimit()) {
            return Optional.of("Coupon usage limit reached");
        }
        if (couponUsageRepository.existsByCouponIdAndUserId(coupon.getCouponId(), userId)) {
            return Optional.of("You have already used this coupon");
        }
        return Optional.empty();
    }

    public BigDecimal calculateDiscount(Coupon coupon, BigDecimal subtotal) {
        BigDecimal discount = coupon.getDiscountType().equals("PERCENTAGE")
                ? subtotal.multiply(coupon.getDiscountValue()).divide(BigDecimal.valueOf(100))
                : coupon.getDiscountValue();
        return discount.min(coupon.getMaximumDiscount())
                .min(subtotal)
                .setScale(2, RoundingMode.HALF_UP);
    }
}
