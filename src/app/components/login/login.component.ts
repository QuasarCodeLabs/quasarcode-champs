import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {LoginService} from '@app/services';

// Importar módulos de Angular Material
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatCardModule} from '@angular/material/card';
import {MatSlideToggle} from '@angular/material/slide-toggle';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatSlideToggle,

  ],
  templateUrl: 'login.component.html',
  styleUrl: './login.component.scss',

  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {

  protected loginService = inject(LoginService);
  toggleValue: boolean = false;

  constructor() {
  }

  onSingUpSubmit() {
    if(!this.toggleValue)
    this.loginService.submitProspect(
      this.formSingUp.value.name ?? '', //operador de qualicencia nula
      this.formSingUp.value.email ?? '',
      this.formSingUp.value.password ?? '',
      this.formSingUp.value.password2 ?? '',
    )
    else{
      this.loginService.signIn(
        this.formSingUp.value.name ?? '', //operador de qualicencia nula
        this.formSingUp.value.email ?? '',
        this.formSingUp.value.password ?? '',
      )
    }

  }

  formSingUp = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
    password2: new FormControl(''),
  });

  onToggleChange(event: any) {
    this.toggleValue = event.checked;
    this.formSingUp.reset();
  }

  protected readonly LoginService = LoginService;
}
