import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../../models/usuario.model';

@Injectable({
    providedIn: 'root'
})
export class UsuariosService {

    private apiUrl = 'http://localhost:3000/usuarios';

    constructor(private http: HttpClient) {}

  // GET (obtener usuarios)
    getUsuarios(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(this.apiUrl);
    }

  // POST (crear usuario)
    addUsuario(usuario: Usuario): Observable<Usuario> {
        return this.http.post<Usuario>(this.apiUrl, usuario);
    }

  // PUT (editar usuario)
    updateUsuario(usuario: Usuario): Observable<Usuario> {
        return this.http.put<Usuario>(`${this.apiUrl}/${usuario.id}`, usuario);
    }

  // DELETE (eliminar usuario)
    deleteUsuario(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}