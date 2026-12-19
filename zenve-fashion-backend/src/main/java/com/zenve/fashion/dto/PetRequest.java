package com.zenve.fashion.dto;

import java.math.BigDecimal;

import com.zenve.fashion.enums.Gender;
import com.zenve.fashion.enums.PetSize;
import com.zenve.fashion.enums.PetType;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;





import jakarta.validation.constraints.Size;

import lombok.Data;

@Data
public class PetRequest {

    @NotBlank(message = "Pet name is required")
    @Size(max = 100, message = "Pet name cannot exceed 100 characters")
    private String petName;

    @NotNull(message = "Pet type is required")
    private PetType petType;

    @NotNull(message = "Gender is required")
    private Gender gender;

    @NotNull(message = "Pet size is required")
    private PetSize size;

    @DecimalMin(value = "0.1",
            message = "Chest size must be greater than zero")
    private BigDecimal chestSizeCm;
}
