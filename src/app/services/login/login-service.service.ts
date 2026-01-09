import {Inject, inject, Injectable, PLATFORM_ID, signal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {MessageResponse, User} from '@app/models';
import {ActivatedRoute} from '@angular/router';
import {isPlatformBrowser} from '@angular/common';
import {MatSnackBar} from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private readonly apiUrl: string = 'https://dttxsat3qa3satbtt64lcv7gpi0sggoq.lambda-url.us-east-1.on.aws';
  //private readonly apiUrl: string = 'http://localhost:8081'
  private readonly http = inject(HttpClient);
  private readonly route = inject(ActivatedRoute);
  private readonly userLang;
  private readonly lang = navigator.language || 'en'
  private readonly timeToast: number = 5000
  private readonly snackBar = inject(MatSnackBar);
  isLoadingSignal = signal<boolean | null>(null);


  constructor(@Inject(PLATFORM_ID) private readonly platformId: Object, private readonly router: Router) {
    if (isPlatformBrowser(this.platformId)) {
      this.userLang = navigator.language || 'en';
    } else {
      // Puedes definir un valor por defecto o utilizar otra lógica para el lado del servidor
      this.userLang = 'en';
    }
  }

  submitProspect(name: string, email: string, password: string, password2: string): void {
    if (password === password2) {
      const user = this.userObject(name, email, password);
      this.prospectUser(user).subscribe({
        next: (res: HttpResponse<any>) => {
          this.isLoadingSignal.set(true); // Estado de carga
          this.snackBar.open(res.body, 'Cerrar', {duration: this.timeToast, horizontalPosition: 'center',
            verticalPosition: 'top'});
        },
        error: (err: HttpErrorResponse) => {
          const details: string = err.error ?? '';
            this.snackBar.open(err.error ||'Something went wrong, please try again.', 'Cerrar', {duration: this.timeToast, horizontalPosition: 'center',
              verticalPosition: 'top'});
        },
        complete: () => {
          this.isLoadingSignal.set(false); // Estado de carga
        }
      });
    } else {
      console.error('Las contraseñas no coinciden');
      this.snackBar.open('Las contraseñas no coinciden', 'Cerrar', {duration: this.timeToast, horizontalPosition: 'center',
        verticalPosition: 'top'});

    }
  }


  signIn(name: string, email: string, password: string): void {
    const user = this.userObject(name, email, password);
    this.singIn(user).subscribe({
        next: (res: HttpResponse<any>) => {
          this.isLoadingSignal.set(true); // Estado de carga
          this.snackBar.open(res.body, 'Cerrar', {duration: this.timeToast, horizontalPosition: 'center',
            verticalPosition: 'top'});
          if(res.status === 200){
            console.log(document.cookie);
            this.router.navigate(['/game'])
          }
        },
        error: (err: HttpErrorResponse) => {
            console.error(err.error);
            this.snackBar.open(err.error ?? 'An unknown error occurred', 'Cerrar', {duration: this.timeToast, horizontalPosition: 'center',
              verticalPosition: 'top'});
        },
        complete: () => {
          this.isLoadingSignal.set(false); // Estado de carga
        }
      });
  }


  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl)
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/user`, user)
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  verifyEmail(token: string): Observable<HttpResponse<MessageResponse>> {
    console.log(this.lang);
    let headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<MessageResponse>(
      `${this.apiUrl}/auth/verify-email?token=${token}`,
      {}, // Enviar un body vacío, porque el backend solo necesita el token en la URL
      {
        headers,
        responseType: 'text' as 'json',
        observe: 'response' ,
        withCredentials: true,
      })

  }

  singIn(user: User): Observable<HttpResponse<MessageResponse>> {
    console.log(this.lang);
    return this.http.post<MessageResponse>(
      `${this.apiUrl}/auth/sing_in?lang=${this.lang}`,
      user,
      {
        responseType: 'text' as 'json', observe: 'response', withCredentials: true
      })
  }


  prospectUser(user: User): Observable<HttpResponse<MessageResponse>> {
    console.log(this.lang);
    return this.http.post<MessageResponse>(
      `${this.apiUrl}/auth/prospect?lang=${this.lang}`,
      user,
      {
        responseType: 'text' as 'json', observe: 'response', withCredentials: true
      })
  }

  private readonly userObject = (name: string, email: string, password: string) => {
    const user: User = {
      username: name,
      email: email,
      password: password,
      apps: [
        { id: 1 }
      ]
    };
    return user;
  }


}
