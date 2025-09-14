import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GetFieldDataService {
  public dataArray = [];
  
  constructor(public http: HttpClient) {
  }
  getData() {
    // this.http.get<any>('/data.json').subscribe(response => this.dataArray = response)
    // return this.dataArray;
    
  }
}
