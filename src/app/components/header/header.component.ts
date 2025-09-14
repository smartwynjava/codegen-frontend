import { Component, OnInit, OnDestroy } from "@angular/core";
import { ServiceService } from "../../provider/service.service";
import { Router, ActivatedRoute } from '@angular/router';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FormGroup, FormControl, Validators } from '@angular/forms';

declare var $: any;

@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"]
})
export class HeaderComponent implements OnInit, OnDestroy {

  currentRouter: any = "";
  response: any;
  html: any = '';
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  projectSettingForm: FormGroup = new FormGroup({
    projectName: new FormControl('', [Validators.required, Validators.maxLength(30), Validators.minLength(2)]),
    description: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(1000)])
  });
  paramData: any = {};
  disabled: any = false;
  currentPageData: any;

  constructor(
    private service: ServiceService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    this.service.currentRouter.subscribe(router => {
      this.currentRouter = router.split('/')[2];
    });
    this.getParamData();
  }

  getParamData() {
    let unsubscriber = this.activatedRoute.params.subscribe(param => {
      this.paramData = param;
    });
    unsubscriber.unsubscribe();
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }

}
