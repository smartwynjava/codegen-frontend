import { Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DescriptivetablesandcolumnsService } from '../descriptivetablesandcolumns.service';
import { TablesandcolumnsService } from '../tablesandcolumns.service';

@Component({
  selector: 'app-stepfour',
  templateUrl: './stepfour.component.html',
  styleUrls: ['./stepfour.component.scss']
})
export class StepfourComponent implements OnInit, OnChanges {

  @Output() updateStepCompleteness = new EventEmitter();
  @Input() stepperForm: FormGroup;
  @Input() wizardDetails: any;
  @Input() completed: any;
  @Output() completeDescriptiveFieldsStep = new EventEmitter();
  @Output() generateCode = new EventEmitter();

  _tablesubscription: any;
  // _columnsubscription: any;
  _resetSubscription: any;

  tablesFecthed = false;
  columnsFecthed = false;

  tablesList: any;
  columnsList: any;

  currTableIndex = 0;

  displayedColumns = ['Name', 'Type', 'Unique'];

  descriptiveFields: any = {};
  dfColumnData: any = {};
  dfColumnData2: any = {};

  constructor(
    private descriptivetablesandcolumns: DescriptivetablesandcolumnsService,
    private tablesandcolumnsService: TablesandcolumnsService,
    private cdref: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.tablesFecthed = this.descriptivetablesandcolumns.tablesFecthed;
    this.columnsFecthed = this.descriptivetablesandcolumns.columnsFecthed;

    // this._tablesubscription = this.descriptivetablesandcolumns.tablesChange.subscribe((response) => {
    // this.tablesFecthed = response;
    this.tablesList = this.descriptivetablesandcolumns.tablesList;

    if (this.tablesList.length > 0) {
      this.preSelectFields();
      this.completed = false;
      this.getColumnsbyTableName(this.tablesList[0]);
    } else {
      this.completed = true;
      this.columnsFecthed = true;
      // this.completeStep();
    }
    if (Object.keys(this.descriptiveFields).length == this.tablesList.length) {
      this.completed = true;
    }
    // });

    // this._columnsubscription = this.descriptivetablesandcolumns.columnsChange.subscribe((response) => {
    //   this.columnsFecthed = response;
    //   this.columnsList = this.descriptivetablesandcolumns.columnsList.filter(field => !field.isNullable);
    // });

    this._resetSubscription = this.descriptivetablesandcolumns.resetServiceChange.subscribe((response) => {
      this.resetService();
    });
  }

  ngOnDestroy() {
    // this._tablesubscription.unsubscribe();
    // this._columnsubscription.unsubscribe();
    if(this._resetSubscription) {
      this._resetSubscription.unsubscribe();
    }
  }

  resetService() {
    this.tablesList = [];
    this.columnsList = [];
    this.tablesFecthed = false;
    this.columnsFecthed = false;
    this.currTableIndex = 0;
    this.descriptiveFields = {};
  }

  preSelectFields() {
    this.tablesList.forEach((tableName, tableIndex) => {
      this.columnsList = this.tablesandcolumnsService.tablesMap[tableName].filter(column => !column.isNullable || column.isPrimaryKey);
      const pkColumns = this.columnsList.filter(column => column.isPrimaryKey);
      const pkOrUniqueColumns = this.columnsList.filter(column => column.isUnique || column.isPrimaryKey);
      const nonPkColumns = pkOrUniqueColumns.filter(column => !column.isPrimaryKey);
      let cols = pkColumns;
      if (nonPkColumns.length > 0) {
        cols = nonPkColumns;
      }
      const stringColumns = cols.filter(column => column.fieldType === 'String');
      if (stringColumns.length > 0) {
        this.dfColumnData['selected' + tableIndex] = stringColumns[0].fieldName;
        this.changeDescriptiveFileds(true, tableName, stringColumns[0].fieldName);
      } else {
        this.dfColumnData['selected' + tableIndex] = cols[0].fieldName;
        this.changeDescriptiveFileds(true, tableName, cols[0].fieldName);
      }

      if (pkColumns.length === 1) {
        pkColumns[0].isUnique = true;
      }

      const existingDescriptiveFieldMap = this.stepperForm.get('descriptiveFieldMapping').value;
      if (existingDescriptiveFieldMap && existingDescriptiveFieldMap[tableName]) {
        this.dfColumnData['selected' + tableIndex] = existingDescriptiveFieldMap[tableName];
        this.changeDescriptiveFileds(true, tableName, existingDescriptiveFieldMap[tableName]);
      }
    });

    // this.dfColumnData2 = JSON.parse(JSON.stringify(this.dfColumnData));
  }

  getColumnsbyTableName(tableName) {
    this.columnsFecthed = false;
    // this.descriptivetablesandcolumns.getColumnsbyTableName(tableName, 'step4');
    this.columnsList = this.tablesandcolumnsService.tablesMap[tableName].filter(column => !column.isNullable || column.isPrimaryKey);
  }

  changeDescriptiveFileds(checked: boolean, tableName: any, columnName: any) {
    if (checked) {
      this.descriptiveFields[tableName] = columnName;
    } else {
      delete this.descriptiveFields[tableName];
    }
    if (Object.keys(this.descriptiveFields).length == this.tablesList.length) {
      this.completed = true;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    for (let propName in changes) {
      if (propName === 'completed') {
        this.completed = changes[propName].currentValue;
      }
    }
    this.cdref.detectChanges();
  }

  generate() {
    this.generateCode.emit();
  }
}
