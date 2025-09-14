import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { coderOrgConfig } from '../coderOrgConfig';


@Injectable({
  providedIn: 'root'
})
export class GetCoderOrganizationConfigService {
 //public url;
  constructor(public http:HttpClient) { }
  // getCoderOrgConfig():Observable<coderOrgConfig>{
    // return  this.http.get<coderOrgConfig>(this.url);
  getCoderOrgConfig(){
  return {
    autoOffThreshold: 1234,   
    cpuProvisioningRate: 1234,   
    memoryProvisioningRate: 1234,   
    description: 'ABCDEFG',}
  }
}
