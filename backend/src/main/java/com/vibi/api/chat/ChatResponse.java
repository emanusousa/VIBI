package com.vibi.api.chat;

public record ChatResponse(
        String answer,
        String mode,
        double temperature,
        String contextUsed
) {
}
