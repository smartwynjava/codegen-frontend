import { Injectable } from '@angular/core';
import { HttpHeaders, HttpClient, HttpResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private headers: any = new HttpHeaders({
    "Content-Type": "application/json",
  });
  
  constructor(public http: HttpClient) { }

  downloadFile(url: string, params: any) {
    return this.http.get<HttpResponse<any>>(url, { params: params, headers: this.headers , responseType: 'arraybuffer' as 'json'});
  }
  
  get(url: string, params: any) {
    return this.http.get<HttpResponse<any>>(url, { params: params, headers: this.headers, observe: 'response' });
  }

  post(url: string, params: any, header: HttpHeaders | { [header: string]: string | string[]; }) {
    return this.http.post(url, params, {
      headers: header ? header : this.headers,
      observe: 'response' 
    });
  }

  delete(url: string, params: any) {
    return this.http.delete(url, { params: params, headers: this.headers });
  }
}
