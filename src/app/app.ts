import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container">
        <a class="navbar-brand fw-bold" routerLink="/">Sistema Cursos</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"
          aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a *ngIf="authService.isAuthenticated()" class="nav-link" routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
            </li>
            <li class="nav-item">
              <a *ngIf="authService.getRole() === 'profesor'" class="nav-link" routerLink="/usuarios" routerLinkActive="active">Usuarios</a>
            </li>
            <li class="nav-item">
              <a *ngIf="authService.getRole() === 'profesor'" class="nav-link" routerLink="/cursos" routerLinkActive="active">Cursos</a>
            </li>
          </ul>

          <div class="d-flex align-items-center gap-3">
            <span *ngIf="authService.isAuthenticated()" class="text-white small">
              {{ authService.getUser()?.username || 'Invitado' }} • <strong class="text-capitalize">{{ authService.getRole() || 'rol' }}</strong>
            </span>
            <button *ngIf="authService.isAuthenticated()" type="button" class="btn btn-outline-light btn-sm" (click)="logout()">Cerrar sesión</button>
          </div>
        </div>
      </div>
    </nav>
    <main class="container mt-4">
      <router-outlet></router-outlet>
    </main>
  `,
  styleUrls: ['./app.css']
})
export class App {
  constructor(public authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}