import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationService } from './authentication.service';
import { AuthOidcConfig, environment } from 'src/environments/environment';
import { CookieService } from './cookie.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  constructor(private authService: AuthenticationService, private cookieService: CookieService) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // add authorization header with jwt token if available

    if (request.url.search(AuthOidcConfig.stsServer) == -1) {
      let token = this.authService.token;
      if (environment.authType == "oidc") {
        token = token ? ("Bearer " + token) : token;
      }

      let headers = {
        "X-XSRF-TOKEN": this.cookieService.get("XSRF-TOKEN"),
        Accept: 'application/json'
      }
      if (token) {
        headers["Authorization"] = token;
      }
      request = request.clone({
        withCredentials: true,
        setHeaders: headers
      });
    }
    return next.handle(request);
  }
}