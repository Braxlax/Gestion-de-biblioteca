import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CursosService } from '../../../core/services/cursos';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Curso } from '../../../models/curso.model';

@Component({
  selector: 'app-cursos-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cursos-list.html',
  styleUrl: './cursos-list.css',
})
export class CursosList implements OnInit {

  cursos$!: Observable<Curso[]>;
  cursoForm: FormGroup;
  selectedCurso: Curso | null = null;
  successMessage = '';
  errorMessage = '';

  constructor(private cursosService: CursosService, private fb: FormBuilder) {
    this.cursoForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarCursos();
  }

  cargarCursos() {
    this.cursos$ = this.cursosService.getCursos();
  }

  guardarCurso() {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.cursoForm.invalid) {
      this.errorMessage = 'Por favor completa el nombre y la descripción.';
      return;
    }

    const cursoData = this.cursoForm.value as Omit<Curso, 'id'>;

    if (this.selectedCurso) {
      const cursoActualizado: Curso = { ...this.selectedCurso, ...cursoData };
      this.cursosService.updateCurso(cursoActualizado).subscribe({
        next: () => {
          this.successMessage = 'Curso actualizado correctamente.';
          this.cancelarEdicion();
          this.cargarCursos();
        },
        error: () => {
          this.errorMessage = 'Error al actualizar el curso. Revisa tu conexión.';
        }
      });
      return;
    }

    this.cursosService.addCurso(cursoData as Curso).subscribe({
      next: () => {
        this.successMessage = 'Curso agregado correctamente.';
        this.cursoForm.reset();
        this.cargarCursos();
      },
      error: () => {
        this.errorMessage = 'Error al guardar el curso. Revisa tu conexión.';
      }
    });
  }

  editarCurso(curso: Curso) {
    this.selectedCurso = curso;
    this.cursoForm.setValue({
      nombre: curso.nombre,
      descripcion: curso.descripcion
    });
    this.successMessage = '';
    this.errorMessage = '';
  }

  cancelarEdicion() {
    this.selectedCurso = null;
    this.cursoForm.reset();
    this.successMessage = '';
    this.errorMessage = '';
  }

  eliminarCurso(id: number) {
    if (!confirm('¿Estás seguro de eliminar este curso?')) {
      return;
    }

    this.cursosService.deleteCurso(id).subscribe({
      next: () => {
        this.successMessage = 'Curso eliminado correctamente.';
        if (this.selectedCurso?.id === id) {
          this.cancelarEdicion();
        }
        this.cargarCursos();
      },
      error: () => {
        this.errorMessage = 'Error al eliminar el curso. Intenta de nuevo.';
      }
    });
  }
}

