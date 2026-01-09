import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { catchError, switchMap, throwError, BehaviorSubject, filter, take } from 'rxjs';
import { AuthService } from '@app/services/auth.service';

const isRefreshing = new BehaviorSubject<boolean>(false); // Indica si ya estamos refrescando el token

export const interceptorAuth: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);
  const authService = inject(AuthService);

  if (isPlatformServer(platformId)) return next(req);
  console.log('Platform is browser');

  // Evitar interceptar la solicitud de refresh para no generar un ciclo infinito
  if (req.url.includes('/auth/refresh')) {
    return next(req);
  }

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 || err.status === 403) {
        if (!isRefreshing.value) {
          isRefreshing.next(true);
          return authService.refreshToken().pipe(
            switchMap(() => {
              console.log("Token refrescado, reintentando solicitud...");
              isRefreshing.next(false); // Resetear estado después de refrescar
              return next(req);
            }),
            catchError(error => {
              isRefreshing.next(false);
              return throwError(() => error);
            })
          );
        } else {
          // Si ya se está refrescando, esperamos a que termine
          return isRefreshing.pipe(
            filter(value => !value),
            take(1),
            switchMap(() => next(req))
          );
        }
      }
      return throwError(() => err);
    })
  );
};
