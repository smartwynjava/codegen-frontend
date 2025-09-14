
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { GenericApiService } from 'projects/fast-code-core/src/public_api';
import { environment } from 'src/environments/environment';
import { IApplication } from './iapplication';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService extends GenericApiService<IApplication> { 
  constructor(private httpclient: HttpClient) { 
    super(httpclient, { apiUrl: environment.apiUrl }, "apps");
  }
  
  public revokeAccess(appId: number, userIds: number[]): Observable<any>{
    return this.httpclient.post(`${this.url}/${appId}/revokeAccess`, userIds).pipe(catchError(this.handleError));
  }

  public grantAccess(appId: number, userIds: number[]): Observable<any>{
    return this.httpclient.post(`${this.url}/${appId}/grantAccess`, userIds).pipe(catchError(this.handleError));
  }

  public deleteApp(id: any, data: any): Observable<null> {
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: data,
    };
    return this.httpclient
      .delete(this.url + '/' + id, options).pipe(map(res => null), catchError(this.handleError));
  }
  
}
