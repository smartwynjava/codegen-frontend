import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectFrontendEntitiesComponent } from './select-frontend-entities.component';

describe('SelectFrontendEntitiesComponent', () => {
  let component: SelectFrontendEntitiesComponent;
  let fixture: ComponentFixture<SelectFrontendEntitiesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelectFrontendEntitiesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectFrontendEntitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
