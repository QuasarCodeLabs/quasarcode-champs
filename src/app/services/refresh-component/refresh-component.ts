import {ChangeDetectionStrategy, Component, inject, OnInit, PLATFORM_ID, Signal, signal} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {LoginService} from '@app/services';
import {HttpErrorResponse, HttpResponse} from '@angular/common/http';
import {MatProgressBar} from '@angular/material/progress-bar';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-refresh-component',
  imports: [
    MatProgressBar
  ],
  templateUrl: './refresh-component.html',
  styleUrl: './refresh-component.scss',
})
export class RefreshComponent implements OnInit {
  private readonly snackBar = inject(MatSnackBar); // Inyección con inject()

  private cleanedToken: string | undefined;
  private readonly timeToast: number = 4000;
  private readonly _timeout = 5000;


  constructor(private readonly route: ActivatedRoute,
              private readonly authService: LoginService,
              private readonly router: Router) {
  }


  ngOnInit() {
    const tokenFromUrl = this.route.snapshot.queryParamMap.get('token');
    if (tokenFromUrl) {
      this.cleanedToken = this.cleanToken(tokenFromUrl);
      if (this.isValidJWT(this.cleanedToken)) {
        this.authService.verifyEmail(this.cleanedToken).subscribe({
          next: (res: HttpResponse<any>) => {
            this.snackBar.open(res.body, 'Cerrar', { duration: this.timeToast, horizontalPosition: 'center', verticalPosition: 'top' });
            this.navigateToLogin();
          },
          error: (err: HttpErrorResponse) => {
            this.snackBar.open(err.error, 'Cerrar', { duration: this.timeToast, horizontalPosition: 'center', verticalPosition: 'top' });
            this.navigateToLogin();
          }
        });
      } else {
        this.handleInvalidToken();
      }
    } else {
      this.handleNoToken();
    }
  }

  private cleanToken(token: string): string {
    return token.replace(/^%22|%22$/g, '').replace(/^"|"$/g, '').trim();
  }

  protected navigateToLogin() {
    setTimeout(() => this.router.navigate(['/login']), this._timeout);
  }

  private handleInvalidToken() {
    this.snackBar.open('El token no es válido.', 'Cerrar', { duration: this.timeToast, horizontalPosition: 'center', verticalPosition: 'top' });
    this.navigateToLogin();
  }

  private handleNoToken() {
    this.snackBar.open('No token provided.', 'Cerrar', { duration: this.timeToast, horizontalPosition: 'center', verticalPosition: 'top' });
    this.navigateToLogin();
  }


  // Función para validar el formato del JWT
  isValidJWT(token: string): boolean {
    const jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/;
    return jwtRegex.test(token);
  }

}
