import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { ReplaySubject } from 'rxjs';
import { AuthenticationService } from 'src/app/core/authentication.service';
import { ServiceService } from 'src/app/provider/service.service';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent implements OnInit {

  resetToken: string;
  resetForm: FormGroup;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  apiError: any = { show: false, msg: '' };
  disabled: any = false;
  passwordUpdated: boolean = false;
  constructor(
    private activatedRoute: ActivatedRoute,
    public formBuilder: FormBuilder,
    private authService: AuthenticationService,
    private service: ServiceService
  ) { }

  ngOnInit() {
    this.resetToken = this.activatedRoute.snapshot.queryParamMap.get("token");
    this.setForm();
  }

  setForm() {
    this.resetForm = this.formBuilder.group({
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    });
  }

  resetPassword() {

    this.disabled = true;
    if (this.resetForm.invalid) {
      this.disabled = false;
      this.service.addAnimation('login-btn', 'animated shake');
      return;
    }
    let data = {
      password: this.resetForm.value.password,
      token: this.resetToken
    }


    this.authService.resetPassword(data)
      .pipe(takeUntil(this.destroyed$))
      .subscribe(
        data => {
          this.passwordUpdated = true;
        },
        error => {
          this.disabled = false;
          this.apiError = { show: true, msg: error };
          this.service.addAnimation('login-btn', 'animated shake');
          setTimeout(() => {
            this.service.addAnimation('signup-error', 'animated flash');
          }, 500);
          this.hideApiError();
        });
  }

  hideApiError() {
    setTimeout(() => {
      this.apiError = { show: false, msg: '' };
    }, 4000);
  }

}
