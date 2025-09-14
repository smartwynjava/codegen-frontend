import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ConfirmEmailComponent } from './confirm-email/confirm-email.component';
import { RegisterCompleteComponent } from './register/register-complete/register-complete.component';

import { OidcCallbackComponent } from './oidc-callback/oidc-callback.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'callback', component: OidcCallbackComponent },
  { path: 'register', component: RegisterComponent},
  { path: 'register-complete', component: RegisterCompleteComponent},
  { path: 'verify-email', component: ConfirmEmailComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LandingRoutingModule { }
