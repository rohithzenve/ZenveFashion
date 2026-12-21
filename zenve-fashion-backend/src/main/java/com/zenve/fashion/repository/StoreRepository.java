package com.zenve.fashion.repository;

import com.zenve.fashion.entity.Store;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StoreRepository extends JpaRepository<Store, Long> {

    List<Store> findByActiveTrueOrderByStoreNameAsc();

    List<Store> findByActiveTrueAndCityIgnoreCaseOrderByStoreNameAsc(String city);

    Optional<Store> findByStoreIdAndActiveTrue(Long storeId);
}
