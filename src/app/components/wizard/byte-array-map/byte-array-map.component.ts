import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormGroup} from '@angular/forms';
import { MatDialog } from '@angular/material';
import { listColumnType } from 'projects/fast-code-core/src/public_api';
import { TablesandcolumnsService } from '../tablesandcolumns.service';

enum ByteMappingEnum {
  FIXED_POINT_NUMBER_ARRAY = "FIXED_POINT_NUMBER_ARRAY",
  FLOATING_POINT_NUMBER_ARRAY = "FLOATING_POINT_NUMBER_ARRAY",
  CHARACTER_ARRAY = "CHARACTER_ARRAY",
  STRING = "STRING",
  BINARY_FILE = "BINARY_FILE",
}

@Component({
  selector: 'app-byte-array-map',
  templateUrl: './byte-array-map.component.html',
  styleUrls: ['./byte-array-map.component.scss']
})

export class ByteArrayMapComponent implements OnInit {

  @Input() stepperForm: FormGroup;
  @Input() skipOrNot: any;
  @Output() generateCode = new EventEmitter();
  @Output() completeByteFieldMappingStep = new EventEmitter();
  
  completed: boolean = false;
  skipOrNot1: boolean = true;
  public create = false;
  public selectedData = {};
  savedTable = [];
  public valueSelected: any;
  optionList = [
    { 
      "label": "Fixed-point Number Array",
      "value": ByteMappingEnum.FIXED_POINT_NUMBER_ARRAY
    },
    { 
      "label": "Floating-point Number Array",
      "value": ByteMappingEnum.FLOATING_POINT_NUMBER_ARRAY
    },
    { 
      "label": "Character Array",
      "value": ByteMappingEnum.CHARACTER_ARRAY
    },
    { 
      "label": "String",
      "value": ByteMappingEnum.STRING
    },
    { 
      "label": "Binary File",
      "value": ByteMappingEnum.BINARY_FILE
    }
  ];
  public dataForm: FormArray;
  public tablesMap: any = {};
  public keys = [];

  public selectedTable = null;
  public selected;

  constructor(
    public tablesAndColumnsService: TablesandcolumnsService,
    public dialog:MatDialog) {

  }

  ngOnInit() {

      for(let key in this.tablesAndColumnsService.tablesMap) {
        const fields = this.tablesAndColumnsService.tablesMap[key].filter(field => field.isByteField);
        if (fields.length > 0) {
          this.tablesMap[key] = fields;
        }
      }
      this.keys = Object.keys(this.tablesMap);

      for (let key of this.keys) {
        this.selectedData[key] = {};
      }
      
      if(this.keys.length <= 0) {
        this.completeStep();
      }
      else{
        this.selectedTable=this.keys[0]
      }

      if(this.stepperForm.get('firstFormGroup').get('upgrade').value) {
        this.selectedData = this.stepperForm.get("byteFieldsMapping").value;
      }

      this.checkCompleteness();
  };

  checkCompleteness() {
    let completedTables = 0;
    for (let i = 0; i < this.keys.length; i++) {
      if(this.tablesMap[this.keys[i]].length == Object.keys(this.selectedData[this.keys[i]]).length) {
        completedTables++;
      } else {
        break;
      }
    }
    this.completed = this.keys.length == completedTables;
  }

  showFields(name) {
    this.selectedTable = name;
  }

  completeStep() {
    this.stepperForm.get("byteFieldsMapping").setValue(this.selectedData);
    this.completeByteFieldMappingStep.emit();
  }

  generate() {
    this.generateCode.emit();
  }
}