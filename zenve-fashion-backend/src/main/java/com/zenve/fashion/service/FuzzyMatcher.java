package com.zenve.fashion.service;

import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.Set;

public final class FuzzyMatcher {

    private static final double MINIMUM_SIMILARITY = 0.80;
    private static final double PREFIX_SCORE = 0.95;
    private static final int MINIMUM_PREFIX_LENGTH = 2;
    private static final int MINIMUM_PLURAL_LENGTH = 4;

    private FuzzyMatcher() {
    }

    public static Set<String> queryWords(String text) {
        return split(text.toLowerCase().replace("-", ""));
    }

    public static Set<String> productWords(String text) {
        String lower = text.toLowerCase();
        Set<String> words = split(lower);
        words.addAll(split(lower.replace("-", "")));
        words.addAll(words.stream().map(FuzzyMatcher::singular).toList());
        return words;
    }

    public static double score(Set<String> queryWords, Set<String> productWords, boolean allowPrefix) {
        if (queryWords.isEmpty()) {
            return 0;
        }
        double total = 0;
        for (String queryWord : queryWords) {
            double best = productWords.stream()
                    .mapToDouble(productWord -> wordScore(queryWord, productWord, allowPrefix))
                    .max()
                    .orElse(0);
            if (best < MINIMUM_SIMILARITY) {
                return 0;
            }
            total += best;
        }
        return total / queryWords.size();
    }

    static double similarity(String first, String second) {
        int longest = Math.max(first.length(), second.length());
        if (longest == 0) {
            return 1;
        }
        return 1.0 - (double) distance(first, second) / longest;
    }

    private static double wordScore(String queryWord, String productWord, boolean allowPrefix) {
        if (productWord.equals(queryWord)) {
            return 1;
        }
        if (allowPrefix && queryWord.length() >= MINIMUM_PREFIX_LENGTH && productWord.startsWith(queryWord)) {
            return PREFIX_SCORE;
        }
        return similarity(queryWord, productWord);
    }

    private static String singular(String word) {
        if (word.endsWith("sses")) {
            return word.substring(0, word.length() - 2);
        }
        if (word.length() >= MINIMUM_PLURAL_LENGTH && word.endsWith("s") && !word.endsWith("ss")) {
            return word.substring(0, word.length() - 1);
        }
        return word;
    }

    private static int distance(String first, String second) {
        int[][] table = new int[first.length() + 1][second.length() + 1];
        for (int i = 0; i <= first.length(); i++) {
            table[i][0] = i;
        }
        for (int j = 0; j <= second.length(); j++) {
            table[0][j] = j;
        }
        for (int i = 1; i <= first.length(); i++) {
            for (int j = 1; j <= second.length(); j++) {
                int cost = first.charAt(i - 1) == second.charAt(j - 1) ? 0 : 1;
                table[i][j] = Math.min(
                        Math.min(table[i - 1][j] + 1, table[i][j - 1] + 1),
                        table[i - 1][j - 1] + cost);
                boolean swapped = i > 1 && j > 1
                        && first.charAt(i - 1) == second.charAt(j - 2)
                        && first.charAt(i - 2) == second.charAt(j - 1);
                if (swapped) {
                    table[i][j] = Math.min(table[i][j], table[i - 2][j - 2] + 1);
                }
            }
        }
        return table[first.length()][second.length()];
    }

    private static Set<String> split(String text) {
        Set<String> words = new LinkedHashSet<>(Arrays.asList(text.split("[^a-z0-9]+")));
        words.remove("");
        return words;
    }
}
