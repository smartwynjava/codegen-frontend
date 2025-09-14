import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TablesandcolumnsService } from '../tablesandcolumns.service';

@Component({
  selector: 'fc-select-frontend-entities',
  templateUrl: './select-frontend-entities.component.html',
  styleUrls: ['./select-frontend-entities.component.scss']
})
export class SelectFrontendEntitiesComponent implements OnInit {

  entitiesMap: any = {};

  @Input() stepperForm: FormGroup;
  @Input() wizardDetails: any;
  @Output() completeSelectEntitiesStep = new EventEmitter();
  @Output() generateCode = new EventEmitter();

  _tablesubscription: any;
  _columnsubscription: any;
  _resetSubscription: any;

  tablesFecthed: Boolean = false;
  entities: any[] = [];
  displayedColumns = ['name'];

  constructor(private tablesAndColumns: TablesandcolumnsService) {
  }

  ngOnInit() {
    this.tablesFecthed = this.tablesAndColumns.tablesFecthed;
    this._tablesubscription = this.tablesAndColumns.tablesChange.subscribe((response) => {
      this.tablesFecthed = response;
      this.entities = this.tablesAndColumns.tablesList;
      this.entities.forEach(entity => {
        this.entitiesMap[entity] = true;
      });

      if (this.stepperForm.get('excludeEntities').value) {
        this.stepperForm.get('excludeEntities').value.forEach(entity => {
          this.entitiesMap[entity] = false;
        });
      }
    });

    this._resetSubscription = this.tablesAndColumns.resetServiceChange.subscribe((response) => {
      this.resetService();
    });
  }

  ngOnDestroy() {
    if(this._tablesubscription) {
      this._tablesubscription.unsubscribe();
    }
    if(this._resetSubscription) {
      this._resetSubscription.unsubscribe();
    }
  }

  resetService() {
    this.entities = [];
    this.tablesFecthed = false;
  }

  updateEntityCheckList(entity, cbValue) {
    this.entitiesMap[entity] = cbValue;
    this.stepperForm.get('excludeEntities').setValue(this.entities.filter(entity => !this.entitiesMap[entity]));
    this.stepperForm.get('excludeEntitiesForFrontendComponent').setValue(this.entities.filter(entity => !this.entitiesMap[entity]));
  }

  completeStep() {
    this.completeSelectEntitiesStep.emit();
  }

  generate() {
    this.generateCode.emit();
  }
}
