import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ServiceService } from '../../provider/service.service';
import { EndPoints } from '../../provider/endPoints';
import { ReplaySubject, Subscription, Observable } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Router } from '@angular/router';
import { Globals, PickerDialogService, ISearchField, ErrorService, operatorType, ConfirmDialogComponent } from 'projects/fast-code-core/src/public_api';
import { WorkspaceService, IWorkspace, WorkspaceNewComponent, WorkspaceDetailsComponent } from '../workspace/index';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { GlobalPermissionService } from 'src/app/core/global-permission.service';
import { UserService, IUser } from '../user/index';
import { PERMISSIONS } from "src/app/constants";
// import { isWorker } from 'cluster';

declare var $: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  addProjectForm: FormGroup;
  invalidForm: any = false;
  projectList: any = [];
  selectedProjectData: any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);


  isMediumDeviceOrLess: boolean;
  showList: boolean = false;
  listFlexWidth = 25;
  detailsFlexWidth = 75;

  workspaces: IWorkspace[] = [];
  selectedWorkspace: IWorkspace;

  workspaceSub: Subscription;

  dialogRef: MatDialogRef<any>;
  deleteDialogRef: MatDialogRef<ConfirmDialogComponent>;
  isCreatePermission: Boolean = false;
  isCreateAppPermission: Boolean = false;
  isAssignUserPermission: Boolean = false;
  isRemoveUserPermission: Boolean = false;
  isAddUserDialog: Boolean = false;

  loading = false;

  constructor(
    private router: Router,
    private global: Globals,
    private workspaceService: WorkspaceService,
    private dialog: MatDialog,
    private globalPermissionService: GlobalPermissionService,
    private userService: UserService,
    private errorService: ErrorService,
    private pickerDialogService: PickerDialogService,
    private service: ServiceService

  ) { }

  ngOnInit() {
    this.getWorkspaces();
    this.manageScreenResizing();
    this.isCreatePermission = this.globalPermissionService.hasPermission(PERMISSIONS.WORKSPACE_CREATE);
    this.isAssignUserPermission = this.globalPermissionService.hasPermission(PERMISSIONS.ASSIGN_WORKSPACEUSER);
    this.isRemoveUserPermission = this.globalPermissionService.hasPermission(PERMISSIONS.REMOVE_WORKSPACEUSER);

  }

  getWorkspaces() {
    // this.workspaces = [
    //   {
    //     name: "workspace1",
    //     id: 1,
    //     createdDate: new Date(),
    //     description: "Description of first workspace"
    //   },
    //   {
    //     name: "workspace2",
    //     id: 2,
    //     createdDate: new Date(),
    //     description: "Description of descond workspace"
    //   }
    // ]
    // this.selectedWorkspace = this.workspaces[0];
    this.loading = true;
    this.workspaceSub = this.workspaceService.getAll().pipe(takeUntil(this.destroyed$)).subscribe(workspaces => {
      this.loading = false;
      this.workspaces = workspaces;
      if (this.workspaces.length > 0) {
        this.selectWorkspace(this.workspaces[0]);
      }
    }, err => {
      this.loading = false;
      this.errorService.showError("Error occurred while fetching workspaces!");
    })
  }

  manageScreenResizing() {
    this.global.isMediumDeviceOrLess$.subscribe(value => {
      this.isMediumDeviceOrLess = value;
      if (this.isMediumDeviceOrLess) {
        this.listFlexWidth = 100;
        this.detailsFlexWidth = 100;
      }
      else {
        this.listFlexWidth = 25;
        this.detailsFlexWidth = 75;
      }

    });
  }

  selectWorkspace(workspace: IWorkspace) {
    this.selectedWorkspace = workspace;
    this.isCreateAppPermission = this.globalPermissionService.hasPermission(PERMISSIONS.CREATE_APP);
    this.showList = false;
  }

  /**
   * Opens a modal dialog to create new workspace
   */
  addNew() {
    this.dialogRef = this.dialog.open(WorkspaceNewComponent, {
      disableClose: true,
      maxWidth: "none",
      panelClass: "fc-modal-dialog"
    });
    this.dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getWorkspaces();
      }
    });

  }

  /**
 * Calls service method to delete item.
 * @param item Item to be deleted.
 */
  deleteItem(item: IWorkspace) {
    this.workspaceService.delete(item.id).subscribe(result => {
      let r = result;
      const index: number = this.workspaces.findIndex(x => item.id == x.id);
      if (index !== -1) {
        this.workspaces.splice(index, 1);
        this.workspaces = [...this.workspaces];
        this.service.openSnackBar('Workspace deleted successfully!', 'close');
      }
    }, error => {
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    });
  }
  /**
   * Prompts user to confirm delete action.
   * @param item Item to be deleted.
   */
  delete(item: IWorkspace): void {
    this.deleteDialogRef = this.dialog.open(ConfirmDialogComponent, {
      disableClose: true,
      data: {
        confirmationType: "delete"
      }
    });

    this.deleteDialogRef.afterClosed().subscribe(action => {
      if (action) {
        this.deleteItem(item);
      }
    });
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

  removeUsers() {
    this.isAddUserDialog = false;
    this.initializePickerPageInfo();
    this.userService.getUsers(
      "workspace",
      this.selectedWorkspace.id,
      this.searchValuePicker,
      this.currentPickerPage * this.pickerPageSize,
      this.pickerPageSize).pipe(takeUntil(this.destroyed$)).subscribe(items => {
        this.dialogRef.componentInstance.items = items;
        this.updatePickerPageInfo(items);
        this.isLoadingPickerResults = false;
      });
    this.openUserDialog("Select users to remove from workspace");
    this.dialogRef.afterClosed().subscribe((data: IUser[]) => {
      if (data) {
        this.workspaceService.removeUsers(this.selectedWorkspace.id, data.map(user => user.id)).subscribe(data => {
          console.log("users added to workspace");
        })
      }
    });
  }

  addUsers() {
    this.isAddUserDialog = true;
    this.initializePickerPageInfo();
    this.userService.getAvailableUsers(
      "workspace",
      this.selectedWorkspace.id,
      this.searchValuePicker,
      this.currentPickerPage * this.pickerPageSize,
      this.pickerPageSize).pipe(takeUntil(this.destroyed$)).subscribe(items => {
        this.dialogRef.componentInstance.items = items;
        this.updatePickerPageInfo(items);
        this.isLoadingPickerResults = false;
      });

    this.openUserDialog("Select users to add to workspace");
    this.dialogRef.afterClosed().subscribe((data: IUser[]) => {
      if (data) {
        this.workspaceService.addUsers(this.selectedWorkspace.id, data.map(user => user.id)).subscribe(data => {
          console.log("users added to workspace");
        })
      }
    });
  }

  editDetails(workspace: IWorkspace){
    this.dialogRef = this.dialog.open(WorkspaceDetailsComponent, {
      disableClose: true,
      maxWidth: "none",
      panelClass: "fc-modal-dialog",
      data: {id: workspace.id}
    });
    this.dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getWorkspaces();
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
      if (this.isAddUserDialog) {
        userObs = this.userService.getAvailableUsers(
          "workspace",
          this.selectedWorkspace.id,
          this.searchValuePicker,
          this.currentPickerPage * this.pickerPageSize,
          this.pickerPageSize
        )
      } else {
        userObs = this.userService.getUsers(
          "workspace",
          this.selectedWorkspace.id,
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

    if (this.isAddUserDialog) {
      this.userService.getAvailableUsers(
        "workspace",
        this.selectedWorkspace.id,
        this.searchValuePicker,
        this.currentPickerPage * this.pickerPageSize,
        this.pickerPageSize
      ).pipe(takeUntil(this.destroyed$)).subscribe(items => {
        this.dialogRef.componentInstance.items = items;
        this.updatePickerPageInfo(items);
        this.isLoadingPickerResults = false;
      });
    }
    else if (!this.isAddUserDialog) {
      this.userService.getUsers(
        "workspace",
        this.selectedWorkspace.id,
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
}
