import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { EMPTY } from 'rxjs';
import { AuthenticationService } from './authentication.service';
import { environment } from 'src/environments/environment';

@Injectable()
export class JwtErrorInterceptor implements HttpInterceptor {
    constructor(private authenticationService: AuthenticationService) {}

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(request).pipe(catchError(err => {
            if (err.status === 401 && !err.url.endsWith('/login') && !err.url.endsWith('/logout')) {
                // auto logout if 401 response returned from api
                this.authenticationService.logout();
                if(environment.authType === 'oidc') {
                    location.reload();
                }
                return EMPTY;
            }

            const error = err.error || err.statusText;
            return throwError(error);
        }));
    }
}
