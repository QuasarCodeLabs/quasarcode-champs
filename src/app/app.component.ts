import {ChangeDetectionStrategy, Component} from '@angular/core';
import {Router, RouterModule, RouterOutlet} from '@angular/router';
import {FooterComponent} from '@app/components/footer/footer.component';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterModule,
    FooterComponent,
    NgIf,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  title = 'quasarcodeChamps';

  constructor(private router: Router) {}

  shouldHideLayout(): boolean {
    const hiddenRoutes = ['/game','/auth/refresh']; // Rutas donde NO se debe mostrar el layout
    const currentRoute = this.router.url.split('?')[0];
    return hiddenRoutes.includes(currentRoute );
  }

}
