import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectPrimaryKeysComponent } from './select-primary-keys.component';

describe('SelectPrimaryKeysComponent', () => {
  let component: SelectPrimaryKeysComponent;
  let fixture: ComponentFixture<SelectPrimaryKeysComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelectPrimaryKeysComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectPrimaryKeysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
