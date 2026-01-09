import {RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {DetailComponent} from '@app/components/detail/detail.component';
import {RefreshComponent,} from '@app/services/refresh-component/refresh-component';
import {LoginComponent} from '@app/components/login/login.component';
import {GameComponent} from '@app/components/game/game.component';
import {AuthGuard} from '@app/guards/auth.guard';


export const routes: Routes = [
  {path:'', component: LoginComponent, title: 'Home'},
  {path:'details/:id', component: DetailComponent, title: 'Home Details'},
  {path: 'auth/refresh', component: RefreshComponent}, //canActivate: [AuthGuard] },  // Protegida
  {path: 'login', component: LoginComponent, title: 'Login'},
  {path: 'game', component: GameComponent, title: 'Game', canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
