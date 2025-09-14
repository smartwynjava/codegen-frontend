import { Component, OnInit } from '@angular/core';
import { ILogin } from './ilogin';
import { ActivatedRoute, Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators, ValidationErrors, ValidatorFn } from '@angular/forms';
import { AuthenticationService } from 'src/app/core/authentication.service';
import { environment } from 'src/environments/environment';
import { RegisterService } from '../register/register.service';
import { ErrorService } from 'projects/fast-code-core/src/public_api';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  itemForm: FormGroup;
  errorMessage = '';
  iLogin: ILogin = {} as ILogin;
  loading = false;
  submitted = false;
  returnUrl: string = 'dashboard';
  authType: string = environment.authType;
  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    public authenticationService: AuthenticationService,
    public registerService: RegisterService,
    public errorService: ErrorService,
  ) { }

  ngOnInit() {
    if (this.authType != "oidc") {
      if (this.route.snapshot.queryParams) {
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'fastcode';
      }

      if (this.authenticationService.token) {
        if (!this.authenticationService.isTokenExpired()) {
          this.router.navigate([this.returnUrl]);
          return;
        }
        else {
          this.authenticationService.logout();
        }
      }
      this.itemForm = this.formBuilder.group({

        userName: ['', Validators.required],
        password: ['', Validators.required],
        // tenant: ['', Validators.required],

      }, { validators: this.validateEmailAndPassword });
    }
  }

  // convenience getter for easy access to form fields
  get f() { return this.itemForm.controls; }
  validateEmailAndPassword: ValidatorFn = (control: FormGroup): ValidationErrors | null => {
    const name = control.get('userName');
    const alterEgo = control.get('password');
    return null;
  };

  onSubmit() {
    if(this.authType == "oidc"){
      this.authenticationService.login(null);
      return;
    }
    this.submitted = true;

    this.iLogin.userName = this.itemForm.value.userName;
    this.iLogin.password = this.itemForm.value.password;
    // this.iLogin.tenant = this.itemForm.value.tenant;

    this.loading = true;
    this.authenticationService.login(this.iLogin)
      // .pipe(first())
      .subscribe(
        res => {
          this.loading = false;
          if (res.status === 'EmailNotConfirmed') {
            this.itemForm.setErrors({ emailNotConfirmedError: true });
          } else {
            this.router.navigate([this.returnUrl]);
          }
        },
        error => {
          // this.itemForm.controls['password'].setErrors({'incorrect': true});
          this.itemForm.setErrors({ passwordUserNameError: true });
          this.loading = false;
          // this.global.isAuthenticated = true;
        });
  }
  onBack(): void {
    this.router.navigate(['/']);
  }

  resendConfirmation() {
    this.registerService
      .resendVerificationEmail(this.itemForm.get(['userName']).value, location.origin)
      .subscribe((res) => {
        this.errorService.showError('Verification link sent. Check your email.');
      });
  }

}