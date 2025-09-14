
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IUser } from './iuser';
import { GenericApiService, ServiceUtils } from 'projects/fast-code-core/src/public_api';
import { environment } from 'src/environments/environment';
import { map, catchError } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService extends GenericApiService<IUser> {
  constructor(private httpclient: HttpClient) {
    super(httpclient, { apiUrl: environment.apiUrl }, "user");
  }

  public create(item: IUser): Observable<IUser> {
    return this.httpclient
      .post<IUser>(`${this.url}/?clientUrl=${location.origin}`, item).pipe(catchError(this.handleError));
  }

  /**
   * Fetches list of users against some
   * parent entity which is associated to
   * that parent.
   * @param parentSuffix Url suffix of the parent entity.
   * @param parentId
   * @param searchText 
   * @param offset No. of items to be skipped.
   * @param limit Maximum no. of records.
   * @param sort Field and direction information for sorting.
   * @returns Observable of items list.
   */
  getUsers(parentSuffix: string, parentId: any, searchText, offset?: number, limit?: number, sort?: string): Observable<IUser[]> {

    let url = this.apiUrl + '/' + parentSuffix + '/' + parentId + '/' + this.suffix;
    let params: any = {
      'search': searchText ? searchText : "",
      'offset': offset ? offset : 0,
      'limit': limit ? limit : 10,
      'sort': sort ? sort : ''
    };
    return this.httpclient.get<IUser[]>(url, { params }).pipe(map((response: any) => {
      return response;
    }), catchError(this.handleError));
  }

  /**
   * Fetches list of user against some
   * parent entity which are not already associated
   * with that parent.
   * @param parentSuffix Url suffix of the parent entity.
   * @param parentId
   * @param searchText 
   * @param offset No. of items to be skipped.
   * @param limit Maximum no. of records.
   * @param sort Field and direction information for sorting.
   * @returns Observable of items list.
   */
  getAvailableUsers(parentSuffix: string, parentId: any, searchText?, offset?: number, limit?: number, sort?: string): Observable<IUser[]> {
    let params: any = {
      'search': searchText ? searchText : "",
      'offset': offset ? offset : 0,
      'limit': limit ? limit : 10,
      'sort': sort ? sort : ''
    };
    let url = this.apiUrl + '/' + parentSuffix + '/' + parentId + '/available' + this.suffix[0].toUpperCase() + this.suffix.slice(1);

    return this.httpclient.get<IUser[]>(url, { params }).pipe(map((response: any) => {
      return response;
    }), catchError(this.handleError));
  }
  
  /**
   * Call api to update user profile.
   * @param item
   * @returns Observable of updated entity object.
   */
  public updateProfile(user: IUser): Observable<IUser> {
    // console.log(user)
    // return of(user);
    return this.httpclient
      .put<IUser>(this.url + '/updateProfile', user).pipe(catchError(this.handleError));
  }

  getProfile(){
    // return of({
    //   emailAddress: "admin",
		// 	firstName: "admin",
		// 	lastName: "admin",
		// 	phoneNumber: "123",
		// 	userName: "admin",
		// 	githubUsername: "gh",
		// 	gitlabUsername: "gl",
    // })
    return this.httpclient.get<IUser>(this.url + '/getProfile').pipe(map((response: any) => {
      return response;
    }), catchError(this.handleError))
  }
}
