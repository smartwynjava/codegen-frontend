import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup, Validators, FormControl } from '@angular/forms';

@Component({
  selector: 'app-steptwo',
  templateUrl: './steptwo.component.html',
  styleUrls: ['./steptwo.component.scss']
})
export class SteptwoComponent implements OnInit {

  datasourcePort: any = '5432';
  @Output() submitSecondForm = new EventEmitter();

  @Input() stepperForm: FormGroup;

  @Input() checkProduction: Boolean;

  @Input() basicAppApiStarted: Boolean;

  jdbcUrl: String;
  schemaName: any = "public";

  dbType: FormControl;
  constructor() { }

  secondFormGroup: any;

  ngOnInit() {
    
    this.secondFormGroup = this.stepperForm.get('secondFormGroup');
    this.handleDatasourceChange();
    // this.handleDbInfoChange();
    this.dbType = new FormControl('');
  }

  submitForm() {
    if (this.stepperForm.get('secondFormGroup').valid) {
      this.submitSecondForm.emit();
    }
  }

  //errorFunction
  get ef() {
    return this.stepperForm.controls;
  }
  tmpInfo: any = {};
  handleDbInfoChange() {
    // this.stepperForm.get('secondFormGroup').get('dbInfo').valueChanges.subscribe(value => {
      const value = this.stepperForm.get('secondFormGroup').get('dbInfo').value;
      if(value == 'sample') {
      // if(false) {
        this.tmpInfo = this.stepperForm.get('secondFormGroup').value;
        this.stepperForm.get('secondFormGroup').get('datasourceType').setValue('');
        this.stepperForm.get('secondFormGroup').get('databaseName').setValue('');
        this.stepperForm.get('secondFormGroup').get('hostName').setValue('');
        this.stepperForm.get('secondFormGroup').get('port').setValue('');
        this.stepperForm.get('secondFormGroup').get('serviceType').setValue('');
        this.stepperForm.get('secondFormGroup').get('serviceValue').setValue('');
        this.stepperForm.get('secondFormGroup').get('jdbcUsername').setValue('');
        this.stepperForm.get('secondFormGroup').get('jdbcPassword').setValue('');

        this.stepperForm.get('secondFormGroup').get('schema').setValue('public');


        this.stepperForm.get('firstFormGroup').get('name').setValue('TimesheetApp');
        this.stepperForm.get('firstFormGroup').get('name').markAsTouched();
        this.stepperForm.get('firstFormGroup').get('name').markAsDirty();
        // this.stepperForm.get('firstFormGroup').get('name').disable();
        this.stepperForm.get('firstFormGroup').get('name').updateValueAndValidity();
        this.stepperForm.get('firstFormGroup').get('artifactId').setValue('timesheet');
        // this.stepperForm.get('firstFormGroup').get('artifactId').disable();
        this.stepperForm.get('firstFormGroup').get('artifactId').updateValueAndValidity();
        this.stepperForm.get('firstFormGroup').get('groupId').setValue('com.fastcode');
        // this.stepperForm.get('firstFormGroup').get('groupId').disable();
        this.stepperForm.get('firstFormGroup').get('groupId').updateValueAndValidity();

        this.clearValidatorsForSampleDb();
      }
      else {
        this.stepperForm.get('secondFormGroup').get('datasourceType').setValue(this.tmpInfo.datasourceType);
        this.stepperForm.get('secondFormGroup').get('databaseName').setValue(this.tmpInfo.databaseName);
        this.stepperForm.get('secondFormGroup').get('hostName').setValue(this.tmpInfo.hostName);
        this.stepperForm.get('secondFormGroup').get('port').setValue(this.tmpInfo.port);
        this.stepperForm.get('secondFormGroup').get('serviceType').setValue(this.tmpInfo.serviceType);
        this.stepperForm.get('secondFormGroup').get('serviceValue').setValue(this.tmpInfo.serviceValue);
        this.stepperForm.get('secondFormGroup').get('jdbcUsername').setValue(this.tmpInfo.jdbcUsername);
        this.stepperForm.get('secondFormGroup').get('jdbcPassword').setValue(this.tmpInfo.jdbcPassword);

        this.stepperForm.get('secondFormGroup').get('datasourceType').setValidators(Validators.required);
        this.stepperForm.get('secondFormGroup').get('hostName').setValidators(Validators.required);
        this.stepperForm.get('secondFormGroup').get('port').setValidators(Validators.required);
        this.stepperForm.get('secondFormGroup').get('jdbcUsername').setValidators(Validators.required);
        this.stepperForm.get('secondFormGroup').get('jdbcPassword').setValidators(Validators.required);

        this.stepperForm.get('firstFormGroup').get('name').enable();
        this.stepperForm.get('firstFormGroup').get('name').updateValueAndValidity();
        this.stepperForm.get('firstFormGroup').get('name').setValue('');
        this.stepperForm.get('firstFormGroup').get('artifactId').enable();
        this.stepperForm.get('firstFormGroup').get('artifactId').setValue('example');
        this.stepperForm.get('firstFormGroup').get('artifactId').updateValueAndValidity();
        this.stepperForm.get('firstFormGroup').get('groupId').enable();
        this.stepperForm.get('firstFormGroup').get('groupId').setValue('com.fastcode');
        this.stepperForm.get('firstFormGroup').get('groupId').updateValueAndValidity();

        let datasourceType = this.stepperForm.get('secondFormGroup').get('datasourceType').value;
        if (datasourceType === 'postgresql' || datasourceType === 'sqlserver') {
          this.stepperForm.get('secondFormGroup').get('schema').setValidators(Validators.required);
        } else {
          this.stepperForm.get('secondFormGroup').get('schema').clearValidators();
        }

        if (datasourceType === 'oracle') {
          this.stepperForm.get('secondFormGroup').get('serviceType').setValidators(Validators.required);
          this.stepperForm.get('secondFormGroup').get('serviceValue').setValidators(Validators.required);
          this.stepperForm.get('secondFormGroup').get('databaseName').clearValidators();
        } else {
          this.stepperForm.get('secondFormGroup').get('serviceType').clearValidators();
          this.stepperForm.get('secondFormGroup').get('serviceValue').clearValidators();
          this.stepperForm.get('secondFormGroup').get('databaseName').setValidators(Validators.required);
        }

        this.stepperForm.get('secondFormGroup').get('datasourceType').updateValueAndValidity();
        this.stepperForm.get('secondFormGroup').get('databaseName').updateValueAndValidity();
        this.stepperForm.get('secondFormGroup').get('hostName').updateValueAndValidity();
        this.stepperForm.get('secondFormGroup').get('port').updateValueAndValidity();
        this.stepperForm.get('secondFormGroup').get('serviceType').updateValueAndValidity();
        this.stepperForm.get('secondFormGroup').get('serviceValue').updateValueAndValidity();
        this.stepperForm.get('secondFormGroup').get('jdbcUsername').updateValueAndValidity();
        this.stepperForm.get('secondFormGroup').get('jdbcPassword').updateValueAndValidity();
        this.stepperForm.get('secondFormGroup').get('schema').updateValueAndValidity();
      }
    // });
  }

