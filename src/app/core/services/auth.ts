import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import { UsuariosService } from './usuarios';
import { Usuario } from '../../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private usuariosService: UsuariosService,
    private router: Router
  ) {}

  login(username: string, password: string): Observable<boolean> {
    return this.usuariosService.getUsuarios().pipe(
      map((usuarios) => {
        const user = usuarios.find(
          u => u.username === username && u.password === password
        );

        if (user) {
          const token = this.generateToken(user);
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify({ username: user.username, role: user.rol }));
          return true;
        }

        return false;
      })
    );
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getRole(): string | null {
    const user = this.getUser();
    return user?.role ?? null;
  }

  getUser(): { username: string; role: string } | null {
    const userJson = localStorage.getItem('user');
    if (!userJson) {
      return null;
    }
    try {
      return JSON.parse(userJson);
    } catch {
      return null;
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  private generateToken(user: Usuario): string {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
      username: user.username,
      role: user.rol,
      exp: Date.now() + 3600000
    }));
    const signature = btoa('simulated-signature');
    return `${header}.${payload}.${signature}`;
  }
}