package com.membros.api.controller;

import com.membros.api.dto.MembroRequest;
import com.membros.api.model.Membro;
import com.membros.api.service.MembroService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/membros")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class MembroController {

    private final MembroService service;

    @PostMapping
    public ResponseEntity<Membro> cadastrar(@Valid @RequestBody MembroRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.cadastrar(request));
    }

    @GetMapping
    public ResponseEntity<List<Membro>> listar() {
        return ResponseEntity.ok(service.listar());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }
}