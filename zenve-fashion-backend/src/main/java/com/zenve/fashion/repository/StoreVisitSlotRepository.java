package com.zenve.fashion.repository;

import com.zenve.fashion.entity.StoreVisitSlot;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.Collection;
import java.util.List;

public interface StoreVisitSlotRepository extends JpaRepository<StoreVisitSlot, Long> {

    List<StoreVisitSlot> findByStoreIdAndVisitDateBetweenAndAvailableTrueOrderByVisitDateAscStartTimeAsc(
            Long storeId, LocalDate from, LocalDate to);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM StoreVisitSlot s WHERE s.slotId IN :slotIds ORDER BY s.slotId")
    List<StoreVisitSlot> findAllForUpdate(@Param("slotIds") Collection<Long> slotIds);
    
    List<StoreVisitSlot> findByVisitDate(LocalDate visitDate);
}
