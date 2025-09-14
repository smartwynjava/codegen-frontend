import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ReplaySubject } from 'rxjs';
import { AuthenticationService } from 'src/app/core/authentication.service';
import { ServiceService } from 'src/app/provider/service.service';
import { takeUntil } from 'rxjs/operators';
import { ErrorService } from 'projects/fast-code-core/src/public_api';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit, OnDestroy {

  resetForm: FormGroup;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  apiError: any = { show: false, msg: '' };
  disabled: any = false;
  linkSent: boolean = false;


  returnUrl: string = 'fastcode';

  constructor(
    private service: ServiceService,
    private authenticationService: AuthenticationService,
    private errorService: ErrorService,
  ) { }

  ngOnInit() {
    this.form();
  }

  form() {
    this.resetForm = new FormGroup({
      email: new FormControl('')
    });
  }

  forgotPassword() {

    this.disabled = true;
    if (this.resetForm.invalid) {
      this.disabled = false;
      this.service.addAnimation('login-btn', 'animated shake');
      return;
    }

    this.authenticationService.forgotPassword(this.resetForm.value.email)
    .pipe(takeUntil(this.destroyed$))
      .subscribe(
        data => {
          this.linkSent = true;
        },
        error => {
          this.disabled = false;
          this.errorService.showError(error);
        });
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }

}
