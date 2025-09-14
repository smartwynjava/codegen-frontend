import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DescriptivetablesandcolumnsService {

  tablesFecthed = false;
  columnsFecthed = false;

  tablesList: any;
  columnsList: any;

  tablesChange: Subject<boolean>        = new Subject<boolean>();
  columnsChange: Subject<boolean>       = new Subject<boolean>();
  tableTriggered: Subject<any>          = new Subject<any>(); 
  resetServiceChange: Subject<boolean>  = new Subject<boolean>();

  constructor() { }

  resetService(){
    this.tablesList                     = [];
    this.columnsList                    = [];
    this.tablesFecthed                  = false;
    this.columnsFecthed                 = false;
    this.resetServiceChange.next(true);
  }

  updateTables(tables: any){
    this.tablesList                     = tables.sort();
    this.tablesFecthed                  = true;
    this.tablesChange.next(this.tablesFecthed);
  }

  updateColumnsByTableName(columns: any){
    this.columnsList                    = columns;
    this.columnsFecthed                 = true;
    this.columnsChange.next(this.columnsFecthed);
  }

  getColumnsbyTableName(tableName: any, calledFrom: any){
    this.tableTriggered.next({tableName: tableName, calledFrom: calledFrom});
  }

}
