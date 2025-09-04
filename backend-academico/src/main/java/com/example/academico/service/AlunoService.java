package com.example.academico.service;

import com.example.academico.dto.AlunoDTO;
import com.example.academico.dto.AlunoRequestDTO;
import com.example.academico.model.Aluno;
import com.example.academico.repository.AlunoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class AlunoService {

    @Autowired
    private AlunoRepository alunoRepository;

    @Transactional(readOnly = true)
    public List<AlunoDTO> listarTodos() {
        List<Aluno> alunos = alunoRepository.findAll();
        return alunos.stream().map(AlunoDTO::new).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<AlunoDTO> listarPorId(Long id) {
        return alunoRepository.findById(id).map(AlunoDTO::new);
    }

    @Transactional
    public AlunoDTO inserir(AlunoRequestDTO alunoRequestDTO) {
        Aluno aluno = new Aluno();
        aluno.setNome(alunoRequestDTO.getNome());
        aluno.setSexo(alunoRequestDTO.getSexo());
        aluno.setDt_nasc(alunoRequestDTO.getDt_nasc());
        aluno = alunoRepository.save(aluno);
        return new AlunoDTO(aluno);
    }

    @Transactional
    public Optional<AlunoDTO> alterar(Long id, AlunoRequestDTO alunoRequestDTO) {
        return alunoRepository.findById(id)
                .map(alunoExistente -> {
                    alunoExistente.setNome(alunoRequestDTO.getNome());
                    alunoExistente.setSexo(alunoRequestDTO.getSexo());
                    alunoExistente.setDt_nasc(alunoRequestDTO.getDt_nasc());
                    Aluno alunoAtualizado = alunoRepository.save(alunoExistente);
                    return new AlunoDTO(alunoAtualizado);
                });
    }

    @Transactional
    public boolean excluir(Long id) {
        if (alunoRepository.existsById(id)) {
            alunoRepository.deleteById(id);
            return true;
        }
        return false;
    }
}

