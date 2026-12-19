package com.zenve.fashion.service;

import java.util.Comparator;
import java.util.List;

public final class SizeOrder {

    private static final List<String> KNOWN = List.of("XXS", "XS", "S", "M", "L", "XL", "XXL", "XXXL");

    public static final Comparator<String> COMPARATOR = Comparator
            .comparingInt(SizeOrder::position)
            .thenComparing(Comparator.naturalOrder());

    private SizeOrder() {
    }

    private static int position(String size) {
        int index = KNOWN.indexOf(size.toUpperCase());
        return index < 0 ? KNOWN.size() : index;
    }
}
