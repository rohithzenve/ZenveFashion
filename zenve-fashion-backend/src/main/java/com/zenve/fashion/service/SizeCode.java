package com.zenve.fashion.service;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class SizeCode {

    private static final Pattern CODE = Pattern.compile(
            "^(?:OWNER\\s+)?(XXXL|XXL|XL|XXS|XS|S|M|L)\\b.*$", Pattern.CASE_INSENSITIVE);

    private SizeCode() {
    }

    public static String of(String size) {
        Matcher matcher = CODE.matcher(size.trim());
        return matcher.matches() ? matcher.group(1).toUpperCase() : size.trim().toUpperCase();
    }

    public static boolean matches(String code, String size) {
        return of(size).equals(code.trim().toUpperCase());
    }
}
