import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { AbstractControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { TablesandcolumnsService } from '../tablesandcolumns.service';

@Component({
  selector: 'app-authentication-info',
  templateUrl: './authentication-info.component.html',
  styleUrls: ['./authentication-info.component.scss']
})
export class AuthenticationInfoComponent implements OnInit {
  @Input() stepperForm: FormGroup;
  @Input() wizardDetails: any;
  @Input() skipOrNot: any;

  @Output() generateCode = new EventEmitter();

  authenticationMethods: any[] = [
    {
      value: "NONE",
      label: "None"
    },
    {
      value: "DATABASE",
      label: "Database"
    },
    {
      value: "LDAP",
      label: "LDAP / Active Directory"
    },
    // {
    //   value: "OIDC",
    //   label: "OpenID Connect (OIDC)"
    // }
  ];

  _tablesubscription: any;
  _resetSubscription: any;

  tablesFecthed: Boolean = false;
  tablesList: any;

  constructor(private tablesAndColumns: TablesandcolumnsService, private changeDetector: ChangeDetectorRef) { }

  authInfoFormGroup: AbstractControl;
  ngOnInit() {
    
    this.authInfoFormGroup = this.stepperForm.get('authInfoFormGroup');
    this.tablesFecthed = this.tablesAndColumns.tablesFecthed;
    this.authInfoFormGroup.get('isuserTable').valueChanges.subscribe(value => {
      if(value === 'yes') {
        this.authInfoFormGroup.get('authenticationTable').setValidators([Validators.required, this.authenticationTableForLdapValidator]);
        this.authInfoFormGroup.get('authenticationTable').updateValueAndValidity();
      } else {
        // this.skipOrNot=true;
        this.authInfoFormGroup.get('authenticationTable').clearValidators();
        this.authInfoFormGroup.get('authenticationTable').updateValueAndValidity();
      }
    })
    
    this.authInfoFormGroup.get('authenticationType').valueChanges.subscribe(value => {
      if(value === 'LDAP' && this.authInfoFormGroup.get('isuserTable').value === 'yes') {
        this.authInfoFormGroup.get('authenticationTable').setValidators([Validators.required, this.authenticationTableForLdapValidator]);
        this.authInfoFormGroup.get('authenticationTable').updateValueAndValidity();
      } else {
        this.authInfoFormGroup.get('authenticationTable').clearValidators();
        this.authInfoFormGroup.get('authenticationTable').updateValueAndValidity();
      }
    })

    this._tablesubscription = this.tablesAndColumns.tablesChange.subscribe((response) => {
      this.tablesFecthed = response;
      this.tablesList = this.tablesAndColumns.tablesList;
    });

    this._resetSubscription = this.tablesAndColumns.resetServiceChange.subscribe((response) => {
      this.resetService();
    });

    this.stepperForm.get('secondFormGroup').get('dbInfo').valueChanges.subscribe(value => {
      if (value == "sample") {
        this.authInfoFormGroup.get('authenticationType').setValue('DATABASE');
        this.authInfoFormGroup.get('authenticationType').disable();
        this.authInfoFormGroup.get('authenticationType').updateValueAndValidity();

        this.authInfoFormGroup.get('isuserTable').setValue('yes');
        this.authInfoFormGroup.get('isuserTable').disable();
        this.authInfoFormGroup.get('isuserTable').updateValueAndValidity();

        this.authInfoFormGroup.get('authenticationTable').setValue('Users');
        this.authInfoFormGroup.get('authenticationTable').updateValueAndValidity();
        this.authInfoFormGroup.get('authenticationTable').disable();
        this.changeDetector.detectChanges();
      }
      else {
        this.authInfoFormGroup.get('authenticationType').setValue('NONE');
        this.authInfoFormGroup.get('authenticationType').enable();
        this.authInfoFormGroup.get('authenticationType').updateValueAndValidity();

        this.authInfoFormGroup.get('isuserTable').setValue('no');
        this.authInfoFormGroup.get('isuserTable').enable();
        this.authInfoFormGroup.get('isuserTable').updateValueAndValidity();

        this.authInfoFormGroup.get('authenticationTable').enable();
        this.changeDetector.detectChanges();
      }
    });


  }
  generate() {
    this.generateCode.emit();
  }

  ngOnDestroy() {
    if(this._tablesubscription) {
      this._tablesubscription.unsubscribe();
    }
    if(this._resetSubscription) {
      this._resetSubscription.unsubscribe();
    }
  }

  resetService() {
    this.tablesFecthed = false;
    this.tablesList = [];
  }

  //errorFunction
  get ef() {
    return this.stepperForm.controls;
  }
  
  authenticationTableForLdapValidator = (control: AbstractControl): {[key: string]: any} | null => {
    if(control.value) {
      let filteredFields = [];
      if(this.tablesAndColumns.tablesMap && this.tablesAndColumns.tablesMap[control.value]) {
        filteredFields = this.tablesAndColumns.tablesMap[control.value].filter(column => !column.isNullable && !column.isAutogenerated);
      } 
      if(this.authInfoFormGroup.get('authenticationType').value == 'LDAP' && filteredFields.length != 1) {
        return {invalidAuthenticationTable: {value: control.value}}
      }
    }
    return null;
  };
}

