import { Component, OnInit, OnDestroy, Input, SimpleChanges, OnChanges } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ServiceService } from '../../provider/service.service';
import { EndPoints } from '../../provider/endPoints';
import { ReplaySubject, Observable } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { IWorkspace } from 'src/app/components/workspace/index';
import { ApplicationService } from './application.service';
import { ISearchField, operatorType, ErrorService, PickerDialogService, ConfirmDialogComponent } from 'projects/fast-code-core/src/public_api';
import { GlobalPermissionService } from 'src/app/core/global-permission.service';
import { UserService, IUser } from 'src/app/components/user/index';
import { IApplication } from './iapplication';
import { PERMISSIONS } from 'src/app/constants';
import { AuthenticationService } from 'src/app/core/authentication.service';
import { EditApplicationComponent } from './edit-application/edit-application.component';
import { HttpService } from '../wizard/http.service';
import { environment } from 'src/environments/environment';

declare var $: any;

@Component({
  selector: 'fc-application',
  templateUrl: './application.component.html',
  styleUrls: ['./application.component.scss']
})
export class ApplicationComponent implements OnInit, OnDestroy, OnChanges {

  @Input() workspace: IWorkspace;
  addProjectForm: FormGroup;
  invalidForm: any = false;
  applications: any = [];
  selectedProjectData: any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  dialogRef: MatDialogRef<any>;
  deleteDialogRef: MatDialogRef<ConfirmDialogComponent>;
  isCreatePermission: Boolean = false;
  isGrantAccessPermission: Boolean = false;
  isRevokeAccessPermission: Boolean = false;

  selectedApplication: IApplication;

  loading: Boolean = true;

  constructor(
    private service: ServiceService,
    private endPoints: EndPoints,
    private router: Router,
    private applicationService: ApplicationService,
    private dialog: MatDialog,
    private globalPermissionService: GlobalPermissionService,
    private authenticationService: AuthenticationService,
    private userService: UserService,
    private errorService: ErrorService,
    private pickerDialogService: PickerDialogService,
    private httpService: HttpService,
  ) { }

  ngOnInit() {}

  getApplicationList() {
    this.isGrantAccessPermission = this.globalPermissionService.hasPermission(PERMISSIONS.GRANT_APPLICATIONUSER_ACCESS);
    this.isRevokeAccessPermission = this.globalPermissionService.hasPermission(PERMISSIONS.REVOKE_APPLICATIONUSER_ACCESS);
    // this.applicationService.getAssociations("workspaces", this.workspace.id);
    this.loading = true;
    this.applicationService.getAssociations("workspace", this.workspace.id, [], 0, 10000).pipe(takeUntil(this.destroyed$)).subscribe(applications => {
      this.loading = false;
      this.applications = applications;
    }, error => {
      this.loading = false;
      this.errorService.showError("Error occurred while fetching applications!");
    });
    // this.service.getApi(this.endPoints.endPointObj.getApplicationList,null).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   if (success.status === 200) {
    //     this.applications = success.body;
    //   } else {
    //     this.applications = [];
    //   }
    // }, error => {
    //   this.applications = [];
    // });
  }

  hasDeleteAppPermission(app: IApplication) {
    return (
        (
          this.authenticationService.getLoggedinUserId() === app.creatorId &&
          this.globalPermissionService.hasPermission(PERMISSIONS.DELETE_CREATED_APP)
        ) ||
        (
          this.authenticationService.getLoggedinUserId() !== app.creatorId &&
          this.globalPermissionService.hasPermission(PERMISSIONS.DELETE_ASSIGNED_APP)
        ) ||
        this.globalPermissionService.hasPermission(PERMISSIONS.DELETE_NON_CREATED_NON_ASSIGNED_APP)
      );
  }

  hasEditAppPermission(app: IApplication) {
    return (
      (
        this.authenticationService.getLoggedinUserId() === app.creatorId &&
        this.globalPermissionService.hasPermission(PERMISSIONS.EDIT_CREATED_APP)
      ) ||
      (
        this.authenticationService.getLoggedinUserId() !== app.creatorId &&
        this.globalPermissionService.hasPermission(PERMISSIONS.EDIT_ASSIGNED_APP)
      ) ||
      this.globalPermissionService.hasPermission(PERMISSIONS.EDIT_NON_CREATED_NON_ASSIGNED_APP)
    );
  }
  hasUpdateAppPermission(app: IApplication) {
    return (
      (
        this.authenticationService.getLoggedinUserId() === app.creatorId &&
        this.globalPermissionService.hasPermission(PERMISSIONS.UPDATE_CREATED_APP)
      ) ||
      (
        this.authenticationService.getLoggedinUserId() !== app.creatorId &&
        this.globalPermissionService.hasPermission(PERMISSIONS.UPDATE_ASSIGNED_APP)
      ) ||
      this.globalPermissionService.hasPermission(PERMISSIONS.UPDATE_NON_CREATED_NON_ASSIGNED_APP)
    );
  }

