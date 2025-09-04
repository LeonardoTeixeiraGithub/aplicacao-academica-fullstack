import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CursoService } from '../services/curso.service';
import { Curso } from '../curso/curso.model';

@Component({
  selector: 'app-curso-form',
  templateUrl: './curso-form.component.html',
  styleUrls: ['./curso-form.component.css']
})
export class CursoFormComponent implements OnInit {

  cursoForm: FormGroup;
  isEditMode = false;
  cursoId: number | null = null;
  loading = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private cursoService: CursoService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.cursoForm = this.fb.group({
      nomeCurso: ['', [Validators.required, Validators.maxLength(100)]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.cursoId = +params['id'];
        this.carregarCurso();
      }
    });
  }

  carregarCurso(): void {
    if (this.cursoId) {
      this.loading = true;
      this.cursoService.buscarPorId(this.cursoId).subscribe({
        next: (curso) => {
          this.cursoForm.patchValue(curso);
          this.loading = false;
        },
        error: (error) => {
          console.error('Erro ao carregar curso:', error);
          this.loading = false;
          alert('Erro ao carregar curso');
          this.voltar();
        }
      });
    }
  }

  onSubmit(): void {
    if (this.cursoForm.valid) {
      this.submitting = true;
      const curso: Curso = this.cursoForm.value;

      const operation = this.isEditMode 
        ? this.cursoService.alterar(this.cursoId!, curso)
        : this.cursoService.inserir(curso);

      operation.subscribe({
        next: () => {
          this.submitting = false;
          alert(this.isEditMode ? 'Curso atualizado com sucesso!' : 'Curso criado com sucesso!');
          this.voltar();
        },
        error: (error) => {
          console.error('Erro ao salvar curso:', error);
          this.submitting = false;
          alert('Erro ao salvar curso');
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  voltar(): void {
    this.router.navigate(['/cursos']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.cursoForm.controls).forEach(key => {
      const control = this.cursoForm.get(key);
      control?.markAsTouched();
    });
  }

  get nomeCurso() {
    return this.cursoForm.get('nomeCurso');
  }
}