  handleDatasourceChange() {
    this.stepperForm.get('secondFormGroup').get('datasourceType').valueChanges.subscribe(value => {
      if (!this.stepperForm.get('firstFormGroup').get('upgrade').value && this.stepperForm.get('secondFormGroup').get('dbInfo').value != 'sample') {
        if (value === 'postgresql' || value === 'sqlserver') {
          this.stepperForm.get('secondFormGroup').get('schema').setValidators(Validators.required);
          this.stepperForm.get('secondFormGroup').get('schema').updateValueAndValidity();
          if (value === 'postgresql') {
            this.datasourcePort = "5432";
            // this.stepperForm.get('secondFormGroup').get('schema').setValue('public');
          } else {
            this.datasourcePort = "1433";
            this.stepperForm.get('secondFormGroup').get('schema').setValue('dbo');
          }
        } else {
          if (value == "mysql") {
            this.datasourcePort = "3306";
          }
          else if (value == "oracle") {
            this.datasourcePort = "1521";
          }
          // this.stepperForm.get('secondFormGroup').get('schema').setValue('');
          this.stepperForm.get('secondFormGroup').get('schema').clearValidators();
          this.stepperForm.get('secondFormGroup').get('schema').updateValueAndValidity();
        }

        if (value === 'oracle') {
          this.stepperForm.get('secondFormGroup').get('serviceType').setValidators(Validators.required);
          this.stepperForm.get('secondFormGroup').get('serviceValue').setValidators(Validators.required);
          this.stepperForm.get('secondFormGroup').get('serviceType').updateValueAndValidity();
          this.stepperForm.get('secondFormGroup').get('serviceValue').updateValueAndValidity();

          this.stepperForm.get('secondFormGroup').get('databaseName').clearValidators();
          this.stepperForm.get('secondFormGroup').get('databaseName').updateValueAndValidity();
        } else {
          this.stepperForm.get('secondFormGroup').get('serviceType').clearValidators();
          this.stepperForm.get('secondFormGroup').get('serviceValue').clearValidators();
          this.stepperForm.get('secondFormGroup').get('serviceType').updateValueAndValidity();
          this.stepperForm.get('secondFormGroup').get('serviceValue').updateValueAndValidity();


          this.stepperForm.get('secondFormGroup').get('databaseName').setValidators(Validators.required);
          this.stepperForm.get('secondFormGroup').get('databaseName').updateValueAndValidity();
        }
      }
    });
    // console.log(form);
    // if ( form.value.secondFormGroup.datasourceType == 'postgresql') {
    //   this.schemaName = "public";
    //   this.datasourcePort = "5432";
    // } else if ( form.value.secondFormGroup.datasourceType == 'mysql') {
    //   this.datasourcePort = "3306";
    // } else if ( form.value.secondFormGroup.datasourceType == 'oracle') {
    //   this.datasourcePort = "1521";
    // } else if ( form.value.secondFormGroup.datasourceType == 'sqlserver') {
    //   this.datasourcePort = "1433";
    //   this.schemaName = "dbo";

    // }
  }

