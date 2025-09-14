import { Injectable } from '@angular/core';
import { Subject, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { retry } from 'rxjs/operators';

export interface Relationship {
  parentEntity: string;
	relationType: RelationshipType;
	relationEntity: string;
	isParent: boolean;
}

export enum RelationshipType {
  OneToMany = "OneToMany",
  OneToOne = "OneToOne",
  ManyToMany = "ManyToMany",
  ManyToOne = "ManyToOne"
}

@Injectable({
  providedIn: 'root'
})
export class TablesandcolumnsService {

  tablesFecthed :Boolean =   false;
  columnsFecthed :Boolean =   false;

  tablesList:any;
  columnsList:any;
  tablesMap: any;

  tablesChange: Subject<Boolean> = new Subject<Boolean>();
  columnsChange: Subject<Boolean> = new Subject<Boolean>();
  relationshipsChange: Subject<Boolean> = new Subject<Boolean>();
  tableTriggered: Subject<any> = new Subject<any>(); 
  resetServiceChange: Subject<Boolean> = new Subject<Boolean>();

  excludedEntries: Subject<Boolean> = new Subject<Boolean>();

  //////step4 properties

  columnsForSelectedTable : any;
  columnsForSelectedTableChange: Subject<any> = new Subject<any>();

  relationships: Relationship[];
  relationshipsFetched = false;

  constructor(private httpService: HttpClient) { }

  resetService(){
    this.tablesList = [];
    this.columnsList = [];
    this.tablesMap = {};
    this.tablesFecthed = false;
    this.columnsFecthed = false;
    this.resetServiceChange.next(true);
  }

  updateTables(tables: any){
    this.tablesMap = Object.keys(tables).sort().reduce(
      (obj, key) => {
        obj[key] = tables[key].sort((a: any,b:any) => (a.fieldName > b.fieldName) ? 1 : ((b.fieldName > a.fieldName) ? -1 : 0));
        return obj;
      },
      {}
    );

    this.tablesList = Object.keys(this.tablesMap);
    this.tablesFecthed = true;
    this.tablesChange.next(this.tablesFecthed);
  }

  updateColumnsByTableName(columns: any){
    this.columnsList                    = columns;
    this.columnsFecthed                 = true;
    this.columnsChange.next(this.columnsFecthed);
  }

  updateStepFourColumnsByTableName(columns: any){
    this.columnsForSelectedTable         = columns;
    this.columnsForSelectedTableChange.next('');
  }

  getColumnsbyTableName(tableName:any, calledFrom:any){
    this.tableTriggered.next({tableName: tableName, calledFrom: calledFrom});
  }
  
  getColumns(tableName, appId) {
    // if(tableName == "table1"){

    //   return of([
    //     {
    //       fieldName: "fn",
    //       fieldType: "ft"
    //     },
    //     {
    //       fieldName: "fn2",
    //       fieldType: "ft"
    //     }
    //   ]);
    // }
    // return of([
    //   {
    //     fieldName: "fn2",
    //     fieldType: "ft2"
    //   },
    //   {
    //     fieldName: "fn22",
    //     fieldType: "ft2"
    //   }
    // ]);
    return this.httpService.get(environment.apiUrl + '/apps/' + appId + '/' + tableName + '/fields', {})
      .pipe(
        retry(3)
      )
  }
}
