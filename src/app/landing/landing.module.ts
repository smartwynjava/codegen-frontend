import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { LandingRoutingModule } from './landing-routing.module';
import { HeaderComponent } from './header/header.component';
import { LoginComponent } from './login/login.component';
import { EndPoints } from '../provider/endPoints';
import { MaterialModule } from '../angularMaterial/material.module';
import { OidcCallbackComponent } from './oidc-callback/oidc-callback.component';
import { RegisterComponent } from './register/register.component';
import { RegisterCompleteComponent } from './register/register-complete/register-complete.component';
import { ConfirmEmailComponent } from './confirm-email/confirm-email.component';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { FastCodeCoreModule } from 'projects/fast-code-core/src/public_api';
import { environment } from 'src/environments/environment';

export function HttpLoaderFactory(httpClient: HttpClient) {
  return new TranslateHttpLoader(httpClient);
}

@NgModule({
  declarations: [
    HeaderComponent,
    LoginComponent,
    OidcCallbackComponent,
    RegisterComponent,
    RegisterCompleteComponent,
    ConfirmEmailComponent
  ],
  imports: [
    CommonModule,
    LandingRoutingModule,
    ReactiveFormsModule,
    MaterialModule,
    TranslateModule.forChild({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
      isolate: false,
    }),
    FastCodeCoreModule.forRoot({
      apiUrl: environment.apiUrl
    }),
  ],
  providers: [
    EndPoints
  ]
})
export class LandingModule { }
