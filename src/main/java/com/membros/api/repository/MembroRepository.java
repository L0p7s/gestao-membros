package com.membros.api.repository;

import com.membros.api.model.Membro;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MembroRepository extends JpaRepository<Membro, Long> {
    boolean existsByCpf(String cpf);
}
