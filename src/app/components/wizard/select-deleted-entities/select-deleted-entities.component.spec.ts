import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectDeletedEntitiesComponent } from './select-deleted-entities.component';

describe('SelectDeletedEntitiesComponent', () => {
  let component: SelectDeletedEntitiesComponent;
  let fixture: ComponentFixture<SelectDeletedEntitiesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelectDeletedEntitiesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectDeletedEntitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
