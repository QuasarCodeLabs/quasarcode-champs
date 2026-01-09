import {inject, Injectable} from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import {catchError, map, Observable, of} from 'rxjs';
import { AuthService } from '@app/services/auth.service'; // Asegúrate de tener el servicio de autenticación adecuado

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    return this.authService.validate().pipe(
      map(() => true), // Si el refresh es exitoso, permitir acceso
      catchError(() => {
        this.router.navigate(['/login']); // Si falla, redirigir al login
        return of(false);
      })
    );
  }
}

