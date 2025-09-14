import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StepzeroComponent } from './stepzero.component';

describe('StepzeroComponent', () => {
  let component: StepzeroComponent;
  let fixture: ComponentFixture<StepzeroComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StepzeroComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StepzeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
