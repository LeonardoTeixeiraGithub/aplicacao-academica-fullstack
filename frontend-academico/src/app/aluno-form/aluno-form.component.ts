import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlunoService } from '../services/aluno.service';
import { Aluno } from '../aluno/aluno.model';

@Component({
  selector: 'app-aluno-form',
  templateUrl: './aluno-form.component.html',
  styleUrls: ['./aluno-form.component.css']
})
export class AlunoFormComponent implements OnInit {
  aluno: Aluno = { nome: '', sexo: '', dt_nasc: '' };
  isEditMode: boolean = false;

  constructor(
    private alunoService: AlunoService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.alunoService.getAlunoById(Number(id))
        .subscribe(aluno => this.aluno = aluno);
    }
  }

  salvarAluno(): void {
    if (this.isEditMode) {
      this.alunoService.atualizarAluno(this.aluno.id!, this.aluno)
        .subscribe(() => {
          alert('Aluno atualizado com sucesso!');
          this.router.navigate(['/alunos']);
        });
    } else {
      this.alunoService.criarAluno(this.aluno)
        .subscribe(() => {
          alert('Aluno criado com sucesso!');
          this.router.navigate(['/alunos']);
        });
    }
  }

  cancelar(): void {
    this.router.navigate(['/alunos']);
  }
}

