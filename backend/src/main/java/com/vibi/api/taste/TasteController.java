package com.vibi.api.taste;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/tastes")
public class TasteController {
    private final TasteService tasteService;

    public TasteController(TasteService tasteService) {
        this.tasteService = tasteService;
    }

    @GetMapping
    public List<Taste> findAll() {
        return tasteService.findAll();
    }

    @PostMapping
    public Taste create(@Valid @RequestBody CreateTasteRequest request) {
        return tasteService.create(request);
    }
}
