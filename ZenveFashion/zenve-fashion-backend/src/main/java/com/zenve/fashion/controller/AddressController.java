package com.zenve.fashion.controller;


import org.springframework.security.core.Authentication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.zenve.fashion.dto.AddressRequest;
import com.zenve.fashion.service.AddressService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;

    @PostMapping
    public ResponseEntity<?> add(
            Authentication auth,
            @RequestBody AddressRequest request) {

        Long userId = Long.valueOf(auth.getName());

        return ResponseEntity.ok(
            addressService.addAddress(userId, request));
    }

    @GetMapping
    public ResponseEntity<?> getAll(Authentication auth) {

        Long userId = Long.valueOf(auth.getName());

        return ResponseEntity.ok(
            addressService.getAddresses(userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            Authentication auth,
            @PathVariable Long id,
            @RequestBody AddressRequest request) {

        Long userId = Long.valueOf(auth.getName());

        return ResponseEntity.ok(
            addressService.updateAddress(userId, id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(
            Authentication auth,
            @PathVariable Long id) {

        Long userId = Long.valueOf(auth.getName());

        addressService.deleteAddress(userId, id);

        return ResponseEntity.ok("Address deleted");
    }

    @PatchMapping("/{id}/default")
    public ResponseEntity<?> setDefault(
            Authentication auth,
            @PathVariable Long id) {

        Long userId = Long.valueOf(auth.getName());

        addressService.setDefault(userId, id);

        return ResponseEntity.ok(
            "Default address updated");
    }
}
