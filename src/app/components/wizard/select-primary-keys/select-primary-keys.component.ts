import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TablesandcolumnsService } from '../tablesandcolumns.service';

@Component({
  selector: 'app-select-primary-keys',
  templateUrl: './select-primary-keys.component.html',
  styleUrls: ['./select-primary-keys.component.scss']
})
export class SelectPrimaryKeysComponent implements OnInit {
  @Input() stepperForm: FormGroup;
  @Input() tableData;

  @Output() completeSelectPrimaryKeysStep = new EventEmitter();

  tablesList: {};
  columnsList: any;

  currTableIndex = 0;
  public currTable;
  displayedColumns = ['Name', 'Type', 'Mandatory', 'Unique'];
  primaryKeys: any = {};
  columnData: any = {};

  isLastStep = false;
  deletedTables: any;
  constructor() { }

  ngOnInit() {
    this.tablesList = Object.keys(this.tableData);
    this.currTable = this.tablesList[0];
    this.columnsList = this.tableData[this.currTable];
    this.primaryKeys = this.stepperForm.get("customPrimaryKeyMap").value ? this.stepperForm.get("customPrimaryKeyMap").value : {}; 
  }

  updatePrimaryKeys(event, cName) {

    for (let table of Object.keys(this.tableData)) {
      let arr = [];
      for (let column of this.tableData[table]) {
        if (column.fieldName == cName) {
          column.isPrimaryKey = event.checked;
        }
        if (column.isPrimaryKey) {
          arr.push(column);
        }
      }
      this.primaryKeys[table] = arr;
    }
    this.stepperForm.get("customPrimaryKeyMap").setValue(this.primaryKeys);
  }

  isFieldSelected(fieldName: string, table: string) {
    return (this.primaryKeys[table]? this.primaryKeys[table].findIndex(f => f.fieldName == fieldName) : -1) > -1;
  }

  completeStep() {
    this.completeSelectPrimaryKeysStep.emit();
  }

}
