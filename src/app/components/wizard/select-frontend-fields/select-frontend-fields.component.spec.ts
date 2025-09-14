import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectFrontendFieldsComponent } from './select-frontend-fields.component';

describe('SelectFrontendFieldsComponent', () => {
  let component: SelectFrontendFieldsComponent;
  let fixture: ComponentFixture<SelectFrontendFieldsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelectFrontendFieldsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectFrontendFieldsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
