import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { TablesandcolumnsService } from '../tablesandcolumns.service';

@Component({
  selector: 'app-stepthree',
  templateUrl: './stepthree.component.html',
  styleUrls: ['./stepthree.component.scss']
})
export class StepthreeComponent implements OnInit {
  @Input() stepperForm: FormGroup;
  @Input() wizardDetails: any;
  @Input() getIsEmailConfirmedMapping: any;
  @Input() authTable: string;

  @Output() generateCode = new EventEmitter();
  @Output() completeAuthTableMapping = new EventEmitter();

  columnsList: any;

  mappingFieldsList = [
    {
      fieldName: "UserName",
      fieldType: "String",
      isNullable: false,
      helpText: "Select the field from your application database that is equivalent to UserName"
    },
    {
      fieldName: "Password",
      fieldType: "String",
      isNullable: false,
      helpText: "Select the field from your application database that is equivalent to Password"
    },
    {
      fieldName: "EmailAddress",
      fieldType: "String",
      isNullable: false,
      helpText: "Select the field from your application database that is equivalent to EmailAddress"
    },
    {
      fieldName: "IsActive",
      fieldType: "Boolean",
      isNullable: true,
      helpText: "Select the field from your application database that is equivalent to isActive"
    },
    {
      fieldName: "IsEmailConfirmed",
      fieldType: "Boolean",
      isNullable: true,
      helpText: "Select the field from your application database that is equivalent to IsEmailConfirmed"
    }
  ]
  selectedMappingFieldsList = this.mappingFieldsList.slice(0, this.mappingFieldsList.length - 1);
  mappingFields = [];
  selectedFields = [];

  constructor(private tablesAndColumns: TablesandcolumnsService, private cd: ChangeDetectorRef) { }

  thirdFormGroup: AbstractControl;
  ngOnInit() {
    
    this.thirdFormGroup = this.stepperForm.get('thirdFormGroup');

    if(this.stepperForm.get('authInfoFormGroup').get('authenticationType').value == "LDAP") {
      this.selectedMappingFieldsList = this.mappingFieldsList.slice(0, 1);
    }

    if(this.getIsEmailConfirmedMapping) {
      this.selectedMappingFieldsList = this.mappingFieldsList.slice(-1);
      this.columnsList = this.tablesAndColumns.tablesMap[this.authTable];
    }
    this.stepperForm.get('authInfoFormGroup').get('authenticationType').valueChanges.subscribe(value => {
      if (value == "DATABASE") {
        this.selectedMappingFieldsList = this.mappingFieldsList.slice();
      }
      else {
        this.selectedMappingFieldsList = this.mappingFieldsList.slice(0, 1);
      }
      console.log(this.selectedMappingFieldsList);
    });
    this.stepperForm.get('authInfoFormGroup').get('authenticationTable').valueChanges.subscribe(tableName => {
      this.columnsList = this.tablesAndColumns.tablesMap[tableName];
      if(this.stepperForm.get('secondFormGroup').get('dbInfo').value == 'sample') {
        this.thirdFormGroup.get('UserName').setValue('username');
        this.thirdFormGroup.get('UserName').disable();
        this.thirdFormGroup.get('Password').setValue('password');
        this.thirdFormGroup.get('Password').disable();
        this.thirdFormGroup.get('IsActive').setValue('isactive');
        this.thirdFormGroup.get('IsActive').disable();
        this.thirdFormGroup.get('EmailAddress').setValue('emailaddress');
        this.thirdFormGroup.get('EmailAddress').disable();
      }
    });
    this.stepperForm.get('registration').valueChanges.subscribe(val => {
      if(!this.getIsEmailConfirmedMapping) {
        if(val) {
          
          this.selectedMappingFieldsList = this.mappingFieldsList.slice();
        } else {
          this.selectedMappingFieldsList = this.mappingFieldsList.slice(0, this.mappingFieldsList.length - 1);
        }
      } else {
        this.selectedMappingFieldsList = this.mappingFieldsList.slice(-1);
      }
      console.log(this.selectedMappingFieldsList);
    });
  }

  //errorFunction
  get ef() {
    return this.stepperForm.controls;
  }

  onOptionsSelected(event) {
    this.selectedFields = []
    this.selectedMappingFieldsList.forEach(field => {
      this.selectedFields.push(this.stepperForm.get("thirdFormGroup").get(field.fieldName).value);
    })
  }

  generate() {
    this.generateCode.emit();
  }
  nextStep(){
    this.completeAuthTableMapping.emit();
  }

  getToolTipText(mappingField, fetchedColumn) {
    if (this.selectedFields.indexOf(fetchedColumn.fieldName) > -1) {
      return "Column already mapped to some other field";
    } else if (!mappingField.isNullable && fetchedColumn.isNullable) {
      return "Cannot map a nullable column to this field."
    } else if (fetchedColumn.fieldType.toLowerCase() != mappingField.fieldType.toLowerCase()) {
      return "Data type of column does not match."
    }
  }
}
