import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin, map, Observable } from 'rxjs';
import { DashboardService } from '../../../core/services/dashboard';
import { UsuariosService } from '../../../core/services/usuarios';
import { CursosService } from '../../../core/services/cursos';
import { Dashboard as DashboardEntry } from '../../../models/dashboard.model';
import { Usuario } from '../../../models/usuario.model';
import { Curso } from '../../../models/curso.model';

interface DashboardView extends DashboardEntry {
  usuarioNombre: string;
  cursoNombre: string;
}

interface DashboardData {
  list: DashboardView[];
  summary: {
    total: number;
    completado: number;
    enProgreso: number;
    usuarios: number;
    cursos: number;
  };
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  dashboardData$!: Observable<DashboardData>;
  usuarios$!: Observable<Usuario[]>;
  cursos$!: Observable<Curso[]>;
  matriculaForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  constructor(
    private dashboardService: DashboardService,
    private usuariosService: UsuariosService,
    private cursosService: CursosService,
    private fb: FormBuilder
  ) {
    this.matriculaForm = this.fb.group({
      usuarioId: ['', Validators.required],
      cursoId: ['', Validators.required],
      fechaInscripcion: [new Date().toISOString().slice(0, 10), Validators.required],
      estado: ['En progreso', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarDashboards();
    this.usuarios$ = this.usuariosService.getUsuarios();
    this.cursos$ = this.cursosService.getCursos();
  }

  cargarDashboards() {
    this.dashboardData$ = forkJoin({
      dashboards: this.dashboardService.getDashboards(),
      usuarios: this.usuariosService.getUsuarios(),
      cursos: this.cursosService.getCursos(),
    }).pipe(
      map(({ dashboards, usuarios, cursos }) => {
        const usuarioPorId = new Map<number, string>(usuarios.map((u) => [Number(u.id), u.username]));
        const cursoPorId = new Map<number, string>(cursos.map((c) => [Number(c.id), c.nombre]));

        const list: DashboardView[] = dashboards.map((d) => ({
          ...d,
          usuarioNombre: usuarioPorId.get(d.usuarioId) ?? 'Usuario desconocido',
          cursoNombre: cursoPorId.get(d.cursoId) ?? 'Curso desconocido',
        }));

        return {
          list,
          summary: {
            total: list.length,
            completado: list.filter((item) => item.estado === 'Completado').length,
            enProgreso: list.filter((item) => item.estado === 'En progreso').length,
            usuarios: usuarios.length,
            cursos: cursos.length,
          }
        };
      })
    );
  }

  agregarMatricula() {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.matriculaForm.invalid) {
      this.errorMessage = 'Selecciona usuario y curso para matricular.';
      return;
    }

    const nuevaMatricula: Omit<DashboardEntry, 'id'> = {
      usuarioId: Number(this.matriculaForm.value.usuarioId),
      cursoId: Number(this.matriculaForm.value.cursoId),
      fechaInscripcion: this.matriculaForm.value.fechaInscripcion,
      estado: this.matriculaForm.value.estado
    };

    this.dashboardService.addDashboard(nuevaMatricula as DashboardEntry).subscribe({
      next: () => {
        this.successMessage = 'Matrícula creada correctamente.';
        this.matriculaForm.setValue({
          usuarioId: '',
          cursoId: '',
          fechaInscripcion: new Date().toISOString().slice(0, 10),
          estado: 'En progreso'
        });
        this.cargarDashboards();
      },
      error: () => {
        this.errorMessage = 'Error al crear la matrícula. Intenta de nuevo.';
      }
    });
  }

  eliminarMatricula(id: number) {
    if (!confirm('¿Estás seguro de eliminar esta matrícula?')) {
      return;
    }

    this.dashboardService.deleteDashboard(id).subscribe({
      next: () => {
        this.successMessage = 'Matrícula eliminada correctamente.';
        this.cargarDashboards();
      },
      error: () => {
        this.errorMessage = 'Error al eliminar la matrícula. Intenta de nuevo.';
      }
    });
  }
}
