import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { throwError, Subject, Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment, AuthOidcConfig } from 'src/environments/environment';
import { JwtHelperService } from "@auth0/angular-jwt";
import { ITokenDetail } from './itoken-detail';
import { AuthorizationState, AuthorizationResult, OidcSecurityService, OidcConfigService, ConfigResult } from 'angular-auth-oidc-client';
import { GitConfigurationService } from './git/git-configuration.service';
import { Router } from '@angular/router';

const API_URL = environment.apiUrl;
const helper = new JwtHelperService();


@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  
  authChange: Subject<string> = new Subject<string>();

  private decodedToken: ITokenDetail;
  permissionsChange: Subject<string> = new Subject<string>();
  private apiUrl = API_URL;
  private _reqOptionsArgs = {
    withCredentials: true,
    headers: new HttpHeaders().set('Content-Type', 'application/json').append('Access-Control-Allow-Origin', '*')
  };

  public authUrl = environment.authUrl;
  public authType = environment.authType;

  constructor(
    private http: HttpClient,
    public oidcSecurityService: OidcSecurityService,
    public oidcConfigService: OidcConfigService,
    public gitConfigurationService: GitConfigurationService,
    private router: Router
  ) {
  }

  configure() {
    this.oidcConfigService.onConfigurationLoaded.subscribe((configResult: ConfigResult) => {
      this.oidcSecurityService.setupModule(AuthOidcConfig, configResult.authWellknownEndpoints);
    });

    this.oidcSecurityService.onAuthorizationResult.subscribe((authorizationResult: AuthorizationResult) => {
      console.log("authorized");
      if (authorizationResult.authorizationState = AuthorizationState.authorized) {
        this.setLoggedInUserPermissions();
      }
    })
  }

  login(user: any): Observable<any> {
    if (this.authType == "oidc") {
      console.log("AuthLogin start ...");
      this.oidcSecurityService.authorize();
    }
    else {
      return this.http.post<any>(this.apiUrl + '/login', user, this._reqOptionsArgs).pipe(map(res => {
        if (res.status !== 'EmailNotConfirmed') {
          let retval = res;
          // localStorage.setItem("salt", retval.salt);
          localStorage.setItem("token", retval.token);
          this.decodedToken = null;
          this.decodeToken();
          this.permissionsChange.next();
          this.gitConfigurationService.setupGitConfiguration();
          this.authChange.next();
          return retval;
        } else {
          return res;
        }
      }));
    }
  }

  logout() {
    if (this.authType == "oidc") {
      localStorage.removeItem('permissions');
      this.oidcSecurityService.logoff();
    }
    else {
      this.http.post<any>(this.apiUrl + '/auth/logout', null, this._reqOptionsArgs).subscribe(result => {
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      }, err => {
        localStorage.removeItem('token');
        console.log(err);
      })
      // this.cookieService.delete('Authorization');
    }
  }

  forgotPassword(email: string) {
    return this.http.post<any>(`${this.apiUrl}/password/forgot?email=${email}&clientUrl=${location.origin}`, null).pipe(catchError(this.handleError));
  }

  resetPassword(data) {
    return this.http.post<any>(this.apiUrl + '/password/reset', data, this._reqOptionsArgs).pipe(catchError(this.handleError));
  }

  updatePassword(data) {
    return this.http.post<any>(this.apiUrl + '/password/update', data, this._reqOptionsArgs).pipe(catchError(this.handleError));
  }

  getLoggedinUserId(): number {
    return this.decodedToken.id;
  }

  get token(): string {
    if (this.authType == "oidc")
      return this.oidcSecurityService.getToken();
    return !localStorage.getItem("token") ? null : localStorage.getItem("token");
    // return this.cookieService.get("Authorization");
  }

  decodeToken(): ITokenDetail {
    if (this.authType == "oidc") {
      if (this.decodedToken) {
        this.decodedToken.scopes = JSON.parse(localStorage.getItem("permissions")) || [];
        return this.decodedToken;
      }
      else {
        if (this.token) {
          let decodedToken: ITokenDetail = helper.decodeToken(this.token) as ITokenDetail;
          decodedToken.scopes = JSON.parse(localStorage.getItem("permissions")) || [];
          this.decodedToken = decodedToken;
          return this.decodedToken;
        }
        else
          return null;
      }
    }
    if (this.decodedToken) {
      return this.decodedToken;
    }
    else {
      if (this.token) {
        let decodedToken: ITokenDetail = helper.decodeToken(this.token) as ITokenDetail;
        this.decodedToken = decodedToken;
        return this.decodedToken;
      }
      else {
        return null;
      }
    }
  }

  setLoggedInUserPermissions() {
    if (this.token) {
      this.http.get<any>(this.authUrl + '/auth/myPermissions').subscribe((permissions: string[]) => {
        localStorage.setItem('permissions', JSON.stringify(permissions));
        this.permissionsChange.next();
      }, this.handleError);
    }
  }

  getTokenExpirationDate(): Date {
    const decoded = helper.decodeToken(this.token);

    if (decoded.exp === undefined) {
      return null;
    }

    const date = new Date(0);
    date.setUTCSeconds(decoded.exp);
    return date;
  }

  isTokenExpired(token?: string): boolean {
    if (!token) {
      token = this.token;
      return true;
    }

    const date = this.getTokenExpirationDate();
    if (date === undefined) {
      return false;
    }
    return !(date.valueOf() > new Date().valueOf());
  }

  private handleError(err: HttpErrorResponse) {

    let errorMessage = '';
    if (err.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      errorMessage = `An error occurred: ${err.error.message}`;
    } else {
      errorMessage = `Server returned code: ${err.status}, error message is: ${err.message}`;
    }
    console.error(errorMessage);
    return throwError(err.message);
  }

}