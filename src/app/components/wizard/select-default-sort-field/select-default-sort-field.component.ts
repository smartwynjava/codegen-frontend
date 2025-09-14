import { Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TablesandcolumnsService } from '../tablesandcolumns.service';

@Component({
  selector: 'app-select-default-sort-field',
  templateUrl: './select-default-sort-field.component.html',
  styleUrls: ['./select-default-sort-field.component.scss']
})
export class SelectDefaultSortFieldComponent implements OnInit {

  @Input() stepperForm: FormGroup;
  @Input() wizardDetails: any;
  @Input() deletedTables: string[];
  @Output() completeSortFieldsStep = new EventEmitter();
  @Output() generateCode = new EventEmitter();
  @Output() completeSelectDefaultSortFieldStep = new EventEmitter();

  tablesList: any;
  columnsList: any;

  scurrTableIndex = 0;
  displayedColumns = ['Name', 'Type', 'Required'];
  sortFields: any = {};
  columnData: any = {};

  isLastStep = false;
  constructor(
    private tablesandcolumnsService: TablesandcolumnsService
  ) { }

  ngOnInit() {
    this.tablesandcolumnsService.tablesChange.subscribe(tablesFetched => {
      this.tablesList = this.tablesandcolumnsService.tablesList;

      if (this.tablesList.length > 0) {
        this.preSelectFields();
        this.getColumnsbyTableName(this.tablesList[0]);
      }

      if (this.stepperForm.get('firstFormGroup').get('generationType')) {
        if (this.stepperForm.get('firstFormGroup').get('generationType').value === 'backend') {
          if (!this.deletedTables || this.deletedTables.length == 0) {
            this.isLastStep = true;
          } else {
            this.isLastStep = false;
          }
        }
        this.stepperForm.get('firstFormGroup').get('generationType').valueChanges.subscribe(value => {
          if (value === 'backend' && (!this.deletedTables || this.deletedTables.length == 0)) {
            this.isLastStep = true;
          } else {
            this.isLastStep = false;
          }
        });
      }
    });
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
        this.columnData['selected' + tableIndex] = stringColumns[0].fieldName;
        this.changeSortFields(true, tableName, stringColumns[0].fieldName);
      } else {
        this.columnData['selected' + tableIndex] = cols[0].fieldName;
        this.changeSortFields(true, tableName, cols[0].fieldName);
      }

      if (pkColumns.length === 1) {
        pkColumns[0].isUnique = true;
      }

      const existingSortFieldMap = this.stepperForm.get('sortFieldMapping').value;
      if (existingSortFieldMap && existingSortFieldMap[tableName]) {
        this.columnData['selected' + tableIndex] = existingSortFieldMap[tableName];
        this.changeSortFields(true, tableName, existingSortFieldMap[tableName]);
      }
    });

  }

  getColumnsbyTableName(tableName) {
    this.columnsList = this.tablesandcolumnsService.tablesMap[tableName].filter(column => !column.isNullable || column.isPrimaryKey);
  }

  changeSortFields(checked: boolean, tableName: any, columnName: any) {
    if (checked) {
      this.sortFields[tableName] = columnName;
    } else {
      delete this.sortFields[tableName];
    }
    // this.stepperForm.get('sortFieldMapping').setValue(this.sortFields);
  }

  completeStep() {
    this.stepperForm.get("sortFieldMapping").setValue(this.sortFields);
    this.completeSelectDefaultSortFieldStep.emit();
  }

  generate() {
    this.generateCode.emit();
  }
}

