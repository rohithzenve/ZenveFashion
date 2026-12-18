package com.zenve.fashion.service;

import java.util.Locale;

public final class Slugs {

    private Slugs() {
    }

    public static String of(String name) {
        if (name == null) {
            return null;
        }
        return name.toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");
    }
}
