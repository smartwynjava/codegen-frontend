import { coderOrgConfig } from './../coderOrgConfig';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

export class CoderWorkspaceConfigService {
  url;
  constructor(public http:HttpClient) {
    this.url = environment.apiUrl + '/coderWorkspaceConfiguration'
  }

  update(data){
    return this.http.put<coderOrgConfig>(this.url,data);
  }

  getConfig() {
    return this.http.get<coderOrgConfig>(this.url + '/getCoderWorkspaceConfiguration');
  }

}
