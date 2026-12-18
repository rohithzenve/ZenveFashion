package com.zenve.fashion.dto;

import com.zenve.fashion.entity.Store;

import java.time.LocalTime;

public record StoreResponse(
        Long storeId,
        String storeName,
        String address,
        String city,
        String state,
        String pincode,
        String phone,
        String email,
        LocalTime openingTime,
        LocalTime closingTime
) {

    public static StoreResponse from(Store store) {
        return new StoreResponse(
                store.getStoreId(),
                store.getStoreName(),
                store.getAddress(),
                store.getCity(),
                store.getState(),
                store.getPincode(),
                store.getPhone(),
                store.getEmail(),
                store.getOpeningTime(),
                store.getClosingTime()
        );
    }
}
