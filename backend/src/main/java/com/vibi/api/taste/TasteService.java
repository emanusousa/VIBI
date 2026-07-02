package com.vibi.api.taste;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
public class TasteService {
    private final List<Taste> tastes = new ArrayList<>();

    public List<Taste> findAll() {
        return tastes.stream()
                .sorted(Comparator.comparing(Taste::createdAt).reversed())
                .toList();
    }

    public Taste create(CreateTasteRequest request) {
        Taste taste = new Taste(
                UUID.randomUUID(),
                request.title().trim(),
                request.category(),
                request.rating(),
                Instant.now()
        );
        tastes.add(taste);
        return taste;
    }

    public String buildTasteSummary() {
        if (tastes.isEmpty()) {
            return "O usuario ainda nao cadastrou gostos.";
        }

        StringBuilder summary = new StringBuilder("Gostos cadastrados pelo usuario:\n");
        for (Taste taste : findAll()) {
            summary.append("- ")
                    .append(taste.title())
                    .append(" | categoria: ")
                    .append(taste.category())
                    .append(" | nota: ")
                    .append(taste.rating())
                    .append("/5\n");
        }
        return summary.toString();
    }
}
