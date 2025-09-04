package com.example.academico.dto;

import com.example.academico.model.Aluno;
import java.time.LocalDate;

public class AlunoDTO {
    private Long id;
    private String nome;
    private String sexo;
    private LocalDate dt_nasc;

    public AlunoDTO() {
    }

    public AlunoDTO(Aluno aluno) {
        this.id = aluno.getId();
        this.nome = aluno.getNome();
        this.sexo = aluno.getSexo();
        this.dt_nasc = aluno.getDt_nasc();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getSexo() {
        return sexo;
    }

    public void setSexo(String sexo) {
        this.sexo = sexo;
    }

    public LocalDate getDt_nasc() {
        return dt_nasc;
    }

    public void setDt_nasc(LocalDate dt_nasc) {
        this.dt_nasc = dt_nasc;
    }
}

