import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-select-deleted-entities',
  templateUrl: './select-deleted-entities.component.html',
  styleUrls: ['./select-deleted-entities.component.scss']
})
export class SelectDeletedEntitiesComponent implements OnInit {

  entitiesMap: any = {};

  @Input() stepperForm: FormGroup;
  @Input() entities: any[] = [];
  @Output() generateCode = new EventEmitter();

  displayedColumns = ['name'];
  isLastStep = false;

  constructor() {
  }

  ngOnInit() {
    if (this.stepperForm.get('excludeEntities').value) {
      this.stepperForm.get('excludeEntities').value.forEach(entity => {
        this.entitiesMap[entity] = false;
      });
    }

    if (this.stepperForm.get('firstFormGroup').get('generationType')) {
      if (this.stepperForm.get('firstFormGroup').get('generationType').value === 'backend') {
        this.isLastStep = true;
      }
      this.stepperForm.get('firstFormGroup').get('generationType').valueChanges.subscribe(value => {
        if (value === 'backend') {
          this.isLastStep = true;
        } else {
          this.isLastStep = false;
        }
      });
    }
  }

  updateEntityCheckList(entity, cbValue) {
    this.entitiesMap[entity] = cbValue;
    this.stepperForm.get('deletedEntities').setValue(this.entities.filter(entity => this.entitiesMap[entity]));
  }

  generate() {
    this.generateCode.emit();
  }

}
