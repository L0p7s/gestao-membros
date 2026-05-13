package com.membros.api.service;

import com.membros.api.dto.MembroRequest;
import com.membros.api.model.Membro;
import com.membros.api.repository.MembroRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MembroService {

    private final MembroRepository repository;

    public Membro cadastrar(MembroRequest request) {
        String cpfNumeros = request.getCpf().replaceAll("\\D", "");

        if (!cpfValido(cpfNumeros)) {
            throw new IllegalArgumentException("CPF inválido");
        }

        if (repository.existsByCpf(cpfNumeros)) {
            throw new IllegalArgumentException("CPF já cadastrado");
        }

        if (LocalDate.now().minusYears(18).isBefore(request.getDataNascimento())) {
            throw new IllegalArgumentException("Membro deve ter pelo menos 18 anos");
        }

        Membro membro = new Membro();
        membro.setNome(request.getNome());
        membro.setCpf(cpfNumeros);
        membro.setDataNascimento(request.getDataNascimento());
        membro.setAtivo(request.getAtivo() != null ? request.getAtivo() : true);

        return repository.save(membro);
    }

    public List<Membro> listar() {
        return repository.findAll();
    }

    public void deletar(Long id) {
        repository.deleteById(id);
    }

    private boolean cpfValido(String cpf) {
        if (cpf.length() != 11) return false;
        if (cpf.chars().distinct().count() == 1) return false;

        int soma = 0;
        for (int i = 0; i < 9; i++)
            soma += (cpf.charAt(i) - '0') * (10 - i);
        int primeiroDigito = 11 - (soma % 11);
        if (primeiroDigito >= 10) primeiroDigito = 0;
        if (primeiroDigito != (cpf.charAt(9) - '0')) return false;

        soma = 0;
        for (int i = 0; i < 10; i++)
            soma += (cpf.charAt(i) - '0') * (11 - i);
        int segundoDigito = 11 - (soma % 11);
        if (segundoDigito >= 10) segundoDigito = 0;

        return segundoDigito == (cpf.charAt(10) - '0');
    }
}