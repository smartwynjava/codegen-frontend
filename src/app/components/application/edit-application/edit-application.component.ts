import { Component, OnInit, Inject } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { MatDialogRef, MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { ApplicationService } from '../application.service';
import { IApplication } from '../iapplication';
import { BaseDetailsComponent, Globals, PickerDialogService, ErrorService } from 'projects/fast-code-core/src/public_api';
import { GlobalPermissionService } from 'src/app/core/global-permission.service';


@Component({
  selector: 'app-edit-application',
  templateUrl: './edit-application.component.html',
  styleUrls: ['./edit-application.component.scss']
})
export class EditApplicationComponent extends BaseDetailsComponent<IApplication> implements OnInit {

  title: string = 'Edit Application';
	parentUrl: string = 'application';
	//roles: IRole[];  
	constructor(
		public formBuilder: FormBuilder,
		public router: Router,
		public route: ActivatedRoute,
		public dialog: MatDialog,
		public global: Globals,
		public dataService: ApplicationService,
		public pickerDialogService: PickerDialogService,
		public errorService: ErrorService,
		public globalPermissionService: GlobalPermissionService,
		@Inject(MAT_DIALOG_DATA) public data: any,
		public dialogRef: MatDialogRef<EditApplicationComponent>
	) {
		super(formBuilder, router, route, dialog, global, pickerDialogService, dataService, errorService);
	}

	ngOnInit() {
		this.entityName = 'Application';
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

	onItemFetched(item: IApplication) {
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
