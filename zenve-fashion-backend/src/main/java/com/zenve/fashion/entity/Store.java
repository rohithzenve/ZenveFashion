package com.zenve.fashion.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalTime;

@Entity
@Table(name = "stores")
@Getter
@Setter
@NoArgsConstructor
public class Store {

    @Id
    private Long storeId;

    private String storeName;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private String phone;
    private String email;
    private LocalTime openingTime;
    private LocalTime closingTime;

    @Column(name = "is_active")
    private Boolean active;
}
