import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { MatSnackBar } from "@angular/material/snack-bar";

declare var $: any;

@Injectable({
  providedIn: "root"
})
export class ServiceService {
  router = new BehaviorSubject("");
  currentRouter = this.router.asObservable();
  selectedField = new BehaviorSubject({ field: { properties: [] } });
  currentSelectedField = this.selectedField.asObservable();

  constructor(public http: HttpClient, public snackBar: MatSnackBar) {
    
  }

  // postApi(endPoint, data, header): Observable<any> {
  //   const headers = new HttpHeaders({
  //     "Content-Type": "application/json"
  //   });
  //   return this.http.post(environment.baseUrl + endPoint, data, {
  //     headers,
  //     observe: "response"
  //   });
  // }

  getApi(endPoint, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.get(environment.apiUrl + "/" + endPoint, {
      headers,
      observe: "response"
    });
  }

  deleteApi(endPoint, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.delete(environment.apiUrl + "/" + endPoint, {
      headers,
      observe: "response"
    });
  }

  // putApi(endPoint, data, header): Observable<any> {
  //   const headers = new HttpHeaders({
  //     "Content-Type": "application/json"
  //   });
  //   return this.http.put(environment.baseUrl + endPoint, data, {
  //     headers,
  //     observe: "response"
  //   });
  // }

  addAnimation(id, animationClass) {
    $("#" + id).addClass(animationClass);
    setTimeout(() => {
      $("#" + id).removeClass(animationClass);
    }, 1000);
  }

  returnError(response) {
    if (response) {
      if (response.error) {
        if (response.error.message) {
          return { show: true, msg: response.error.message };
        } else {
          return { show: true, msg: "Internal server error." };
        }
      } else {
        return { show: true, msg: "Internal server error." };
      }
    } else {
      return { show: true, msg: "Internal server error." };
    }
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, {
      duration: 2000,
      // verticalPosition: 'top',
      horizontalPosition: "right"
    });
  }
}
