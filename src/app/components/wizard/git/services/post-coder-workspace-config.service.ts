import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { coderWorkspaceConfig } from '../coderWorkspaceConfig';
@Injectable({
  providedIn: 'root'
})
export class PostCoderWorkspaceConfigService {
  public url;
  constructor(public http:HttpClient) { }
  postCoderWorkspaceConfig(data){
  // return this.http.post<coderWorkspaceConfig>( this.url,data);
  return true;
  }
}
