package com.vibi.api.chat;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ChatRequest(
        @NotBlank String message,
        @NotNull ChatMode mode
) {
}
