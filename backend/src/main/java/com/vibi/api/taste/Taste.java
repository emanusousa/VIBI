package com.vibi.api.taste;

import java.time.Instant;
import java.util.UUID;

public record Taste(
        UUID id,
        String title,
        TasteCategory category,
        int rating,
        Instant createdAt
) {
}
