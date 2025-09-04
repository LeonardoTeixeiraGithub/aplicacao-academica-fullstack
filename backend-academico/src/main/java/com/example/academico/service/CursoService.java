package com.example.academico.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.academico.dto.CursoDTO;
import com.example.academico.dto.CursoRequestDTO;
import com.example.academico.model.Curso;
import com.example.academico.repository.CursoRepository;

@Service
public class CursoService {

    @Autowired
    private CursoRepository cursoRepository;

    public List<CursoDTO> listarTodos() {
        List<Curso> cursos = cursoRepository.findAll();
        return cursos.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public CursoDTO buscarPorId(Integer id) {
        Optional<Curso> curso = cursoRepository.findById(id);
        if (curso.isPresent()) {
            return convertToDTO(curso.get());
        }
        throw new RuntimeException("Curso não encontrado com ID: " + id);
    }

    public CursoDTO inserir(CursoRequestDTO cursoRequestDTO) {
        Curso curso = new Curso();
        curso.setNomeCurso(cursoRequestDTO.getNomeCurso());
        
        Curso cursoSalvo = cursoRepository.save(curso);
        return convertToDTO(cursoSalvo);
    }

    public CursoDTO alterar(Integer id, CursoRequestDTO cursoRequestDTO) {
        Optional<Curso> cursoExistente = cursoRepository.findById(id);
        if (cursoExistente.isPresent()) {
            Curso curso = cursoExistente.get();
            curso.setNomeCurso(cursoRequestDTO.getNomeCurso());
            
            Curso cursoAtualizado = cursoRepository.save(curso);
            return convertToDTO(cursoAtualizado);
        }
        throw new RuntimeException("Curso não encontrado com ID: " + id);
    }

    public void excluir(Integer id) {
        if (cursoRepository.existsById(id)) {
            cursoRepository.deleteById(id);
        } else {
            throw new RuntimeException("Curso não encontrado com ID: " + id);
        }
    }

    private CursoDTO convertToDTO(Curso curso) {
        CursoDTO dto = new CursoDTO();
        dto.setIdCurso(curso.getIdCurso());
        dto.setNomeCurso(curso.getNomeCurso());
        return dto;
    }
}

