package com.vibi.api.taste;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateTasteRequest(
        @NotBlank String title,
        @NotNull TasteCategory category,
        @Min(1) @Max(5) int rating
) {
}
