import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { FormGroup, FormControl, Validators, AsyncValidatorFn, ValidationErrors, AbstractControl } from '@angular/forms';
import { HttpService } from './http.service';
import { environment } from '../../../environments/environment';
import { MatStepper } from '@angular/material/stepper';
import { Relationship, TablesandcolumnsService } from './tablesandcolumns.service';
import { DescriptivetablesandcolumnsService } from './descriptivetablesandcolumns.service';
import { StepfourComponent } from './stepfour/stepfour.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { retry, takeUntil, startWith, switchMap, map, catchError } from 'rxjs/operators';
import { ServiceService } from '../../provider/service.service';
import { EndPoints } from '../../provider/endPoints';
import { ReplaySubject, interval, Observable, Subscription, of } from 'rxjs';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { error } from 'util';
import { HttpClient } from '@angular/common/http';
import { JhiGitProviderComponent } from './git-provider/git-provider.component';
import { SteponeComponent } from './stepone/stepone.component';
import { ConflictDialogComponent } from './conflict-dialog/conflict-dialog.component';
import { AppService } from './app.service';
import { ErrorService, ConfirmDialogComponent } from 'projects/fast-code-core/src/public_api';
import { MatDialogRef, MatDialog } from '@angular/material';
import { GlobalPermissionService } from 'src/app/core/global-permission.service';
import { PERMISSIONS } from 'src/app/constants';
import { DbIssuesDetailsComponent } from './db-issues-details/db-issues-details.component';
import { GitConfigurationService } from 'src/app/core/git/git-configuration.service';
import { AuthenticationService } from 'src/app/core/authentication.service';

