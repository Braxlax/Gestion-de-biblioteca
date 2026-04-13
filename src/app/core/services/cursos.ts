import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Curso } from '../../models/curso.model';

@Injectable({
    providedIn: 'root'
})
export class CursosService {

    private apiUrl = 'http://localhost:3000/cursos';

    constructor(private http: HttpClient) {}

  // GET (obtener cursos)
    getCursos(): Observable<Curso[]> {
        return this.http.get<Curso[]>(this.apiUrl);
    }

  // POST (crear curso)
    addCurso(curso: Curso): Observable<Curso> {
        return this.http.post<Curso>(this.apiUrl, curso);
    }

  // PUT (editar curso)
    updateCurso(curso: Curso): Observable<Curso> {
        return this.http.put<Curso>(`${this.apiUrl}/${curso.id}`, curso);
    }

  // DELETE (eliminar curso)
    deleteCurso(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
