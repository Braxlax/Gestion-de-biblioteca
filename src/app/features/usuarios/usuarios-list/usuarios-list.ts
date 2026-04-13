import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsuariosService } from '../../../core/services/usuarios';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Usuario } from '../../../models/usuario.model';

@Component({
  selector: 'app-usuarios-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuarios-list.html',
  styleUrl: './usuarios-list.css'
})
export class UsuariosList implements OnInit {

  usuarios$!: Observable<Usuario[]>;
  usuarioForm: FormGroup;
  selectedUsuario: Usuario | null = null;
  successMessage = '';
  errorMessage = '';

  constructor(private usuariosService: UsuariosService, private fb: FormBuilder) {
    this.usuarioForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(3)]],
      rol: ['profesor', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarios$ = this.usuariosService.getUsuarios();
  }

  guardarUsuario() {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.usuarioForm.invalid) {
      this.errorMessage = 'Por favor completa todos los campos.';
      return;
    }

    const usuarioData = this.usuarioForm.value as Omit<Usuario, 'id'>;

    if (this.selectedUsuario) {
      const usuarioActualizado: Usuario = { ...this.selectedUsuario, ...usuarioData };
      this.usuariosService.updateUsuario(usuarioActualizado).subscribe({
        next: () => {
          this.successMessage = 'Usuario actualizado correctamente.';
          this.cancelarEdicion();
          this.cargarUsuarios();
        },
        error: () => {
          this.errorMessage = 'Error al actualizar el usuario. Revisa tu conexión.';
        }
      });
      return;
    }

    this.usuariosService.addUsuario(usuarioData as Usuario).subscribe({
      next: () => {
        this.successMessage = 'Usuario agregado correctamente.';
        this.usuarioForm.reset({ rol: 'profesor' });
        this.cargarUsuarios();
      },
      error: () => {
        this.errorMessage = 'Error al guardar el usuario. Revisa tu conexión.';
      }
    });
  }

  editarUsuario(usuario: Usuario) {
    this.selectedUsuario = usuario;
    this.usuarioForm.setValue({
      username: usuario.username,
      password: usuario.password,
      rol: usuario.rol
    });
    this.successMessage = '';
    this.errorMessage = '';
  }

  cancelarEdicion() {
    this.selectedUsuario = null;
    this.usuarioForm.reset({ rol: 'profesor' });
    this.successMessage = '';
    this.errorMessage = '';
  }

  eliminarUsuario(id: number) {
    if (!confirm('¿Estás seguro de eliminar este usuario?')) {
      return;
    }

    this.usuariosService.deleteUsuario(id).subscribe({
      next: () => {
        this.successMessage = 'Usuario eliminado correctamente.';
        if (this.selectedUsuario?.id === id) {
          this.cancelarEdicion();
        }
        this.cargarUsuarios();
      },
      error: () => {
        this.errorMessage = 'Error al eliminar el usuario. Intenta de nuevo.';
      }
    });
  }
}