export interface BasicAppConfig {
  msg: any;
  id: any;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent implements OnInit, AfterViewInit {
  

  @ViewChild('hor_stepper', { static: false }) stepper: MatStepper;

  @ViewChild(StepfourComponent, { static: false }) stepfour: StepfourComponent;
  @ViewChild(SteponeComponent, { static: false }) stepone: SteponeComponent;

  wizardDetails = {
    'appId': null,
    'workspaceId': null,
    'isOnline': 'false',
    'name': '',
    'description': '',
    'repositoryName': '',
    'gitProvider': '',
    'gitCompany': '',
    'groupId': '',
    'artifactId': '',
    'schema': '',
    'jdbcUrl': '',
    'hostName': '',
    'port': '',
    'databaseName': '',
    'datasourceType': '',
    'serviceType': '',
    'serviceValue': '',
    'jdbcUsername': '',
    'jdbcPassword': '',
    'upgrade': 'false',
    'generationType': 'all',
    'destinationPath': '',
    'excludeEntities': [],
    'excludeEntitiesForFrontendComponent': [],
    'excludeEntitiesForBackend': [],
    'excludeEntitiesAppServiceForBackend': [],
    'excludeEntitiesAudit': [],
    'entitiesFieldsForFrontend': {},
    'customPrimaryKeyMap': {},
    'byteFieldsMapping': {},
    'existingEntities': null,
    'deletedEntities': [],
    'authenticationInfo': {
      'authenticationType': 'NONE',
      'authenticationTable': '',
      'userOnly': '',
      'authenticationFieldMapping': {
        'UserName': '',
        'Password': '',
        'IsActive': '',
        'IsEmailConfirmed': '',
        'EmailAddress': ''
      },
      'properties': {
        'fastCode.ldap.contextsourceurl': '',
        'fastCode.ldap.usersearchbase': '',
        'fastCode.ldap.usersearchfilter': '',
        'fastCode.ldap.groupsearchbase': '',
        'fastCode.ldap.groupsearchfilter': '',
        'fastCode.ldap.manager.dn': '',
        'fastCode.ldap.manager.password': '',
        'fastCode.ldap.logon.name': '',

        'spring.security.oauth2.client.registration.oidc.client-id': '',
        'spring.security.oauth2.client.provider.oidc.issuer-uri': ''
      },
      fieldsInfo: {
        User: [],
        Role: []
      }
    },
    'descriptiveFieldMapping': {},
    'sortFieldMapping': {},
    'entityHistory': false,
    'auditTrail': false,
    'caching': false,
    'processManagement': false,
    'processAdminApp': false,
    'scheduler': false,
    'emailTemplateBuilder': false,
    'reporting': false,
    'registration': false,
    'testCases': true,
    'internationalization': false,
    'emailApi': false,
    'documentApi': false,
  };

  stepperSelectedIndex = 0;

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  private apiUrl = environment.apiUrl;
  checkProduction = environment.production;

  skipOrNot = true;
  skipOrNotByte = true;
  isLinear = true;
  editable = true;
  databaseConnection = false;
  currentStep = 0;
  jdbcUrl: any;
  appId: any;
  mergeConflict = false;
  conflictFiles: any;
  wizardForm: FormGroup;

  secondStepCompleted = false;
  secStepCompleted=false;
  basicAppApiStarted = false;
  entitiesForFrontendCompleted = false;
  fieldsForFrontendCompleted = false;

  codegenPolling: Subscription;
  polling: Subscription;

  fourthFormGroup = {
    stepControl: false,
    completed: false
  };

  snackBarDuration = 8000;
  snackBarActive = false;

  _columnsubscription: any;
  _desccolumnsubscription: any;

  gitProvider: string;
  gitCompany: string;
  githubConfigured = false;
  gitlabConfigured = false;

  generatingApp = true;
  generatedMessage = '';

  workspaceId: number;
  confirmDialogRef: MatDialogRef<ConfirmDialogComponent>;
  conflictDialogRef: MatDialogRef<ConflictDialogComponent>;

  statsObj: any = {};

  statsInterval: any;

  notification: any;
  notifyCounter = 0;

  stepIcons = {
    completed: 'done',
    error: 'error',
  }

  reverseMappingSteps: any[] = [
    {
      stepName: 'inputAndDependencies',
      label: 'Validating input and checking dependencies',
      class: 'step-running',
      icon: '',
      status: 'running'
    },
    {
      stepName: 'springBaseApp',
      label: 'Generating base Spring Boot application',
      class: 'step-pending',
      icon: '',
      status: 'pending'
    },
    {
      stepName: 'reverseMapping',
      label: 'Gathering schema information from database',
      class: 'step-pending',
      icon: '',
      status: 'pending'
    }
  ];

  codegenSteps: any[] = [
    {
      stepName: 'validateInput',
      label: 'Validating input',
      class: 'step-running',
      icon: '',
      status: 'running'
    },
    {
      stepName: 'entities',
      label: 'Generating entities from database tables',
      class: 'step-pending',
      icon: '',
      status: 'pending'
    },
    {
      stepName: 'angularBase',
      label: 'Generating angular base application',
      class: 'step-pending',
      icon: '',
      status: 'pending'
    },
    {
      stepName: 'entityLayers',
      label: 'Generating frontend and backend layers for each entity',
      class: 'step-pending',
      icon: '',
      status: 'pending'
    },
    {
      stepName: 'commonModule',
      label: 'Generating common module',
      class: 'step-pending',
      icon: 'pending',
      status: 'pending'
    },
    {
      stepName: 'authentication',
      label: 'Generating authentication/authorization module',
      class: 'step-pending',
      icon: '',
      status: 'pending'
    },
    {
      stepName: 'addOnModules',
      label: 'Generating add-on modules',
      class: 'step-pending',
      icon: '',
      status: 'pending'
    },
    {
      stepName: 'committingToGit',
      label: 'Committing the generated application to git',
      class: 'step-pending',
      icon: '',
      status: 'pending'
    }
  ];

  descFieldTables;
  deletedTables: string[] = [];

  username = '';
  constructor(
    private httpService: HttpService,
    private tablesAndColumns: TablesandcolumnsService,
    private descTablesAndColumns: DescriptivetablesandcolumnsService,
    private _snackBar: MatSnackBar,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private appService: AppService,
    private dialog: MatDialog,
    private errorService: ErrorService,
    private globalPermissionService: GlobalPermissionService,
    private gitConfigurationService: GitConfigurationService,
    private authenticationService: AuthenticationService,
  ) { }

  ngOnInit(): void {
    if (this.authenticationService.decodeToken()) {
      this.username = this.authenticationService.decodeToken().sub;
    }

    this.workspaceId = this.activatedRoute.snapshot.params['workspaceId'];
    
    if (!this.workspaceId) {
      this.openSnackBar('No workspace provided',
        'Dismiss',
        this.snackBarDuration
      );
      this.router.navigate(['/']);
    }
    this.wizardDetails['workspaceId'] = this.workspaceId;
    this.wizardForm = new FormGroup({
      firstFormGroup: new FormGroup({
        name: new FormControl('',
          [Validators.required, Validators.minLength(2), Validators.maxLength(32), Validators.pattern(/^\S+(?: \S+)*$/)],
          [this.duplicateAppValidator()]),
        description: new FormControl('', [Validators.maxLength(1000)]),
        groupId: new FormControl('com.fastcode', [Validators.required, Validators.pattern(/^(?:[*]*[a-zA-Z0-9.-]){4}[*a-zA-Z0-9.-]*$/)]),
        artifactId: new FormControl('example', [Validators.required, Validators.pattern(/^[a-zA-Z0-9]*$/)]),
        generationType: new FormControl('all', Validators.required),
        upgrade: new FormControl(false, Validators.required),
        destinationPath: new FormControl('D:/generatedApps'),
        repositoryName: new FormControl(null, null, this.gitRepositoryValidator())
      }),
      secondFormGroup: new FormGroup({
        datasourceType: new FormControl('postgresql', Validators.required),
        databaseName: new FormControl('', Validators.required),
        schema: new FormControl('public'),
        hostName: new FormControl('localhost', Validators.required),
        port: new FormControl('5432', Validators.required),
        serviceType: new FormControl('sid'),
        serviceValue: new FormControl('xe'),
        jdbcUsername: new FormControl('', Validators.required),
        jdbcPassword: new FormControl('', Validators.required),
        dbInfo: new FormControl('userProvided'),
      }),
      thirdFormGroup: new FormGroup({
        UserName: new FormControl(null),
        Password: new FormControl(null),
        EmailAddress: new FormControl(null),
        IsActive: new FormControl(null),
        IsEmailConfirmed: new FormControl(null),
      }),
      authInfoFormGroup: new FormGroup({
        authenticationType: new FormControl('NONE', Validators.required),

        isuserTable: new FormControl(null),
        authenticationTable: new FormControl(null),
        userOnly: new FormControl('true'),

        defaultUsername: new FormControl(null),
        defaultRoleName: new FormControl(null),
        contextSourceUrl: new FormControl(null),
        usersearchbase: new FormControl(null),
        usersearchfilter: new FormControl(null),
        groupsearchbase: new FormControl(null),
        groupsearchfilter: new FormControl(null),
        managerDn: new FormControl(null),
        managerPassword: new FormControl(null),
        logonName: new FormControl(null),

        clientid: new FormControl(null),
        issueruri: new FormControl(null)
      }),
      existingEntities: new FormControl(null),
      deletedEntities: new FormControl(null),
      excludeEntities: new FormControl(null),
      excludeEntitiesForFrontendComponent: new FormControl(null),
      excludeEntitiesForBackend: new FormControl(null),
      excludeEntitiesAppServiceForBackend: new FormControl(null),
      excludeEntitiesAudit: new FormControl(null),
      descriptiveFieldMapping: new FormControl(null),
      sortFieldMapping: new FormControl(null),
      entitiesFieldsForFrontend: new FormControl(null),
      customPrimaryKeyMap: new FormControl(null),
      byteFieldsMapping: new FormControl(null),
      entityHistory: new FormControl(null),
      auditTrail: new FormControl(null),
      caching: new FormControl(null),
      processManagement: new FormControl(null),
      processAdminApp: new FormControl(null),
      scheduler: new FormControl(null),
      emailTemplateBuilder: new FormControl(null),
      reporting: new FormControl(null),
      registration: new FormControl(null),
      testCases: new FormControl(null),
      internationalization: new FormControl(null),
      emailApi: new FormControl(null),
      documentApi: new FormControl(null),
    });

    this.wizardForm.get('emailApi').valueChanges.subscribe(val => {
      if (val) {
        this.wizardForm.get('documentApi').disable();
        this.wizardForm.get('documentApi').setValue(true);
      }
      else {
        this.wizardForm.get('documentApi').enable();
      }
    })

    this.wizardForm.get('emailTemplateBuilder').valueChanges.subscribe(val => {
      if (val) {
        this.wizardForm.get('documentApi').disable();
        this.wizardForm.get('documentApi').setValue(true);
        this.wizardForm.get('emailApi').disable();
        this.wizardForm.get('emailApi').setValue(true);
      }
      else {
        this.wizardForm.get('documentApi').enable();
        this.wizardForm.get('emailApi').enable();
      }
    })

    this.appId = this.activatedRoute.snapshot.queryParams.appId;
    if (this.appId) {
      this.checkForUpgrade();
    } else if (!this.globalPermissionService.hasPermission(PERMISSIONS.CREATE_APP)) {
      // this.router.navigate(['/']);
    }

    if (!this.checkProduction) {
      // this.wizardForm.get('firstFormGroup').get('destinationPath').setValue('');
      this.wizardForm.get('firstFormGroup').get('destinationPath').setValidators(Validators.required);
      this.wizardForm.get('firstFormGroup').get('destinationPath').updateValueAndValidity();
    }

    this.wizardForm.get('authInfoFormGroup').get('authenticationType').valueChanges.subscribe(value => {
      this.wizardForm.markAsPristine();
      if (value !== 'NONE') {
        this.wizardForm.get('authInfoFormGroup').get('isuserTable').setValidators(Validators.required);
        this.wizardForm.get('authInfoFormGroup').get('isuserTable').updateValueAndValidity();
        // this.skipOrNot=(this.wizardForm.get('authInfoFormGroup').get('authenticationType').value===null || this.wizardForm.get('authInfoFormGroup').get('authenticationType').value==='NONE')?true:false;
        //come
      } else {
        this.wizardForm.get('authInfoFormGroup').get('isuserTable').setValue('');
        this.wizardForm.get('authInfoFormGroup').get('isuserTable').clearValidators();
        this.wizardForm.get('authInfoFormGroup').get('isuserTable').updateValueAndValidity();
        // this.skipOrNot=(this.wizardForm.get('authInfoFormGroup').get('authenticationType').value===null || this.wizardForm.get('authInfoFormGroup').get('authenticationType').value==='NONE')?true:false;
      }
      this.clearAllValidators();

      if (this.wizardForm.get('authInfoFormGroup').get('isuserTable').value == 'yes') {
        this.wizardForm.get('authInfoFormGroup').get('authenticationTable').setValidators(Validators.required);
        this.wizardForm.get('authInfoFormGroup').get('authenticationTable').updateValueAndValidity();

        this.wizardForm.get('thirdFormGroup').get('UserName').setValidators(Validators.required);
        this.wizardForm.get('thirdFormGroup').get('UserName').updateValueAndValidity();
        if (value === 'DATABASE') {
          this.wizardForm.get('thirdFormGroup').get('Password').setValidators(Validators.required);
          this.wizardForm.get('thirdFormGroup').get('Password').updateValueAndValidity();

          this.wizardForm.get('thirdFormGroup').get('IsActive').setValidators(Validators.required);
          this.wizardForm.get('thirdFormGroup').get('IsActive').updateValueAndValidity();

          if(!!this.wizardForm.get('registration').value) {
            this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').setValidators(Validators.required);
            this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').updateValueAndValidity(); 
          } else {
            this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').clearValidators();
            this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').updateValueAndValidity(); 
          }

          this.wizardForm.get('thirdFormGroup').get('EmailAddress').setValidators(Validators.required);
          this.wizardForm.get('thirdFormGroup').get('EmailAddress').updateValueAndValidity();

        }
      }
      if (value === 'LDAP') {
        this.wizardForm.get('authInfoFormGroup').get('userOnly').setValidators(Validators.required);
        this.wizardForm.get('authInfoFormGroup').get('userOnly').updateValueAndValidity();
        this.ldapFormValidation();
      } else if (value === 'OIDC') {
        this.wizardForm.get('authInfoFormGroup').get('userOnly').setValidators(Validators.required);
        this.wizardForm.get('authInfoFormGroup').get('userOnly').updateValueAndValidity();
        this.oidcFormValidation();
      }
    });

    this.wizardForm.get('authInfoFormGroup').get('userOnly').valueChanges.subscribe(value => {
      if (this.wizardForm.get('authInfoFormGroup').get('authenticationType').value == 'LDAP') {
        if (value == 'true') {
          this.wizardForm.get('authInfoFormGroup').get('groupsearchbase').clearValidators();
          this.wizardForm.get('authInfoFormGroup').get('groupsearchbase').updateValueAndValidity();

          this.wizardForm.get('authInfoFormGroup').get('groupsearchfilter').clearValidators();
          this.wizardForm.get('authInfoFormGroup').get('groupsearchfilter').updateValueAndValidity();

          this.wizardForm.get('authInfoFormGroup').get('defaultUsername').setValidators(Validators.required);
          this.wizardForm.get('authInfoFormGroup').get('defaultUsername').updateValueAndValidity();
        }
        else {
          this.wizardForm.get('authInfoFormGroup').get('groupsearchbase').setValidators(Validators.required);
          this.wizardForm.get('authInfoFormGroup').get('groupsearchbase').updateValueAndValidity();

          this.wizardForm.get('authInfoFormGroup').get('groupsearchfilter').setValidators(Validators.required);
          this.wizardForm.get('authInfoFormGroup').get('groupsearchfilter').updateValueAndValidity();

          this.wizardForm.get('authInfoFormGroup').get('defaultUsername').clearValidators();
          this.wizardForm.get('authInfoFormGroup').get('defaultUsername').updateValueAndValidity();
        }
      }
    });

    this.wizardForm.get('authInfoFormGroup').get('isuserTable').valueChanges.subscribe(value => {
      this.clearAllValidators();

      if (value == 'yes') {
        this.wizardForm.get('authInfoFormGroup').get('authenticationTable').setValidators(Validators.required);
        this.wizardForm.get('authInfoFormGroup').get('authenticationTable').updateValueAndValidity();

        this.wizardForm.get('thirdFormGroup').get('UserName').setValidators(Validators.required);
        this.wizardForm.get('thirdFormGroup').get('UserName').updateValueAndValidity();
      }

      if (this.wizardForm.get('authInfoFormGroup').get('authenticationType').value === 'DATABASE') {
        if (value == 'yes') {
          this.wizardForm.get('thirdFormGroup').get('Password').setValidators(Validators.required);
          this.wizardForm.get('thirdFormGroup').get('Password').updateValueAndValidity();

          this.wizardForm.get('thirdFormGroup').get('IsActive').setValidators(Validators.required);
          this.wizardForm.get('thirdFormGroup').get('IsActive').updateValueAndValidity();

          if(!!this.wizardForm.get('registration').value) {
            this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').setValidators(Validators.required);
            this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').updateValueAndValidity(); 
          } else {
            this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').clearValidators();
            this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').updateValueAndValidity(); 
          }
          this.wizardForm.get('thirdFormGroup').get('EmailAddress').setValidators(Validators.required);
          this.wizardForm.get('thirdFormGroup').get('EmailAddress').updateValueAndValidity();

        }
      } else if (this.wizardForm.get('authInfoFormGroup').get('authenticationType').value === 'LDAP') {
        this.wizardForm.get('authInfoFormGroup').get('userOnly').setValidators(Validators.required);
        this.wizardForm.get('authInfoFormGroup').get('userOnly').updateValueAndValidity();

        this.ldapFormValidation();
      } else if (this.wizardForm.get('authInfoFormGroup').get('authenticationType').value === 'OIDC') {
        this.wizardForm.get('authInfoFormGroup').get('userOnly').setValidators(Validators.required);
        this.wizardForm.get('authInfoFormGroup').get('userOnly').updateValueAndValidity();

        this.oidcFormValidation();
      }
    });

    this._columnsubscription = this.tablesAndColumns.tableTriggered.subscribe((response) => {
      this.callColumnsByTableName(response.tableName, response.calledFrom);
    });

    this._desccolumnsubscription = this.descTablesAndColumns.tableTriggered.subscribe((response) => {
      this.callColumnsByTableName(response.tableName, response.calledFrom);
    });

    this.wizardForm.get('registration').valueChanges.subscribe(val => {
      if(!!val) {
        this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').setValue('');
        this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').setValidators(Validators.required);
        this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').updateValueAndValidity();

        if (this.getIsEmailConfirmedMapping) {
          let mappingStepIndex = this.formActions.indexOf(this.submitForm3);
          if(mappingStepIndex == -1) {
            this.formActions.splice(3, 0, this.submitForm3);
          }
        }
      } else {
        this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').setValue('');
        this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').clearValidators();
        this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').updateValueAndValidity();
      }
    });

    this.wizardForm.get('authInfoFormGroup').get('isuserTable').valueChanges.subscribe(value => {
      if(this.secStepCompleted){
        this.skipOrNot=false;
      }
      else{
        this.skipOrNot=(this.wizardForm.get('authInfoFormGroup').get('isuserTable').value===null || this.wizardForm.get('authInfoFormGroup').get('isuserTable').value==='no')?true:false;

      }
      const mappingStepIndex = this.formActions.indexOf(this.submitForm3);
      if(value == 'yes') {
        if(mappingStepIndex == -1){
          this.formActions.splice(4, 0, this.submitForm3);
        }
      } else {
        if(mappingStepIndex > -1) {
          this.formActions.splice(mappingStepIndex, 1);
        }
      }
    })
    this.wizardForm.get('authInfoFormGroup').get('authenticationType').valueChanges.subscribe(value => {
      if(this.secStepCompleted){
        this.skipOrNot=false;
      }
      else{
        this.skipOrNot=(this.wizardForm.get('authInfoFormGroup').get('authenticationType').value===null || this.wizardForm.get('authInfoFormGroup').get('authenticationType').value==='NONE')?true:false;

      }
      const mappingStepIndex = this.formActions.indexOf(this.submitForm3);
      if(value == 'yes') {
        if(mappingStepIndex == -1){
          this.formActions.splice(4, 0, this.submitForm3);
        }
      } else {
        if(mappingStepIndex > -1) {
          this.formActions.splice(mappingStepIndex, 1);
        }
      }
    })
                

    // this.checkGitCommit();
  }

  configureSampleDatasource() {
    this.wizardDetails.datasourceType = 'h2';
    this.wizardDetails.jdbcUsername = 'sa';
    this.wizardDetails.jdbcPassword = '';
  }

  gitData: any = {};
  getIsEmailConfirmedMapping = false;
  authTable;
  checkForUpgrade() {
    this.http.get(environment.apiUrl + `/apps/${this.appId}/checkUpdatePermission`).subscribe(res => {
      if (!res) {
        this.router.navigate(['/']);
      }
    });
    this.httpService.get(`${this.apiUrl}/apps/${this.appId}`, null).subscribe(res => {
      let app: any = res.body;
      this.wizardForm.get('secondFormGroup').patchValue(app);
      // this.submitForm2();
      this.gitData = {
        selectedGitProvider: app.gitProvider,
        selectedGitCompany: app.gitCompany,
        selectedGitRepository: app.repositoryName
      }
      // this.stepone.setSharedDataInProvider({
      //   selectedGitProvider: app.gitProvider,
      //   selectedGitCompany: app.gitCompany,
      //   selectedGitRepository: app.repositoryName
      // });
      // excluding authentication related methods (selectAuthInfo & submitForm3)
      this.getIsEmailConfirmedMapping = !app.registration &&
        app.authenticationInfoObj.authenticationTable;
      this.authTable = app.authenticationInfoObj.authenticationTable;
      this.clearAllValidators();
      let mappingStepIndex = this.formActions.indexOf(this.submitForm3);
      if(app.authenticationTable != null) {
        if(mappingStepIndex > -1) {
          this.formActions.splice(mappingStepIndex, 1);
        }
      }
      mappingStepIndex = this.formActions.indexOf(this.selectAuthInfo);
      if(mappingStepIndex > -1) {
        this.formActions.splice(mappingStepIndex, 1);
      }

      this.wizardForm.get('firstFormGroup').patchValue({ upgrade: 'true', ...app });
      this.wizardForm.get('authInfoFormGroup').get('authenticationType').setValue(app.authenticationInfoObj.authenticationType);
      this.wizardForm.get('entitiesFieldsForFrontend').setValue(app.entitiesFieldsForFrontendObj);
      this.wizardForm.get('customPrimaryKeyMap').setValue(app.customPrimaryKeyMapObj);
      this.wizardForm.get('byteFieldsMapping').setValue(app.byteFieldsMappingObj);
      this.wizardForm.get('descriptiveFieldMapping').setValue(app.descriptiveFieldMappingObj);
      this.wizardForm.get('sortFieldMapping').setValue(app.sortFieldMappingObj);
      this.wizardForm.get('excludeEntities').setValue(app.excludeEntitiesObj ? app.excludeEntitiesObj.excludeEntities : null);
      this.wizardForm.get('excludeEntitiesForFrontendComponent').setValue(app.excludeEntitiesForFrontendComponentObj ? app.excludeEntitiesForFrontendComponentObj.excludeEntitiesForFrontendComponent : null);
      this.wizardForm.get('excludeEntitiesForBackend').setValue(app.excludeEntitiesForBackendObj ? app.excludeEntitiesForBackendObj.excludeEntitiesForBackend : null);
      this.wizardForm.get('excludeEntitiesAppServiceForBackend').setValue(app.excludeEntitiesAppServiceForBackendObj ? app.excludeEntitiesAppServiceForBackendObj.excludeEntitiesAppServiceForBackend : null);
      this.wizardForm.get('excludeEntitiesAudit').setValue(app.excludeEntitiesAuditObj ? app.excludeEntitiesObj.excludeEntitiesAudit : null);
      this.wizardDetails.existingEntities = app.existingEntitiesList;
      this.wizardForm.patchValue(app);
    }, err => {
      this.errorService.showError('Cannot fetch app');
      this.router.navigate(['/']);
    })
  }

  checkForGitConfigurationRedirect() {
    if (this.activatedRoute.snapshot.queryParams['redirected'] == 'gitConfig') {
      let currentDate = new Date();
      let sessionObject = JSON.parse(sessionStorage.getItem('tmpWizardData'));
      if (sessionObject) {
        let expirationDate = new Date(sessionObject.expiresAt);
        if (expirationDate && currentDate < expirationDate) {
          if (sessionObject.wizardDetails) {
            this.wizardDetails = { ...this.wizardDetails, ...sessionObject.wizardDetails };
            this.wizardForm.get('firstFormGroup').patchValue(this.wizardDetails);
            this.wizardForm.get('secondFormGroup').patchValue(this.wizardDetails);
            if(sessionObject.wizardDetails.dbInfo === 'sample') {
              this.clearValidatorsForSampleDb();
            }
            this.submitForm2();
            this.stepper.next();
          }
        }
        sessionStorage.removeItem('tmpWizardData');
      }
    }
  }

  clearValidatorsForSampleDb() {
    this.wizardForm.get('secondFormGroup').get('datasourceType').clearValidators();
    this.wizardForm.get('secondFormGroup').get('databaseName').clearValidators();
    this.wizardForm.get('secondFormGroup').get('hostName').clearValidators();
    this.wizardForm.get('secondFormGroup').get('port').clearValidators();
    this.wizardForm.get('secondFormGroup').get('serviceType').clearValidators();
    this.wizardForm.get('secondFormGroup').get('serviceValue').clearValidators();
    this.wizardForm.get('secondFormGroup').get('jdbcUsername').clearValidators();
    this.wizardForm.get('secondFormGroup').get('jdbcPassword').clearValidators();

    this.wizardForm.get('secondFormGroup').get('schema').setValidators(Validators.required);

    this.wizardForm.get('secondFormGroup').get('datasourceType').updateValueAndValidity();
    this.wizardForm.get('secondFormGroup').get('databaseName').updateValueAndValidity();
    this.wizardForm.get('secondFormGroup').get('hostName').updateValueAndValidity();
    this.wizardForm.get('secondFormGroup').get('port').updateValueAndValidity();
    this.wizardForm.get('secondFormGroup').get('serviceType').updateValueAndValidity();
    this.wizardForm.get('secondFormGroup').get('serviceValue').updateValueAndValidity();
    this.wizardForm.get('secondFormGroup').get('jdbcUsername').updateValueAndValidity();
    this.wizardForm.get('secondFormGroup').get('jdbcPassword').updateValueAndValidity();

    this.wizardForm.get('secondFormGroup').get('schema').updateValueAndValidity();
    
  }

  configureGit() {
    let dbInfo = this.wizardForm.getRawValue().secondFormGroup;
    let appInfo = this.wizardForm.getRawValue().firstFormGroup;

    let data = { ...this.wizardDetails, ...appInfo, ...dbInfo };
    let expires: Date = new Date();
    expires.setMinutes(expires.getMinutes() + 5);
    var sessionObject = {
      expiresAt: expires,
      wizardDetails: data
    }
    sessionStorage.setItem('tmpWizardData', JSON.stringify(sessionObject));
    this.router.navigate(['/fastcode/git']);
  }

  updateSharedData(data: any) {
    if(data.selectedGitProvider != null) {
      this.wizardForm.get('firstFormGroup').get('repositoryName').setValidators(Validators.required);
      this.wizardForm.get('firstFormGroup').get('repositoryName').updateValueAndValidity();
    } else {
      this.wizardForm.get('firstFormGroup').get('repositoryName').clearValidators();
      this.wizardForm.get('firstFormGroup').get('repositoryName').updateValueAndValidity();
    }

    this.wizardDetails.gitProvider = this.gitProvider = data.selectedGitProvider;
    this.wizardDetails.gitCompany = this.gitCompany = data.selectedGitCompany;
    if (this.wizardDetails.upgrade) {
      this.wizardDetails.repositoryName = data.selectedGitRepository;
    }
  }

  ngAfterViewInit() {
    this.checkForGitConfigurationRedirect();
  }

  ngOnDestroy() {
    if (this._columnsubscription) {
      this._columnsubscription.unsubscribe();
    }
    if (this._desccolumnsubscription) {
      this._desccolumnsubscription.unsubscribe();
    }
  }

  ldapFormValidation() {
    this.wizardForm.get('authInfoFormGroup').get('defaultUsername').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('defaultUsername').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('defaultRoleName').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('defaultRoleName').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('contextSourceUrl').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('contextSourceUrl').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('usersearchbase').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('usersearchbase').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('usersearchfilter').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('usersearchfilter').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('managerDn').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('managerDn').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('managerPassword').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('managerPassword').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('logonName').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('logonName').updateValueAndValidity();
  }

  oidcFormValidation() {
    this.wizardForm.get('authInfoFormGroup').get('clientid').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('clientid').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('issueruri').setValidators(Validators.required);
    this.wizardForm.get('authInfoFormGroup').get('issueruri').updateValueAndValidity();
  }

  resetTablesAndDescriptiveTables() {
    this.databaseConnection = false;

    this.secondStepCompleted = false;
    this.basicAppApiStarted = false;

    this.tablesAndColumns.resetService();

    this.descTablesAndColumns.resetService();
    this.fourthFormGroup.stepControl = false;
    this.fourthFormGroup.completed = false;

    this.editable = true;
  }

  resetTablesAndDescriptiveTablesOnly() {
    this.tablesAndColumns.resetService();
  }

  moveStepperBack(stepindex: number) {
    if (this.currentStep > stepindex) {
      this.stepper.selectedIndex = stepindex;
      this.stepperSelectedIndex = stepindex;
    }
  }

  moveStepperNext(stepindex: number) {
    if (this.currentStep < stepindex) {
      this.stepper.selectedIndex = stepindex;
      this.stepperSelectedIndex = stepindex;
    }
  }

  stepChange(stepper: MatStepper) {
    // console.log(stepper);
    // if (
    //   (this.wizardDetails.generationType == "all" && stepper.selectedIndex == 5) ||
    //   (this.wizardDetails.generationType == "backend" && stepper.selectedIndex == 3)
    // ) {
    //   this.checkDescTablesSelection();
    // }
    if (this.currentStep < stepper.selectedIndex && this.currentStep > 1
    ) {
      this.formActions[this.currentStep]();
    }
    this.currentStep = stepper.selectedIndex;
    this.stepperSelectedIndex = stepper.selectedIndex;
    console.log(this.wizardDetails);
  }

  selectSortFieldMapping = () => {
    this.wizardDetails['sortFieldMapping'] = this.wizardForm.value['sortFieldMapping'];
  }

  selectDeletedEntities = () => {
    this.wizardDetails['deletedEntities'] = this.wizardForm.value['deletedEntities'];
  }

  selectEntitiesForFrontend = () => {
    this.wizardDetails['excludeEntities'] = this.wizardForm.value['excludeEntities'] || [];
    this.wizardDetails['excludeEntitiesForFrontendComponent'] = this.wizardForm.value['excludeEntitiesForFrontendComponent'] || [];
    this.wizardDetails['excludeEntitiesForBackend'] = this.wizardForm.value['excludeEntitiesForBackend'] || [];
    this.wizardDetails['excludeEntitiesAppServiceForBackend'] = this.wizardForm.value['excludeEntitiesAppServiceForBackend'] || [];

    this.wizardDetails['excludeEntitiesAudit'] = this.wizardForm.value['excludeEntitiesAudit'] || [];
    this.entitiesForFrontendCompleted = true;
    this.tablesAndColumns.tablesChange.next(true);
    this.tablesAndColumns.excludedEntries.next();

    this.stepper.next();

  }

  selectFieldsForFrontend = () => {
    let fields = this.wizardForm.value['entitiesFieldsForFrontend'];
    for(let key in fields) {
      for(let fkey in fields[key]) {
          delete fields[key][fkey].fieldName;
          delete fields[key][fkey].fieldType;
      }
    }
    this.wizardDetails['entitiesFieldsForFrontend'] = fields;
  }
  customPrimaryKeyMap = () => {
    this.wizardDetails['customPrimaryKeyMap'] = this.wizardForm.value['customPrimaryKeyMap'];
  }

  byteFieldsMapping = () => {
    this.wizardDetails['byteFieldsMapping'] = this.wizardForm.value['byteFieldsMapping'];
  }
  hideByteMappingStep(check) {
    this.secStepCompleted=false;
    const mappingStepIndex = this.formActions.indexOf(this.completeByteFieldMappingStep);
    if(mappingStepIndex > -1) {
      this.formActions.splice(mappingStepIndex, 1);
    }
    this.skipOrNot=(this.wizardForm.get('authInfoFormGroup').get('authenticationType').value===null || this.wizardForm.get('authInfoFormGroup').get('authenticationType').value==='NONE')?true:false;

            
  }
  arraymove(arr:any, fromIndex:any, toIndex:any) {
    var element = arr[fromIndex];
    arr.splice(fromIndex, 1);
    arr.splice(toIndex, 0, element);
    return arr;
  }
  showByteMappingStep(){
    this.secStepCompleted=true;
    this.formActions.push(this.completeByteFieldMappingStep);
    this.formActions=this.arraymove(this.formActions,this.formActions.length-1,3);
    this.skipOrNot=false;

  }
  
  submitForm1 = () => {
    let appInfo = this.wizardForm.getRawValue().firstFormGroup;
    if (!this.databaseConnection) {
      this.appService.checkDestination(`${appInfo.destinationPath}/${appInfo.name}`).subscribe(res => {
        if (res || appInfo.upgrade) {
          this.completeAppInfoForm();
          this.callBasicAppInfo();
         
        } else {
          this.confirmDialogRef = this.dialog.open(ConfirmDialogComponent, {
            disableClose: true,
            data: {
              confirmationType: 'confirm',
              message: 'Destination path you provided is not empty, are you sure you want to proceed?'
            }

          });

          this.confirmDialogRef.afterClosed().subscribe(action => {
            if (action) {
              this.completeAppInfoForm();
              this.callBasicAppInfo();
            }
          });
        }
      });
    }
    else {
      this.stepper.next();
    }
  }

  completeAppInfoForm() {
    let appInfo = this.wizardForm.getRawValue().firstFormGroup;
    if (
      this.wizardDetails.groupId != appInfo.groupId ||
      this.wizardDetails.artifactId != appInfo.artifactId ||
      this.wizardDetails.upgrade != appInfo.upgrade ||
      (!this.checkProduction && this.wizardDetails.destinationPath != appInfo.destinationPath)
    ) {
      this.resetTablesAndDescriptiveTables();
    }
    // if (!this.checkProduction) {
    //   this.wizardDetails.destinationPath = appInfo.destinationPath;
    // } else {
    //   this.wizardDetails.destinationPath = "";
    // }

    this.wizardDetails = { ...this.wizardDetails, ...appInfo };

    this.gitData = {
      selectedGitRepository: this.wizardDetails.repositoryName,
      selectedGitProvider: this.wizardDetails.gitProvider,
      selectedGitCompany: this.wizardDetails.gitCompany,
    };

    if (this.wizardDetails.generationType == 'all') {
      this.codegenSteps.filter(step => step.stepName === 'entityLayers')[0].label =
        'Generating frontend and backend layers for each entity.';
    } else {
      // removing last two steps if generation type is backendOnly
      let mappingStepIndex = this.formActions.indexOf(this.selectEntitiesForFrontend);
      if(mappingStepIndex > -1) {
        this.formActions.splice(mappingStepIndex, 1);
      }
      mappingStepIndex = this.formActions.indexOf(this.selectFieldsForFrontend);
      if(mappingStepIndex > -1) {
        this.formActions.splice(mappingStepIndex, 1);
      }

      this.codegenSteps.filter(step => step.stepName === 'entityLayers')[0].label =
        'Generating backend layers for each entity.';
    }
  }

  showDbIssues = false;
  checkingDbIssues = false;
  dbIssues: any;
  dbInfo: any;
  submitForm2 = () => {
    this.dbInfo = this.wizardForm.get('secondFormGroup').value;
    console.log(this.dbInfo)
    Object.keys(this.dbInfo).forEach(key => {
      if (this.dbInfo[key] != this.wizardDetails[key]) {
        this.resetTablesAndDescriptiveTables();
      }
    });

    this.wizardDetails = { ...this.wizardDetails, ...this.dbInfo };
    this.wizardDetails.appId = this.appId;

    const dbInfoType = this.wizardForm.get('secondFormGroup').value.dbInfo;
    if (dbInfoType === 'sample') {
      this.configureSampleDatasource();
    }

    if (!this.databaseConnection && dbInfoType !== 'sample') {
      this.checkingDbIssues = true;
      this.wizardDetails.upgrade = this.wizardForm.get('firstFormGroup').value.upgrade;
      this.appService.checkDbValidity(this.wizardDetails).subscribe(res => {
        // this.checkingDbIssues = false;
        // if(!dbIssues || Object.keys(dbIssues).length == 0) {
        //   this.stepper.next();
        // } else {
        //   this.dbIssues = dbIssues;
        //   this.showDbIssues = true;
        // }
        this.startDbValidityPolling(res);
      }, err => {
        this.checkingDbIssues = false;
        this.dbIssues = {generalIssue: err.debugMessage? err.debugMessage : err};
        this.showDbIssues = true;
      });
    } else {
      this.stepper.next();
    }
  }

  completeSelectPrimaryKeysStep() {
    this.wizardDetails['customPrimaryKeyMap'] = this.wizardForm.get('customPrimaryKeyMap').value;
    this.stepper.next();
  }

  completeByteFieldsMappingStep() {
    this.wizardDetails['byteFieldsMapping'] = this.wizardForm.get('byteFieldsMapping').value;
    this.stepper.next();
  }

  hideDbIssue(){
    this.showDbIssues = false;
    // put it in settimout to wait for changes detection to run and load form
    setTimeout(() => {
      this.wizardForm.get('secondFormGroup').patchValue(this.dbInfo, {emitEvent:false});
    }, 0);
  }

  dbValidityPolling;
  getPkMapping = false;
  noPrimaryKeyTablesDetails;
  startDbValidityPolling(resp) {
    this.dbValidityPolling = interval(3000)
      .pipe(
        startWith(0),
        switchMap(() => this.httpService.get(this.apiUrl + resp.pollingUrl, {}).pipe())
      ).subscribe((res: any) => {
        if (res.status === 200) {
          let task = res.body;
          if (task.status == 'COMPLETED') {
            this.dbValidityPolling.unsubscribe();
            this.checkingDbIssues = false;
            if( !task.responseObj ||
                Object.keys(task.responseObj).length == 0) {
              this.stepper.next();
            } else if(task.responseObj.noPrimaryKeyTablesDetails) {
              this.getPkMapping = !!task.responseObj.noPrimaryKeyTablesDetails;
              this.noPrimaryKeyTablesDetails = task.responseObj.noPrimaryKeyTablesDetails;
            }
            else {
              this.dbIssues = task.responseObj;
              this.showDbIssues = true;
            }
          }
          else if (task.status == 'FAILED') {
            this.dbValidityPolling.unsubscribe();
            this.checkingDbIssues = false;
            this.dbIssues = {generalIssue: task.description};
            this.showDbIssues = true;
          }
        }
      });
  }

  submitForm3 = () => {
    
    this.clearAuthFieldMapping();
    const authInfo = (<FormGroup>this.wizardForm.get('thirdFormGroup')).getRawValue();
    this.wizardDetails.authenticationInfo.authenticationFieldMapping.UserName = authInfo.UserName;

    if ((<FormGroup>this.wizardForm.get('authInfoFormGroup')).getRawValue().authenticationType === 'DATABASE') {
      this.wizardDetails.authenticationInfo.authenticationFieldMapping.Password = authInfo.Password;
      this.wizardDetails.authenticationInfo.authenticationFieldMapping.IsActive = authInfo.IsActive;
      this.wizardDetails.authenticationInfo.authenticationFieldMapping.IsEmailConfirmed = authInfo.IsEmailConfirmed;
      this.wizardDetails.authenticationInfo.authenticationFieldMapping.EmailAddress = authInfo.EmailAddress;
    }

  }

  selectAuthInfo = () => {
    this.clearAuthValues();
    const authInfo = (<FormGroup>this.wizardForm.get('authInfoFormGroup')).getRawValue();
    this.wizardDetails.authenticationInfo.authenticationType = authInfo.authenticationType;
    this.wizardDetails.authenticationInfo.authenticationTable = authInfo.authenticationTable;
    this.wizardDetails.authenticationInfo.userOnly = authInfo.userOnly;

    if (authInfo.authenticationType === 'LDAP') {
      this.wizardDetails.authenticationInfo.properties['fastCode.ldap.contextsourceurl'] = authInfo.contextSourceUrl;
      this.wizardDetails.authenticationInfo.properties['fastCode.ldap.usersearchbase'] = authInfo.usersearchbase;
      this.wizardDetails.authenticationInfo.properties['fastCode.ldap.usersearchfilter'] = authInfo.usersearchfilter;
      this.wizardDetails.authenticationInfo.properties['fastCode.ldap.groupsearchbase'] = authInfo.groupsearchbase;
      this.wizardDetails.authenticationInfo.properties['fastCode.ldap.groupsearchfilter'] = authInfo.groupsearchfilter;
      this.wizardDetails.authenticationInfo.properties['fastCode.ldap.manager.dn'] = authInfo.managerDn;
      this.wizardDetails.authenticationInfo.properties['fastCode.ldap.manager.password'] = authInfo.managerPassword;
      this.wizardDetails.authenticationInfo.properties['fastCode.ldap.logon.name'] = authInfo.logonName;
      this.wizardDetails.authenticationInfo.fieldsInfo.User = [{ fieldName: 'userName', fieldValue: authInfo.defaultUsername }];
      this.wizardDetails.authenticationInfo.fieldsInfo.Role = [{ fieldName: 'name', fieldValue: authInfo.defaultRoleName }];
    } else if (authInfo.authenticationType === 'OIDC') {
      this.wizardDetails.authenticationInfo.properties['spring.security.oauth2.client.registration.oidc.client-id'] = authInfo.clientid;
      this.wizardDetails.authenticationInfo.properties['spring.security.oauth2.client.provider.oidc.issuer-uri'] = authInfo.issueruri;
    }
    
    this.skipOrNotByte=(this.wizardForm.get('authInfoFormGroup').get('isuserTable').value===null || this.wizardForm.get('authInfoFormGroup').get('isuserTable').value==='no')?true:false;

  }

  submitForm4 = () => {
    this.wizardDetails.descriptiveFieldMapping = this.stepfour.descriptiveFields;
  }

  completeSelectEntitiesForFrontend() {
    this.selectEntitiesForFrontend();
    this.entitiesForFrontendCompleted = true;
    this.stepper.next();
  }

  completeSelectFieldsForFrontend() {
    this.fieldsForFrontendCompleted = true;
    this.stepper.next();
  }

  completeDescriptiveFieldsStep() {
    this.stepper.next();
  }

  completeByteFieldMappingStep= () =>  {
    this.wizardDetails['byteFieldsMapping'] = this.wizardForm.get('byteFieldsMapping').value;
    // this.stepper.next();
  }

  completeSelectDefaultSortFieldStep() {
    this.stepper.next();
  }

  skipRemainingStepsAndGenerateCode() {
    this.prepareDefaultData();
    // if (!this.descFieldTables || this.descFieldTables.length === 0) {
    //   this.formActions.splice(4, 1);
    // }
    for (let i = this.stepper.selectedIndex; i < this.formActions.length; i++) {
      this.formActions[i]();
      this.stepper.next();
    }
    // this.setModulesValues();
    this.stepper.next();
    this.generateCode();
  }

  prepareDefaultData() {
    const wizardData = this.wizardForm.getRawValue();
    if (wizardData.firstFormGroup.generationType === 'all') {
      let excludedEntities = this.wizardForm.get('excludeEntities').value || [];
      let excludeEntitiesForFrontendComponent = this.wizardForm.get('excludeEntitiesForFrontendComponent').value || [];
      let excludeEntitiesForBackend = this.wizardForm.get('excludeEntitiesForBackend').value || [];
      let excludeEntitiesAppServiceForBackend = this.wizardForm.get('excludeEntitiesAppServiceForBackend').value || [];
      let excludeEntitiesAudit = this.wizardForm.get('excludeEntitiesAudit').value || [];

      let oldFields;
      if (this.wizardForm.get('entitiesFieldsForFrontend').value) {
        oldFields = this.wizardForm.get('entitiesFieldsForFrontend').value;
      }
      let fields: any = {};
      let tablesMap = this.tablesAndColumns.tablesMap;
      let tablesList = Object.keys(this.tablesAndColumns.tablesMap);
      tablesList = tablesList.filter(entity => excludeEntitiesForFrontendComponent.indexOf(entity) === -1);
      tablesList.forEach((table, index) => {
        fields[table] = {};
        tablesMap[table].forEach(field => {
          if (oldFields && oldFields[table] && oldFields[table][field.fieldName]) {
            const oldField = oldFields[table][field.fieldName];
            if (oldField) {
              fields[table][field.fieldName] = oldField;
            }
          } else {
            fields[table][field.fieldName] = {
              display: true,
              create_update: true
            };
          }
          if (field.isAutogenerated) {
            fields[table][field.fieldName].create_update = false;
          }
        });
      });
      this.wizardForm.get('entitiesFieldsForFrontend').setValue(fields);
    }
  }

  setModulesValues = () => {
    this.wizardDetails['entityHistory'] = !!this.wizardForm.value['entityHistory'];
    this.wizardDetails['auditTrail'] = !!this.wizardForm.value['auditTrail'];
    this.wizardDetails['caching'] = !!this.wizardForm.value['caching'];
    this.wizardDetails['processManagement'] = !!this.wizardForm.value['processManagement'];
    this.wizardDetails['processAdminApp'] = !!this.wizardForm.value['processAdminApp'];
    this.wizardDetails['scheduler'] = !!this.wizardForm.value['scheduler'];
    this.wizardDetails['emailTemplateBuilder'] = !!this.wizardForm.value['emailTemplateBuilder'];
    this.wizardDetails['reporting'] = !!this.wizardForm.value['reporting'];
    this.wizardDetails['registration'] = !!this.wizardForm.value['registration'];
    this.wizardDetails['internationalization'] = !!this.wizardForm.value['internationalization'];
    this.wizardDetails['emailApi'] = !!this.wizardForm.value['emailApi'];
    this.wizardDetails['documentApi'] = !!this.wizardForm.getRawValue()['documentApi'];
    // this.wizardDetails["testCases"] = !!this.wizardForm.value["testCases"];
    this.wizardDetails['testCases'] = true;
  }

  formActions: any[] = [
    this.submitForm2,
    this.submitForm1,
    this.selectAuthInfo,
    this.setModulesValues,
    this.submitForm3,
    this.submitForm4,
    // this.completeByteFieldMappingStep,
    this.selectDeletedEntities,
    this.selectEntitiesForFrontend,
    this.selectFieldsForFrontend,
  ];

  generateCode() {
    if(this.wizardDetails.emailTemplateBuilder) {
      this.wizardDetails.emailApi = true;
      this.wizardDetails.documentApi = true;
    }
    this.wizardDetails.appId = this.appId;
    if (this.wizardDetails.repositoryName) {
      this.generateCodeGit();
    } else {
      this.generateCodeZip();
    }
  }

  generateCodeGit() {
    // this.setModulesValues();
    this.stepper.next();
    // this.moveStepperNext(7)
    this.editable = false;
    this.generatingApp = true;
    let info = {
      generationInfo: this.wizardDetails,
      gitCompany: this.gitCompany,
      gitProvider: this.gitProvider,
      repositoryName: this.wizardDetails.repositoryName

    }
    this.httpService.post(`${this.apiUrl}/apps/generateCodeOnGit`, info, {}).subscribe(
      (resp) => {
        if (resp.status === 202) {
          this.startCodegenPolling(resp.body, 'git')
        } else {
          this.handleFailedInputStep('You do not have permission to update application!');
        }
      }, err => {
        this.handleFailedInputStep(err);
      }
    );
  }

  handleFailedInputStep(error: string) {
    let task: any = {};
    task.stepName = 'validateInput';
    task.status = 'FAILED'
    task.description = error;
    this.setStepStatus(task, this.codegenSteps);
  }

  generateCodeZip() {
    // this.setModulesValues();
    this.stepper.next();
    // this.moveStepperNext(7)
    this.editable = false;
    this.generatingApp = true;
    this.httpService.post(this.apiUrl + `/apps/generateCode`, this.wizardDetails, {}).subscribe(
      (resp) => {
        if (resp.status === 202) {
          this.startCodegenPolling(resp.body, 'zip')
        } else {
          this.handleFailedInputStep('You do not have permission to update application!');
        }
      }, err => {
        this.handleFailedInputStep(err);
      }
    );
  }

  startCodegenPolling(resp, mode) {
    // this.checkGitCommit();
    this.codegenPolling = interval(3000)
      .pipe(
        startWith(0),
        switchMap(() => this.httpService.get(this.apiUrl + resp.pollingUrl, {}).pipe()
        )).subscribe((res: any) => {
          if (res.status === 200) {
            let task = res.body;
            if (task.status == 'COMPLETED') {

              this.codegenPolling.unsubscribe();
              this.generatedMessage = !this.wizardDetails.upgrade ? 'Congratulations, Your Application has been Generated!' : 'Congratulations, Your Application has been Updated!';
              this.generatedMessage += !this.checkProduction ?
                ` in ${this.wizardDetails.destinationPath}/${this.username}/${this.wizardDetails.name}.` : '.';

              if (this.wizardDetails.upgrade) {
                this.checkGitCommit(task);
              } else {
                this.setStepStatus(task, this.codegenSteps);
                this.generatingApp = false;
              }

              // this.checkGitCommit();
            } else if (task.status == 'FAILED') {
              this.codegenPolling.unsubscribe();
              this.generatingApp = false;
              // this.checkGitCommit();
              // this.generatedMessage = task.description ? task.description : "An internal error occurred while generating application.";
              this.setStepStatus(task, this.codegenSteps);
            } else if (task.status == 'RUNNING') {
              this.setStepStatus(task, this.codegenSteps);
            }
          }
        });
  }

  checkGitCommit(task) {
    this.appService.checkGitCommit(this.wizardDetails.destinationPath + '/' + this.wizardDetails.name).subscribe(response => {
      if (response && response.files) {
        this.conflictFiles = response.files.split("\n");
        task.status = 'FAILED';
        task.subType = 'Conflicts';
        task.description = 'Conflicts occured during merging the application code.';
      }
      this.generatingApp = false;
      this.setStepStatus(task, this.codegenSteps);
    }, err => {
      this.generatingApp = false;
      task.status = 'FAILED';
      task.error = 'An error occurred.';
      this.setStepStatus(task, this.codegenSteps);
    });
  }

  conflictDetails() {
    this.conflictDialogRef = this.dialog.open(ConflictDialogComponent, {
      disableClose: true,
      height: '400px',
      width: '600px',
      data: {
        conflictfiles: this.conflictFiles
      }
    });
  }

  setStepStatus(task, steps) {
    if (task.stepName) {
      let stepIndex = steps.findIndex(st => st.stepName == task.stepName);
      if(task.dataObj) {
        this.statsObj = task.dataObj;
      }
      if (task.status == 'FAILED') {
        steps[stepIndex].status = 'failed';
        steps[stepIndex].icon = this.stepIcons.error;
        steps[stepIndex].class = 'step-failed';
        steps[stepIndex].subType = task.subType;
        steps[stepIndex].error = task.description;
      }
      else if (task.status == 'RUNNING') {
        steps[stepIndex].status = 'running';
        steps[stepIndex].class = 'step-running';
      }
      else if (task.status == 'COMPLETED') {
        steps[stepIndex].status = 'completed';
        steps[stepIndex].icon = this.stepIcons.completed;
        steps[stepIndex].class = 'step-completed';
      }

      for (let i = 0; i < stepIndex; i++) {
        steps[i].status = 'completed';
        steps[i].icon = this.stepIcons.completed;
        steps[i].class = 'step-completed';
      }
    }
  }

  resetReverseMappingSteps() {
    this.reverseMappingSteps.forEach(step => {
      step.error = null;
      step.icon = null;
      step.class = 'step-pending';
      step.status = 'pending';
    })
  }

  downloadFile(data: any) {
    const blob = new Blob([data], { type: 'application/zip' });
    const a = document.createElement('a'),
      fileURL = URL.createObjectURL(blob);

    a.href = fileURL;
    // a.download = this.wizardDetails.name + '.zip';
    a.download = 'test.zip';
    window.document.body.appendChild(a);
    a.click();
    window.document.body.removeChild(a);
    URL.revokeObjectURL(fileURL);
    this.codegenPolling.unsubscribe();
  }

  openSnackBar(message: string, action: string, duration: number) {
    this.snackBarActive = true;
    let snackBarRef = this._snackBar.open(message, action, {
      duration: 0,
      panelClass: 'snackBarColor'
    });

    snackBarRef.afterDismissed().subscribe(() => {
      this.snackBarActive = false;
    });
  }

  callBasicAppInfo() {
    // this.secondStepCompleted = true;
    // this.databaseConnection = true;
    // this.basicAppApiStarted = false;
    // this.tablesAndColumns.updateTables(['a','b']);
    // this.moveStepperNext(3)
    // return;
    // return;
    this.resetReverseMappingSteps();
    this.basicAppApiStarted = true;
    this.httpService.post(this.apiUrl + '/apps', this.wizardDetails, {})
      .pipe(
        // retry(3)
      )
      .subscribe(
        (resp: any) => {
          if (resp.status === 202) {
            this.startPolling(resp.body);
          } else {
            this.reverseMapError = true;
            // this.callBasicAppInfoError(resp, 2);
          }
        },
        error => {
          this.reverseMapError = true;
          // this.callBasicAppInfoError(error, 2);
        }
      );
  }

  reverseMapError = false;
  backFromReverseMappingError() {
    this.reverseMapError = false;
    this.resetTablesAndDescriptiveTables();
    this.moveStepperBack(2);
  }

  callBasicAppInfoError(error: any, stepToMove: number) {
    this.resetTablesAndDescriptiveTables();
    this.openSnackBar((
      error.body) ? error.body.message : error.message,
      'Dismiss',
      this.snackBarDuration
    );
    this.moveStepperBack(stepToMove);
  }

  startPolling(resp: any) {
    this.polling = interval(3000)
      .pipe(
        startWith(0),
        switchMap(() => this.httpService.get(this.apiUrl + resp.pollingUrl, {}).pipe()
        )).subscribe((res: any) => {
          if (res.status === 200) {
            let task = res.body;
            if (task.status == 'COMPLETED') {
              this.databaseConnection = true;
              // this.appId = task.appId;
              this.callTables();
              this.polling.unsubscribe();
              this.setStepStatus(task, this.reverseMappingSteps);
            } else if (task.status == 'FAILED') {
              // this.callBasicAppInfoError({
              //   body: {
              //     message: task.description
              //   }
              // }, 2);
              this.reverseMapError = true;
              this.polling.unsubscribe();
              this.setStepStatus(task, this.reverseMappingSteps);
            } else if (task.status == 'RUNNING') {
              this.setStepStatus(task, this.reverseMappingSteps);
            }
          } else {
            this.reverseMapError = true;
            // this.callBasicAppInfoError({
            //   body: {
            //     message: "Error occurred."
            //   }
            // }, 2);
          }
        });
  }

  callTables() {
    if (this.databaseConnection) {
      this.httpService.post(this.apiUrl + '/apps/tablesWithFields', this.wizardDetails, null)
        .pipe(
          retry(3)
        )
        .subscribe(
          (tableNames) => {
            if (tableNames.status === 200) {
              this.stepper.next();
              // this.moveStepperNext(2);
              this.basicAppApiStarted = false;
              this.tablesAndColumns.updateTables(tableNames.body);
              this.updateByteMappingStep();
              // this.tablesAndColumns.updateTables(tableNames.body);
              if(this.wizardForm.get('secondFormGroup').get('dbInfo').value == 'sample') {
                this.wizardForm.get('authInfoFormGroup').get('authenticationTable').setValue('Users');
                this.wizardForm.get('authInfoFormGroup').get('authenticationTable').updateValueAndValidity();
              }
              this.setDeletedTables();
              if (!this.descTablesAndColumns.tablesFecthed) {
                this.callDescriptiveFields();
              }
            } else {
              this.callTablesError(tableNames, 1);
            }
          },
          error => {
            this.callTablesError(error, 1);
          }
        );
    }
  }
  updateByteMappingStep() {
    let tablesMap={};
    for(let key in this.tablesAndColumns.tablesMap) {
      const fields = this.tablesAndColumns.tablesMap[key].filter(field => field.isByteField);
      if (fields.length > 0) {
        tablesMap[key] = fields;
      }
      // else{
      //   this.hideByteMappingStep(true);
      // }
    }
    if(tablesMap){
      let keys = Object.keys(tablesMap);
      if(keys.length <= 0) {
          this.hideByteMappingStep(false);
      }
      else{
        this.showByteMappingStep();
      }
    }
    else{
      this.hideByteMappingStep(false);
    }  
  }
  callTablesError(error: any, stepToMove: number) {
    this.resetTablesAndDescriptiveTablesOnly();
    this.openSnackBar((
      error.body) ? error.body.message : error.message,
      'Dismiss',
      this.snackBarDuration
    );
    this.moveStepperBack(stepToMove);
  }

  callColumnsByTableName(tableName: any, calledFrom: any) {
    this.httpService.post(this.apiUrl + '/apps/' + tableName + '/fields', this.wizardDetails, null)
      .pipe(
        retry(3)
      )
      .subscribe(
        (columnData) => {
          if (columnData.status === 200 && columnData.body) {
            this.updateColumnsByTableName(columnData.body, calledFrom);
          } else {
            console.log(columnData);
          }
        },
        error => {
          console.log(error);
        }
      );
  }

  setDeletedTables() {
    const tables = this.tablesAndColumns.tablesList;
    if(this.wizardDetails.existingEntities) {
      Object.keys(this.wizardDetails.existingEntities).forEach(table => {
        if(!tables.includes(table)) {
          this.deletedTables.push(table);
        }
      });
    }
  }

  callDescriptiveFields() {
    this.httpService.post(this.apiUrl + '/apps/getRelationshipInfo', this.wizardDetails, null)
      .pipe(
        retry(3)
      )
      .subscribe(
        (res) => {
          if (res.status === 200 && res.body) {
            const relationData: Relationship[] = <Relationship[]>res.body;
            this.tablesAndColumns.relationships = relationData;
            this.tablesAndColumns.relationshipsFetched = true;
            
            this.descFieldTables = [];
            relationData.forEach(relation => {
              if((relation.relationType === "OneToOne" && !relation.isParent) || relation.relationType === "ManyToOne") {   						
                if(!(this.descFieldTables.includes(relation.relationEntity))) {
                  this.descFieldTables.push(relation.relationEntity);
                }
              }
            });

            console.log(this.descFieldTables);

            const mappingStepIndex = this.formActions.indexOf(this.submitForm4);
            if (!this.descFieldTables || this.descFieldTables.length === 0) {
              if(mappingStepIndex > -1) {
                this.formActions.splice(mappingStepIndex, 1);
              }
            } else {
              if(mappingStepIndex == -1) {
                const sf3Index = this.formActions.indexOf(this.submitForm3);
                if(sf3Index > -1) {
                  this.formActions.splice(sf3Index + 1, 0, this.submitForm4);
                } else {
                  this.formActions.splice(4, 0, this.submitForm4);
                }
              }
            }
            this.descTablesAndColumns.updateTables(this.descFieldTables);
            this.tablesAndColumns.relationshipsChange.next();
            this.secondStepCompleted = true;
          } else {
            this.callDescriptiveFieldsError(this.descFieldTables, 2);
          }
        },
        error => {
          this.callDescriptiveFieldsError(error, 2);
        }
      );
  }

  callDescriptiveFieldsError(error: any, stepToMove: number) {
    this.openSnackBar((
      error.body) ? error.body.message : error.message,
      'Dismiss',
      this.snackBarDuration
    );
    this.moveStepperBack(stepToMove);
  }

  callCodeGenerator() {
    this.httpService.post(this.apiUrl + '/apps/generateCode', this.wizardDetails, {}).subscribe(
      (response) => {
        if (response.status === 200 && response.body) {

        } else {
          console.log(response);
        }
      },
      error => {
        console.log(error);
      }
    );
  }

  updateColumnsByTableName(columnData: any, calledFrom: any) {
    if (calledFrom === 'step3') {
      this.tablesAndColumns.updateStepFourColumnsByTableName(columnData);
    } else if (calledFrom === 'step4') {
      this.descTablesAndColumns.updateColumnsByTableName(columnData);
    }
  }

  updateStepCompleteness(isCompleted) {
    this.fourthFormGroup.completed = isCompleted;
  }

  clearAuthFieldMapping() {
    this.wizardDetails.authenticationInfo.authenticationFieldMapping.UserName = '';
    this.wizardDetails.authenticationInfo.authenticationFieldMapping.Password = '';
    this.wizardDetails.authenticationInfo.authenticationFieldMapping.EmailAddress = '';
    this.wizardDetails.authenticationInfo.authenticationFieldMapping.IsActive = '';
    this.wizardDetails.authenticationInfo.authenticationFieldMapping.IsEmailConfirmed = '';
  }

  clearAuthValues() {
    this.wizardDetails.authenticationInfo.authenticationTable = '';
    this.wizardDetails.authenticationInfo.userOnly = 'true';

    this.wizardDetails.authenticationInfo.properties['fastCode.ldap.contextsourceurl'] = '';
    this.wizardDetails.authenticationInfo.properties['fastCode.ldap.usersearchbase'] = '';
    this.wizardDetails.authenticationInfo.properties['fastCode.ldap.usersearchfilter'] = '';
    this.wizardDetails.authenticationInfo.properties['fastCode.ldap.groupsearchbase'] = '';
    this.wizardDetails.authenticationInfo.properties['fastCode.ldap.groupsearchfilter'] = '';
    this.wizardDetails.authenticationInfo.properties['fastCode.ldap.manager.dn'] = '';
    this.wizardDetails.authenticationInfo.properties['fastCode.ldap.manager.password'] = '';
    this.wizardDetails.authenticationInfo.properties['fastCode.ldap.logon.name'] = '';

    this.wizardDetails.authenticationInfo.properties['spring.security.oauth2.client.registration.oidc.client-id'] = '';
    this.wizardDetails.authenticationInfo.properties['spring.security.oauth2.client.provider.oidc.issuer-uri'] = '';
  }

  clearAllValidators() {
    this.wizardForm.get('authInfoFormGroup').get('authenticationTable').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('authenticationTable').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('authenticationTable').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('userOnly').setValue('true');
    this.wizardForm.get('authInfoFormGroup').get('userOnly').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('userOnly').updateValueAndValidity();

    this.wizardForm.get('thirdFormGroup').get('UserName').setValue('');
    this.wizardForm.get('thirdFormGroup').get('UserName').clearValidators();
    this.wizardForm.get('thirdFormGroup').get('UserName').updateValueAndValidity();

    this.wizardForm.get('thirdFormGroup').get('Password').setValue('');
    this.wizardForm.get('thirdFormGroup').get('Password').clearValidators();
    this.wizardForm.get('thirdFormGroup').get('Password').updateValueAndValidity();

    this.wizardForm.get('thirdFormGroup').get('IsActive').setValue('');
    this.wizardForm.get('thirdFormGroup').get('IsActive').clearValidators();
    this.wizardForm.get('thirdFormGroup').get('IsActive').updateValueAndValidity();

    this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').setValue('');
    this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').clearValidators();
    this.wizardForm.get('thirdFormGroup').get('IsEmailConfirmed').updateValueAndValidity();

    this.wizardForm.get('thirdFormGroup').get('EmailAddress').setValue('');
    this.wizardForm.get('thirdFormGroup').get('EmailAddress').clearValidators();
    this.wizardForm.get('thirdFormGroup').get('EmailAddress').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('contextSourceUrl').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('contextSourceUrl').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('contextSourceUrl').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('usersearchbase').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('usersearchbase').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('usersearchbase').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('usersearchfilter').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('usersearchfilter').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('usersearchfilter').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('groupsearchbase').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('groupsearchbase').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('groupsearchbase').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('groupsearchfilter').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('groupsearchfilter').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('groupsearchfilter').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('managerDn').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('managerDn').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('managerDn').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('managerPassword').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('managerPassword').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('managerPassword').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('logonName').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('logonName').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('logonName').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('clientid').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('clientid').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('clientid').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('issueruri').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('issueruri').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('issueruri').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('defaultUsername').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('defaultUsername').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('defaultUsername').updateValueAndValidity();

    this.wizardForm.get('authInfoFormGroup').get('defaultRoleName').setValue('');
    this.wizardForm.get('authInfoFormGroup').get('defaultRoleName').clearValidators();
    this.wizardForm.get('authInfoFormGroup').get('defaultRoleName').updateValueAndValidity();
  }

  duplicateAppValidator = (): AsyncValidatorFn => {
    return (control: AbstractControl): Observable<ValidationErrors> => {
      if (!control.value || !(this.stepperSelectedIndex < 2) || this.wizardForm.get('firstFormGroup').get('upgrade').value) {
        return of(null);
      }
      return this.http.get(environment.apiUrl + `/apps/checkAppNameValidity/${this.workspaceId}/${control.value}`).pipe(
        map((result: boolean) => result ? null : { duplicateApp: true })
      );
    };
  }

  gitRepositoryValidator = (): AsyncValidatorFn => {
    return (control: AbstractControl): Observable<ValidationErrors> => {
      if (!this.githubConfigured || !control.value || this.stepperSelectedIndex != 1 || this.wizardForm.get('firstFormGroup').get('upgrade').value) {
        return of(null);
      }
      const info = {
        repositoryName: control.value,
        gitProvider: this.wizardDetails.gitProvider,
        gitCompany: this.wizardDetails.gitCompany,
        generationInfo: {
          upgrade: this.wizardForm.get('firstFormGroup').get('upgrade').value
        }
      }
      return this.http.post<any>(`${environment.apiUrl}/git/repositoryValidity`, info).pipe(
        map((result: boolean) => result ? null : { invalidRepository: true })
      );
    };
  }

}

export class DestinationPathValidator {
  constructor(
    private appService: AppService
  ) { }

  static createValidator(appService: AppService): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors> => {
      return appService.checkDestination(control.value).pipe(
        map((result: boolean) => result ? null : { destinationPathNotEmpty: true })
      );
    };
  }
}
