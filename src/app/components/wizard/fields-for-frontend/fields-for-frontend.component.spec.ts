import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FieldsForFrontendComponent } from './fields-for-frontend.component';

describe('FieldsForFrontendComponent', () => {
  let component: FieldsForFrontendComponent;
  let fixture: ComponentFixture<FieldsForFrontendComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FieldsForFrontendComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FieldsForFrontendComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
