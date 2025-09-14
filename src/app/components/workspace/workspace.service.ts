
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { IWorkspace } from './iworkspace';
import { GenericApiService } from 'projects/fast-code-core/src/public_api';
import { environment } from 'src/environments/environment';
import { catchError } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WorkspaceService extends GenericApiService<IWorkspace> {
  constructor(private httpclient: HttpClient) {
    super(httpclient, { apiUrl: environment.apiUrl }, "workspace");
  }

  public addUsers(workspaceId: number, userIds: number[]): Observable<any> {
    return this.httpclient.post(`${this.url}/${workspaceId}/users`, userIds).pipe(catchError(this.handleError));
  }


  public removeUsers(workspaceId: number, userIds: number[]): Observable<any> {
    const httpOptions = {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }), body: userIds
    };
    return this.httpclient.delete(`${this.url}/${workspaceId}/users`, httpOptions).pipe(catchError(this.handleError));
  }


}
