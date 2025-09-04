import { Component, OnInit } from '@angular/core';
import { AlunoService } from '../services/aluno.service';
import { Aluno } from '../aluno/aluno.model';

@Component({
  selector: 'app-aluno-list',
  templateUrl: './aluno-list.component.html',
  styleUrls: ['./aluno-list.component.css']
})
export class AlunoListComponent implements OnInit {
  alunos: Aluno[] = [];

  constructor(private alunoService: AlunoService) { }

  ngOnInit(): void {
    this.listarAlunos();
  }

  listarAlunos(): void {
    this.alunoService.listarAlunos()
      .subscribe(alunos => this.alunos = alunos);
  }

  deletarAluno(id: number | undefined): void {
    if (id !== undefined) {
      this.alunoService.deletarAluno(id)
        .subscribe(() => {
          this.alunos = this.alunos.filter(aluno => aluno.id !== id);
          alert('Aluno excluído com sucesso!');
        });
    }
  }
}

