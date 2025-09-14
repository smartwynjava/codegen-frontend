import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectDefaultSortFieldComponent } from './select-default-sort-field.component';

describe('SelectDefaultSortFieldComponent', () => {
  let component: SelectDefaultSortFieldComponent;
  let fixture: ComponentFixture<SelectDefaultSortFieldComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelectDefaultSortFieldComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectDefaultSortFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
