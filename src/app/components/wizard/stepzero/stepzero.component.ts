import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { HttpService } from '../http.service';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-stepzero',
  templateUrl: './stepzero.component.html',
  styleUrls: ['./stepzero.component.scss']
})
export class StepzeroComponent implements OnInit {
  @Input() stepperForm: FormGroup;

  constructor(private httpService: HttpService) { }
  private apiUrl: String = environment.apiUrl;
  ngOnInit() {
  }

  //errorFunction
  get ef(){
    return this.stepperForm.controls;
  }

}

