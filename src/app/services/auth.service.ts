import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly baseuRL: string = 'https://dttxsat3qa3satbtt64lcv7gpi0sggoq.lambda-url.us-east-1.on.aws';
  //private readonly baseuRL = 'http://localhost:8081'

  router = inject(Router)
  http = inject(HttpClient);

  validate(): Observable<any> {
    return this.http
      .post(`${this.baseuRL}/auth/validate`, {}, { withCredentials: true })
      .pipe(
        tap(() => console.log("Token Validado")),
        catchError(error => {
          this.logOut();
          return throwError(() => error);
        })
      );
  }

  refreshToken(): Observable<any> {
    return this.http
      .post(`${this.baseuRL}/auth/refresh`, {}, { withCredentials: true })
      .pipe(
        tap(() => console.log("Token refrescado")),
        catchError(error => {
          this.logOut();
          return throwError(() => error);
        })
      );
  }

  logOut(){
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    this.router.navigate(['/login']);
  }
  constructor() { }
}
