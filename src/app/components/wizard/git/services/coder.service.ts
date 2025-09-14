import { coderOrgConfig } from './../coderOrgConfig';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { CoderWorkspace } from '../coderWorkspace';

@Injectable({
  providedIn: 'root'
})

export class CoderService {
  url;
  constructor(public http:HttpClient) {
    this.url = environment.apiUrl + '/coder'
  }

  getWorkspaceId() {
    return this.http.get<any>(this.url + '/getWorkspaceId');
  }

  buildWorkspace() {
    return this.http.get<String>(this.url + '/buildWorkspace');
  }

  getWorkspace() {
    return this.http.get<CoderWorkspace>(this.url + '/getWorkspace');
  }

}
