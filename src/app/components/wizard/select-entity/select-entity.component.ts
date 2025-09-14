import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ErrorService } from 'projects/fast-code-core/src/public_api';
import { Relationship, RelationshipType, TablesandcolumnsService } from '../tablesandcolumns.service';
@Component({
  selector: 'app-select-entity',
  templateUrl: './select-entity.component.html',
  styleUrls: ['./select-entity.component.scss']
})
export class SelectEntityComponent implements OnInit {

  entitiesMap: any = {};
  backendEntitiesMap: any = {};
  auditCheck:boolean;
  @Input() stepperForm: FormGroup;
  @Input() wizardDetails: any;
  @Output() completeSelectEntitiesStep = new EventEmitter();
  @Output() generateCode = new EventEmitter();

  _tablesubscription: any;
  _columnsubscription: any;
  _resetSubscription: any;

  tablesFecthed: Boolean = true;
  entities: any[] = [];
  displayedColumns = ['Name', 'Backend Repository', 'Backend AppService', 'Backend Controller', 'Frontend Components'];

  relationshipsData: Relationship[];

  constructor(private tablesAndColumns: TablesandcolumnsService, private errorService: ErrorService) {
  }

  ngOnInit() {
    this.checkAuditModuleChange();
    // this.tablesFecthed = this.tablesAndColumns.tablesFecthed;
    this.tablesAndColumns.relationshipsChange.subscribe(res => {
      this.relationshipsData = this.tablesAndColumns.relationships;
    });

    this._tablesubscription = this.tablesAndColumns.tablesChange.subscribe((response) => {
      this.tablesFecthed = response;
      this.entities = this.tablesAndColumns.tablesList.map(table => {
        const entity =  {
          name: table,
          backendRepository: true,
          backendAppService: true,
          backendRestController: true,
          frontendComponents: true,
          audit: true
        }

        if (this.stepperForm.get('excludeEntities').value) {
          this.stepperForm.get('excludeEntities').value.forEach(exEntity => {
            if(entity.name === exEntity) {
              entity.frontendComponents = false;
            }
          });
        }

        if (this.stepperForm.get('excludeEntitiesForBackend').value) {
          this.stepperForm.get('excludeEntitiesForBackend').value.forEach(exEntity => {
            if(entity.name === exEntity) {
              entity.backendRestController = false;
            }
          });
        }

        if (this.stepperForm.get('excludeEntitiesAppServiceForBackend').value) {
          this.stepperForm.get('excludeEntitiesAppServiceForBackend').value.forEach(exEntity => {
            if(entity.name === exEntity) {
              entity.backendRestController = false;
              entity.backendAppService = false;
            }
          });
        }

        if (this.stepperForm.get('excludeEntitiesAudit').value) {
          this.stepperForm.get('excludeEntitiesAudit').value.forEach(exEntity => {
            if(entity.name === exEntity) {
              entity.audit = false;
            }
          });
        }
        return entity;
      });

    });

    this._resetSubscription = this.tablesAndColumns.resetServiceChange.subscribe((response) => {
      this.resetService();
    });
  }

  checkAuditModuleChange() {
    this.stepperForm.get('entityHistory').valueChanges.subscribe(val => {
      this.auditCheck = val;
      if(val) {
        this.displayedColumns.push('Audit');
      } else {
        const index = this.displayedColumns.findIndex(c => c === 'Audit');
        if(index > -1) {
          this.displayedColumns.splice(index, 1);
        }
      }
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

  updateEntityCheckList() {
    this.stepperForm.get('excludeEntitiesForFrontendComponent').setValue(this.entities.filter(entity => !entity.frontendComponents).map(entity => entity.name));
    this.stepperForm.get('excludeEntitiesAppServiceForBackend').setValue(this.entities.filter(entity => !entity.backendAppService).map(entity => entity.name));
    this.stepperForm.get('excludeEntitiesForBackend').setValue(this.entities.filter(entity => !entity.backendRestController).map(entity => entity.name));
    this.stepperForm.get('excludeEntitiesAudit').setValue(this.entities.filter(entity => !entity.audit).map(entity => entity.name));
  }

  completeStep() {
    this.completeSelectEntitiesStep.emit();
  }

  generate() {
    this.generateCode.emit();
  }

  updateFrontendCheck(backend: boolean, index: number, cb, layer) {
    if(!backend) {
      if(this.hasSelectedChildRelationships(this.entities[index].name)) {
        this.errorService.showError("Cannot deselect this table. Other tables are depending on this table.")
        this.entities[index].backendAppService = true;
        this.entities[index].backendRestController = true;
        cb.checked = true;
      } else {
        this.entities[index].frontendComponents = false;
        if(layer === 'appService') {
          this.entities[index].backendRestController = false;
        }
      }
    } else {
      this.selectParentRelationships(this.entities[index].name);
    }
    this.updateEntityCheckList();
  }

  hasSelectedChildRelationships(table: string): boolean {
    for(let i = 0; i < this.relationshipsData.length; i++) {
      const relation = this.relationshipsData[i];
      if (relation.parentEntity === table && 
            ( relation.relationType === RelationshipType.OneToMany ||
              (relation.relationType === RelationshipType.OneToOne && relation.isParent)
            )
          ) {
        if (this.entities.filter(entity => relation.relationEntity === entity.name && entity.backendAppService).length > 0) {
          return true;
        }
      }
    };
    return false;
  }

  selectParentRelationships(table: string) {
    for(let i = 0; i < this.relationshipsData.length; i++) {
      const relation = this.relationshipsData[i];
      if (relation.parentEntity === table && 
            ( relation.relationType === RelationshipType.ManyToOne ||
              (relation.relationType === RelationshipType.OneToOne && !relation.isParent)
            )
          ) {
        this.entities.forEach(entity => { 
          if(relation.relationEntity === entity.name) {
            entity.backendAppService = true;
            entity.backendRestController = true;
          }
        });
      }
    };
  }

}
