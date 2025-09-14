import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FieldOrderingComponent } from './field-ordering.component';

describe('FieldOrderingComponent', () => {
  let component: FieldOrderingComponent;
  let fixture: ComponentFixture<FieldOrderingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FieldOrderingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FieldOrderingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