  clearValidatorsForSampleDb() {
    this.stepperForm.get('secondFormGroup').get('datasourceType').clearValidators();
    this.stepperForm.get('secondFormGroup').get('databaseName').clearValidators();
    this.stepperForm.get('secondFormGroup').get('hostName').clearValidators();
    this.stepperForm.get('secondFormGroup').get('port').clearValidators();
    this.stepperForm.get('secondFormGroup').get('serviceType').clearValidators();
    this.stepperForm.get('secondFormGroup').get('serviceValue').clearValidators();
    this.stepperForm.get('secondFormGroup').get('jdbcUsername').clearValidators();
    this.stepperForm.get('secondFormGroup').get('jdbcPassword').clearValidators();

    this.stepperForm.get('secondFormGroup').get('schema').setValidators(Validators.required);

    this.stepperForm.get('secondFormGroup').get('datasourceType').updateValueAndValidity();
    this.stepperForm.get('secondFormGroup').get('databaseName').updateValueAndValidity();
    this.stepperForm.get('secondFormGroup').get('hostName').updateValueAndValidity();
    this.stepperForm.get('secondFormGroup').get('port').updateValueAndValidity();
    this.stepperForm.get('secondFormGroup').get('serviceType').updateValueAndValidity();
    this.stepperForm.get('secondFormGroup').get('serviceValue').updateValueAndValidity();
    this.stepperForm.get('secondFormGroup').get('jdbcUsername').updateValueAndValidity();
    this.stepperForm.get('secondFormGroup').get('jdbcPassword').updateValueAndValidity();

    this.stepperForm.get('secondFormGroup').get('schema').updateValueAndValidity();
    
  }
}
