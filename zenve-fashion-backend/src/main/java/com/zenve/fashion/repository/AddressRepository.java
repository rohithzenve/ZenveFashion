package com.zenve.fashion.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.zenve.fashion.entity.Address;

public interface AddressRepository extends JpaRepository<Address, Long> {

	List<Address> findByUserUserId(Long userId);

	long countByUserUserId(Long userId);

	Optional<Address> findByAddressIdAndUserUserId(Long addressId, Long userId);

	Optional<Address> findByUserUserIdAndIsDefaultTrue(Long userId);
}