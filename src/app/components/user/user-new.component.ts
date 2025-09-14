import { Component, OnInit, Inject } from '@angular/core';
import { UserService } from './user.service';
import { IUser } from './iuser';

import { ActivatedRoute, Router } from "@angular/router";
import { FormBuilder, Validators } from '@angular/forms';
import { Globals, BaseNewComponent, PickerDialogService, ErrorService } from 'projects/fast-code-core/src/public_api';
import { MatDialogRef, MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { GlobalPermissionService } from 'src/app/core/global-permission.service';
import { RoleService } from 'src/app/components/role/role.service';


@Component({
  selector: 'app-user-new',
  templateUrl: './user-new.component.html',
  styleUrls: ['./user-new.component.scss']
})
export class UserNewComponent extends BaseNewComponent<IUser> implements OnInit {

  title: string = "New User";
  constructor(
    public formBuilder: FormBuilder,
    public router: Router,
    public route: ActivatedRoute,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<UserNewComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public global: Globals,
    public pickerDialogService: PickerDialogService,
    public dataService: UserService,
    public errorService: ErrorService,
    public globalPermissionService: GlobalPermissionService,
    public roleService: RoleService,
  ) {
    super(formBuilder, router, route, dialog, dialogRef, data, global, pickerDialogService, dataService, errorService);
  }

  ngOnInit() {
    this.entityName = 'User';
    this.setAssociations();
    super.ngOnInit();
    this.setForm();
    this.checkPassedData();
    this.setPickerSearchListener();
  }

  setForm() {
    this.itemForm = this.formBuilder.group({
      emailAddress: ['', [Validators.required, Validators.email]],
      firstName: ['', Validators.required],
      isActive: [false],
      lastName: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      phoneNumber: [''],
      userName: ['', Validators.required],
      githubUsername : [''],
      gitlabUsername : [''],
    });
  }

  setAssociations() {

    this.associations = [
    ];
    this.parentAssociations = this.associations.filter(association => {
      return (!association.isParent);
    });

  }

}
