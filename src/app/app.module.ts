import { BrowserModule } from '@angular/platform-browser';
import { NgModule, APP_INITIALIZER } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { GitConfigurationService } from './core/git/git-configuration.service';
import { JwtInterceptor } from './core/jwt-interceptor';
import { JwtErrorInterceptor } from './core/jwt-error-interceptor';
import { MaterialModule } from "./angularMaterial/material.module";
import { AuthGuard } from './guard/auth.guard';
import { NavbarComponent } from './navbar/navbar.component';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { FastCodeCoreModule, PickerComponent } from 'projects/fast-code-core/src/public_api';
import { environment } from 'src/environments/environment';
import { AuthModule, OidcConfigService, OidcSecurityService } from 'angular-auth-oidc-client';
import { AuthenticationService } from './core/authentication.service';

export function loadConfig(oidcConfigService: OidcConfigService) {
  console.log('APP_INITIALIZER STARTING');
  return () => oidcConfigService.load_using_custom_stsServer(environment.wellKnownUrlsOidc);
}

export function HttpLoaderFactory(httpClient: HttpClient) {
  return new TranslateHttpLoader(httpClient);
}

export function setupGitConfiguration(gitConfigurationService: GitConfigurationService) {
  return () => gitConfigurationService.setupGitConfiguration();
}

@NgModule({
  declarations: [
    AppComponent,
    PageNotFoundComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CommonModule,
    HttpClientModule,
    MaterialModule,
    AppRoutingModule,
    MatSnackBarModule,
    FastCodeCoreModule.forRoot({
      apiUrl: environment.apiUrl
    }),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    AuthModule.forRoot()
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: setupGitConfiguration,
      deps: [GitConfigurationService],
      multi: true
    },
		{ provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: JwtErrorInterceptor, multi: true },
    AuthGuard,
    OidcSecurityService,
		OidcConfigService,
		{
			provide: APP_INITIALIZER,
			useFactory: loadConfig,
			deps: [OidcConfigService],
			multi: true
		},
  ],
  entryComponents:[PickerComponent],
  bootstrap: [AppComponent]
})
export class AppModule { 
  constructor(private authenticationService: AuthenticationService){
    if(environment.authType == "oidc"){
      this.authenticationService.configure();
    }
	}
}
