package com.zenve.fashion.dto;


import java.time.LocalDateTime;

import com.zenve.fashion.enums.PetSize;
import com.zenve.fashion.enums.PetType;
import com.zenve.fashion.enums.Gender;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PetResponse {
    private Long petId;
    private String petName;
    private PetType petType;
    private Gender gender;
    private PetSize size;
    private java.math.BigDecimal chestSizeCm;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