  openDeleteProjectModal(application) {
    this.selectedApplication = application;
    $('#delete-project').modal({ backdrop: 'static', keyboard: false });
  }

  downloadApplication(application: IApplication) {
    this.errorService.showError('Application is downloading...');
    this.httpService.downloadFile(environment.apiUrl + `/apps/${application.id}/downloadApplication`, {}).subscribe(data => {
      this.downloadFile(data, application);
    }, error => {
      this.errorService.showError('Failed to downlaod the app');
    });
  }

  downloadFile(data: any, application: IApplication) {
    const blob = new Blob([data], { type: 'application/zip' });
    const a = document.createElement('a');
    const fileURL = URL.createObjectURL(blob);

    a.href = fileURL;
    // a.download = this.wizardDetails.name + '.zip';
    a.download = application.name + '.zip';
    window.document.body.appendChild(a);
    a.click();
    window.document.body.removeChild(a);
    URL.revokeObjectURL(fileURL);
  }

  isDownloadLinkValid(application: IApplication) {
    const d = new Date();
    const cd = new Date(application.createdDate);
    cd.setHours(cd.getHours() + 8);
    if(cd < d) {
      return false;
    }
    return true;
  }


  /**
   * Calls service method to delete item.
   * @param item Item to be deleted.
   */
  deleteItem(item: IApplication, action: any) {
    this.applicationService.deleteApp(item.id, action).subscribe(result => {
      let r = result;
      const index: number = this.applications.findIndex(x => item.id == x.id);
      if (index !== -1) {
        this.applications.splice(index, 1);
        this.applications = [...this.applications];
        this.service.openSnackBar('Application deleted successfully!', 'close');
      }
    }, error => {
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    });
  }
  /**
   * Prompts user to confirm delete action.
   * @param item Item to be deleted.
   */
  delete(item: IApplication): void {
    this.deleteDialogRef = this.dialog.open(ConfirmDialogComponent, {
      disableClose: true,
      data: {
        confirmationType: "delete",
        localDeleteOpt: !environment.production,
        gitDeleteOpt: !!item.repositoryName,
        message: "Are you sure you want to delete this application?"
      }
    });

    this.deleteDialogRef.afterClosed().subscribe(action => {
      if (action && action.delete) {
       this.deleteItem(item, action);
      }
    });
  }

