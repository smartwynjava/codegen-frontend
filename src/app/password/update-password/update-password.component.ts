import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Validators, FormGroup, FormBuilder, ValidatorFn, ValidationErrors, AbstractControl } from '@angular/forms';
import { ReplaySubject } from 'rxjs';
import { AuthenticationService } from 'src/app/core/authentication.service';
import { takeUntil } from 'rxjs/operators';
import { ErrorService } from 'projects/fast-code-core/src/public_api';

@Component({
  selector: 'app-update-password',
  templateUrl: './update-password.component.html',
  styleUrls: ['./update-password.component.scss']
})
export class UpdatePasswordComponent implements OnInit {

  updatePasswordForm: FormGroup;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  apiError: any = { show: false, msg: '' };
  disabled: any = false;
  passwordUpdated: boolean = false;
  constructor(
    private activatedRoute: ActivatedRoute,
    public formBuilder: FormBuilder,
    private authService: AuthenticationService,
    private errorService: ErrorService
  ) { }

  ngOnInit() {
    this.setForm();
  }

  setForm() {
    this.updatePasswordForm = this.formBuilder.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    }, {validators: this.samePasswordValidator});
  }

  samePasswordValidator = (control: FormGroup): { [key: string]: any } | null => {
    console.log(control);
    // return { samePassword: { value: control.value } };
    return (control.get('oldPassword').value === control.get('newPassword').value) ?
      { samePassword: { value: control.value } } : null;
  }

  updatePassword() {

    this.disabled = true;
    this.authService.updatePassword(this.updatePasswordForm.value)
      .pipe(takeUntil(this.destroyed$))
      .subscribe(
        data => {
          this.passwordUpdated = true;
        },
        error => {
          this.disabled = false;
          this.apiError = { show: true, msg: error };
          this.errorService.showError(error);
        });
  }

}
