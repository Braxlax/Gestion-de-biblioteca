import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Dashboard } from '../../models/dashboard.model';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    private apiUrl = 'http://localhost:3000/dashboard';

    constructor(private http: HttpClient) {}

    // GET (obtener dashboards)
    getDashboards(): Observable<Dashboard[]> {
        return this.http.get<Dashboard[]>(this.apiUrl);
    }

    // POST (crear dashboard)
    addDashboard(dashboard: Dashboard): Observable<Dashboard> {
        return this.http.post<Dashboard>(this.apiUrl, dashboard);
    }

    // PUT (editar dashboard)
    updateDashboard(dashboard: Dashboard): Observable<Dashboard> {
        return this.http.put<Dashboard>(`${this.apiUrl}/${dashboard.id}`, dashboard);
    }

    // DELETE (eliminar dashboard)
    deleteDashboard(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
