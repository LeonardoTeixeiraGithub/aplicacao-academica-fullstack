import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CursoService } from '../services/curso.service';
import { Curso } from '../curso/curso.model';

@Component({
  selector: 'app-curso-list',
  templateUrl: './curso-list.component.html',
  styleUrls: ['./curso-list.component.css']
})
export class CursoListComponent implements OnInit {

  cursos: Curso[] = [];
  loading = false;

  constructor(
    private cursoService: CursoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.carregarCursos();
  }

  carregarCursos(): void {
    this.loading = true;
    this.cursoService.listarTodos().subscribe({
      next: (cursos) => {
        this.cursos = cursos;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar cursos:', error);
        this.loading = false;
      }
    });
  }

  novoCurso(): void {
    this.router.navigate(['/cursos/novo']);
  }

  editarCurso(id: number): void {
    this.router.navigate(['/cursos/editar', id]);
  }

  excluirCurso(id: number): void {
    if (confirm('Tem certeza que deseja excluir este curso?')) {
      this.cursoService.excluir(id).subscribe({
        next: () => {
          this.carregarCursos();
        },
        error: (error) => {
          console.error('Erro ao excluir curso:', error);
          alert('Erro ao excluir curso');
        }
      });
    }
  }
}

