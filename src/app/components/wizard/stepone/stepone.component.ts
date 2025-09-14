import { Component, OnInit, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators, AsyncValidatorFn, ValidationErrors, AbstractControl } from '@angular/forms';
import { JhiGitProviderComponent } from '../git-provider/git-provider.component';
import { AppService } from '../app.service';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { MatStepper } from '@angular/material/stepper';

@Component({
  selector: 'app-stepone',
  templateUrl: './stepone.component.html',
  styleUrls: ['./stepone.component.scss']
})
export class SteponeComponent implements OnInit {

  @Input() stepperForm: FormGroup;
  @Input() currentIndex: number;
  @Input() checkProduction: Boolean;

  @Output() sharedData = new EventEmitter<any>();
  @Output() configureGitEvent = new EventEmitter<any>();
  @Output() submitFirstForm = new EventEmitter();

  @ViewChild(JhiGitProviderComponent, { static: false }) gitProviderComponent: JhiGitProviderComponent;


  @Input() gitData: any;
  selectedGitProvider: any;
  selectedGitCompany: any;

  constructor(private appService: AppService, private http: HttpClient) { }

  firstFormGroup: any;
  ngOnInit() {
    this.firstFormGroup = this.stepperForm.get('firstFormGroup');
  }

  //errorFunction
  get ef() {
    return this.stepperForm.controls;
  }

  updateSharedData(data: any) {
    this.selectedGitProvider = data.selectedGitProvider;
    this.selectedGitCompany = data.selectedGitCompany;
    this.sharedData.emit(data);
  }

  // setSharedDataInProvider(data) {
  //   this.data = { ...this.gitProviderComponent.data, ...data };
  // }

  configureGit() {
    this.configureGitEvent.emit();
  }

  submitForm() {
    this.submitFirstForm.emit();
  }

}

