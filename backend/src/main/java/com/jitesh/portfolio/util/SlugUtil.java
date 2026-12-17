package com.jitesh.portfolio.util;

import java.text.Normalizer;
import java.util.Locale;
import java.util.regex.Pattern;

public final class SlugUtil {

    private static final Pattern NON_ALNUM = Pattern.compile("[^a-z0-9]+");

    private SlugUtil() {}

    public static String toSlug(String input) {
        if (input == null || input.isBlank()) {
            return "item-" + System.currentTimeMillis();
        }
        String normalized = Normalizer.normalize(input, Normalizer.Form.NFD)
                .replaceAll("\\p{InCombiningDiacriticalMarks}+", "")
                .toLowerCase(Locale.ROOT);
        String slug = NON_ALNUM.matcher(normalized).replaceAll("-")
                .replaceAll("^-+|-+$", "");
        return slug.isBlank() ? "item-" + System.currentTimeMillis() : slug;
    }

    public static String sanitizePlainText(String input) {
        if (input == null) {
            return null;
        }
        // Strip angle-bracket tags and control characters while keeping normal punctuation
        return input.replaceAll("<[^>]*>", "")
                .replaceAll("[\\p{Cntrl}&&[^\r\n\t]]", "")
                .trim();
    }
}
