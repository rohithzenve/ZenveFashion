package com.zenve.fashion.repository;

import com.zenve.fashion.entity.HomepageBanner;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface HomepageBannerRepository extends JpaRepository<HomepageBanner, Long> {

    List<HomepageBanner> findByActiveTrueAndStartDateLessThanEqualAndEndDateGreaterThanEqualOrderByDisplayOrderAsc(
            LocalDateTime start, LocalDateTime end);
}
