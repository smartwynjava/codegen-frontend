import { Component, OnInit, Inject } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { MatDialogRef, MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { WorkspaceService } from './workspace.service';
import { IWorkspace } from './iworkspace';
import { BaseDetailsComponent, Globals, PickerDialogService, ErrorService } from 'projects/fast-code-core/src/public_api';


import { GlobalPermissionService } from 'src/app/core/global-permission.service';

@Component({
	selector: 'app-workspace-details',
	templateUrl: './workspace-details.component.html',
	styleUrls: ['./workspace-details.component.scss']
})
export class WorkspaceDetailsComponent extends BaseDetailsComponent<IWorkspace> implements OnInit {
	title: string = 'Edit Workspace';
	parentUrl: string = 'workspace';
	//roles: IRole[];  
	constructor(
		public formBuilder: FormBuilder,
		public router: Router,
		public route: ActivatedRoute,
		public dialog: MatDialog,
		public global: Globals,
		public dataService: WorkspaceService,
		public pickerDialogService: PickerDialogService,
		public errorService: ErrorService,
		public globalPermissionService: GlobalPermissionService,
		@Inject(MAT_DIALOG_DATA) public data: any,
		public dialogRef: MatDialogRef<WorkspaceDetailsComponent>
	) {
		super(formBuilder, router, route, dialog, global, pickerDialogService, dataService, errorService);
	}

	ngOnInit() {
		this.entityName = 'Workspace';
		super.ngOnInit();
		this.setForm();
		this.idParam = this.data.id;
		this.getItem();
	}

	setForm() {
		this.itemForm = this.formBuilder.group({
			id: ['', Validators.required],
			name: ['', Validators.required],
			description: ['']

		});

	}

	onItemFetched(item: IWorkspace) {
		this.item = item;
		this.itemForm.patchValue(item);
	}

	  /**
   * Gets data from item form and calls
   * service method to update the item.
   */
  onSubmit() {
    if (this.itemForm.invalid) {
      return;
    }

    this.submitted = true;
    this.loading = true;
    this.dataService.update(this.itemForm.getRawValue(), this.idParam)
      .pipe(first())
      .subscribe(
        data => {
          this.loading = false;
          this.dialogRef.close(data);
        },
        error => {
          this.errorService.showError("Error Occured while updating");
					this.loading = false;
					this.dialogRef.close(null);
        });
  }


	onCancel(): void {
    this.dialogRef.close(null);
  }
}
