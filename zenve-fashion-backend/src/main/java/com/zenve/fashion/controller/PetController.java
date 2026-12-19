package com.zenve.fashion.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.zenve.fashion.service.PetService;
import com.zenve.fashion.dto.PetRequest;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/pets")
@RequiredArgsConstructor
public class PetController {

    private final PetService petService;

    // Add Pet
    @PostMapping
    public ResponseEntity<?> addPet(
            Authentication auth,
            @Valid @RequestBody PetRequest request) {

        String email = auth.getName();

        return ResponseEntity.ok(
                petService.create(email, request));
    }

    // Get All Pets
    @GetMapping
    public ResponseEntity<?> getPets(Authentication auth) {

        String email = auth.getName();

        return ResponseEntity.ok(
                petService.getAll(email));
    }

    // Get Single Pet
    @GetMapping("/{petId}")
    public ResponseEntity<?> getPet(
            Authentication auth,
            @PathVariable Long petId) {

        String email = auth.getName();

        return ResponseEntity.ok(
                petService.getOne(email, petId));
    }

    // Update Pet
    @PutMapping("/{petId}")
    public ResponseEntity<?> updatePet(
            Authentication auth,
            @PathVariable Long petId,
            @Valid @RequestBody PetRequest request) {

        String email = auth.getName();

        return ResponseEntity.ok(
                petService.update(email, petId, request));
    }

    // Delete Pet
    @DeleteMapping("/{petId}")
    public ResponseEntity<?> deletePet(
            Authentication auth,
            @PathVariable Long petId) {

        String email = auth.getName();

        petService.delete(email, petId);

        return ResponseEntity.ok("Pet deleted successfully");
    }
}
