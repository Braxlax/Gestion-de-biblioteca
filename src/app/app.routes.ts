import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },


    {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
    },


    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard/dashboard').then(m => m.Dashboard),
        canActivate: [AuthGuard]
    },
    {
        path: 'usuarios',
        loadComponent: () => import('./features/usuarios/usuarios-list/usuarios-list').then(m => m.UsuariosList),
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['profesor'] }
    },
    {
        path: 'cursos',
        loadComponent: () => import('./features/cursos/cursos-list/cursos-list').then(m => m.CursosList),
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['profesor'] }
    },


    { path: '**', redirectTo: 'login' }
];