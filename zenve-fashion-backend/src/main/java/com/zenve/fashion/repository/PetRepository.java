package com.zenve.fashion.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;


import com.zenve.fashion.entity.Pet;

public interface PetRepository
extends JpaRepository<Pet, Long> {

List<Pet> findByUserUserId(Long userId);

Optional<Pet> findByPetIdAndUserUserId(
Long petId, Long userId
);
}