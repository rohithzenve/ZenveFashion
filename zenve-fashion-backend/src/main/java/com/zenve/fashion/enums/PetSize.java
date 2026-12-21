package com.zenve.fashion.enums;

public enum PetSize {
    XS(36),
    S(42),
    M(52),
    L(62);

    private final int chestSizeCm;

    PetSize(int chestSizeCm) {
        this.chestSizeCm = chestSizeCm;
    }

    public int getChestSizeCm() {
        return chestSizeCm;
    }
}