  editDetails(application: IApplication){
    this.dialogRef = this.dialog.open(EditApplicationComponent, {
      disableClose: true,
      maxWidth: "none",
      panelClass: "fc-modal-dialog",
      data: {id: application.id}
    });
    this.dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getApplicationList();
      }
    });
  }

  upgradeApplication(application: IApplication){
    this.router.navigate([`/fastcode/create-app/${this.workspace.id}`], {queryParams: {appId: application.id}})
  }

  openUserDialog(title: string) {
    this.dialogRef = this.pickerDialogService.open({
      Title: title,
      DisplayField: "userName",
      IsSingleSelection: false
    });
    this.dialogRef.componentInstance.onScroll.subscribe(() => {
      this.onPickerScroll();
    });
    this.dialogRef.componentInstance.onSearch.subscribe((search) => {
      this.onPickerSearch(search);
    })
  }

  grantAccess(application) {
    this.selectedApplication = application;
    this.isGrantAccessDialog = true;
    this.initializePickerPageInfo();
    this.openUserDialog("Select users to grant access");

    this.userService.getAvailableUsers(
      "apps",
      this.selectedApplication.id,
      this.searchValuePicker,
      this.currentPickerPage * this.pickerPageSize,
      this.pickerPageSize).pipe(takeUntil(this.destroyed$)).subscribe(items => {
        this.dialogRef.componentInstance.items = items;
        this.updatePickerPageInfo(items);
        this.isLoadingPickerResults = false;
      });

    this.dialogRef.afterClosed().subscribe((data: IUser[]) => {
      if (data) {
        this.applicationService.grantAccess(this.selectedApplication.id, data.map(user => user.id)).subscribe(data => {
          console.log("users added to workspace");
        });
      }
    });
  }

  revokeAccess(application: IApplication) {
    this.selectedApplication = application;
    this.isGrantAccessDialog = true;
    this.initializePickerPageInfo();
    this.openUserDialog("Select users to revoke their access");

    this.userService.getUsers(
      "apps",
      this.selectedApplication.id,
      this.searchValuePicker,
      this.currentPickerPage * this.pickerPageSize,
      this.pickerPageSize).pipe(takeUntil(this.destroyed$)).subscribe(items => {
        this.dialogRef.componentInstance.items = items;
        this.updatePickerPageInfo(items);
        this.isLoadingPickerResults = false;
      });

    this.dialogRef.afterClosed().subscribe((data: IUser[]) => {
      if (data) {
        this.applicationService.revokeAccess(this.selectedApplication.id, data.map(user => user.id)).subscribe(data => {
          console.log("users added to application");
        })
      }
    });
  }

  isLoadingPickerResults = true;

  currentPickerPage: number;
  pickerPageSize: number;
  lastProcessedOffsetPicker: number;
  hasMoreRecordsPicker: boolean;

  searchValuePicker: string = "";
  pickerItemsObservable: Observable<any>;
  isGrantAccessDialog: Boolean = false;

  /**
   * Initializes/Resets paging information of data list
   * of association showing in autocomplete options.
   */
  initializePickerPageInfo() {
    this.hasMoreRecordsPicker = true;
    this.pickerPageSize = 5;
    this.lastProcessedOffsetPicker = -1;
    this.currentPickerPage = 0;
  }

  /**
   * Manages paging for virtual scrolling for data list
   * of association showing in autocomplete options.
   * @param data Item data from the last service call.
   */
  updatePickerPageInfo(data) {
    if (data.length > 0) {
      this.currentPickerPage++;
      this.lastProcessedOffsetPicker += data.length;
    }
    else {
      this.hasMoreRecordsPicker = false;
    }
  }

  /**
 * Loads more data of given association when
 * list is scrolled to the bottom (virtual scrolling).
 * @param association
 */
  onPickerScroll() {
    let existingData = this.dialogRef.componentInstance.items;
    if (!this.isLoadingPickerResults && this.hasMoreRecordsPicker && this.lastProcessedOffsetPicker < existingData.length) {
      this.isLoadingPickerResults = true;
      let userObs: Observable<IUser[]>;
      if (this.isGrantAccessDialog) {
        userObs = this.userService.getAvailableUsers(
          "apps",
          this.selectedApplication.id,
          this.searchValuePicker,
          this.currentPickerPage * this.pickerPageSize,
          this.pickerPageSize
        )
      } else {
        userObs = this.userService.getUsers(
          "apps",
          this.selectedApplication.id,
          this.searchValuePicker,
          this.currentPickerPage * this.pickerPageSize,
          this.pickerPageSize
        )
      }
      userObs.pipe(takeUntil(this.destroyed$)).subscribe(
        items => {
          this.isLoadingPickerResults = false;
          this.dialogRef.componentInstance.items = this.dialogRef.componentInstance.items.concat(items);
          this.updatePickerPageInfo(items);
        },
        error => {
          this.errorService.showError("An error occured while fetching more results");
        }
      );
    }
  }

  /**
   * Loads the data meeting given criteria of given association.
   * @param searchValue Filters to be applied.
   * @param association
   */
  onPickerSearch(searchValue: string) {
    this.initializePickerPageInfo()
    this.searchValuePicker = searchValue;

    if (this.isGrantAccessDialog) {
      this.userService.getAvailableUsers(
        "apps",
        this.selectedApplication.id,
        this.searchValuePicker,
        this.currentPickerPage * this.pickerPageSize,
        this.pickerPageSize
      ).pipe(takeUntil(this.destroyed$)).subscribe(items => {
        this.dialogRef.componentInstance.items = items;
        this.updatePickerPageInfo(items);
        this.isLoadingPickerResults = false;
      });
    }
    else if (!this.isGrantAccessDialog) {
      this.userService.getUsers(
        "apps",
        this.selectedApplication.id,
        this.searchValuePicker,
        this.currentPickerPage * this.pickerPageSize,
        this.pickerPageSize
      ).pipe(takeUntil(this.destroyed$)).subscribe(items => {
        this.dialogRef.componentInstance.items = items;
        this.updatePickerPageInfo(items);
        this.isLoadingPickerResults = false;
      });
    }
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges) {
    this.ngOnInit();
    for (let propName in changes) {
      if (propName === 'workspace') {
        if (this.workspace) {
          this.getApplicationList();
        }
      }
    }
    console.log('Current workspace :', this.workspace);
  }
}
