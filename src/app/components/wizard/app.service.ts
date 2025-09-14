
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { GenericApiService, ServiceUtils } from 'projects/fast-code-core/src/public_api';
import { environment } from 'src/environments/environment';
import { map, catchError } from 'rxjs/operators';
import { Observable, of, throwError } from 'rxjs';

@Injectable({
	providedIn: 'root'
})
export class AppService {
	apiUrl: string;

	constructor(private httpclient: HttpClient) {
		this.apiUrl = environment.apiUrl + "/apps";
	}


	checkDbValidity(generationInfo: any): Observable<any> {
		let url = `${this.apiUrl}/checkDbValidity`;
		return this.httpclient.post<any>(url, generationInfo).pipe(map((response: any) => {
			return response;
		}), catchError(this.handleError));
  }

	checkDestination(destinationPath: string): Observable<any> {
		let url = `${this.apiUrl}/checkDestination/?destinationPath=${destinationPath}`;
		return this.httpclient.get<any>(url).pipe(map((response: any) => {
			return response;
		}), catchError(this.handleError));
  }

  // checkGitCommit() {
  checkGitCommit(destPath: string): Observable<any> {
    console.log("service");
    let url = `${this.apiUrl}/conflicts?destPath=${destPath}`;
		return this.httpclient.get<any>(url).pipe(map((response: any) => {
			return response;
		}), catchError(this.handleError));
  }

	/**
   * Handles Api error events.
   * @param err
   */
  protected handleError(err) {

    if (err.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      let errorMessage = 'An error occurred: ' + err.error.message;
      console.error(errorMessage);
      return throwError(errorMessage);
    } else {
      console.error(err);
      return throwError(err);
    }
  }

}
